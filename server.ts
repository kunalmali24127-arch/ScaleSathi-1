import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { runCompetitorAgent } from './agents/competitorAgent.js';
import { runPricingAgent } from './agents/pricingAgent.js';
import { runMarketingAgent } from './agents/marketingAgent.js';
import { runTrendsAgent } from './agents/trendsAgent.js';
import { runReportAgent } from './agents/reportAgent.js';
import { runAdvisorChat } from './agents/advisorChatAgent.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = parseInt(process.env.PORT || '3000', 10);
const isProd = process.env.NODE_ENV === 'production';

// Support JSON bodies with up to 10MB (for compressed poster images)
app.use(express.json({ limit: '10mb' }));

// Health check
app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    hasApiKey: Boolean(process.env.GEMINI_API_KEY),
  });
});

// Agent 1: Competitors
app.post('/api/agents/competitor', async (req, res) => {
  try {
    const profile = req.body;
    if (!profile || !profile.shopName || !profile.cityArea) {
      return res.status(400).json({ error: 'Missing shopName or cityArea' });
    }
    const data = await runCompetitorAgent(profile);
    res.json(data);
  } catch (error) {
    console.error('Error in /api/agents/competitor:', error);
    res.status(500).json({
      error: error instanceof Error ? error.message : 'Failed to analyze competitors',
    });
  }
});

// Agent 2: Pricing
app.post('/api/agents/pricing', async (req, res) => {
  try {
    const { profile, competitorData } = req.body;
    if (!profile) {
      return res.status(400).json({ error: 'Missing profile data' });
    }
    const data = await runPricingAgent(profile, competitorData);
    res.json(data);
  } catch (error) {
    console.error('Error in /api/agents/pricing:', error);
    res.status(500).json({
      error: error instanceof Error ? error.message : 'Failed to calculate pricing',
    });
  }
});

// Agent 3: Marketing
app.post('/api/agents/marketing', async (req, res) => {
  try {
    const { profile, competitorData, pricingData } = req.body;
    if (!profile) {
      return res.status(400).json({ error: 'Missing profile data' });
    }
    const data = await runMarketingAgent(profile, competitorData, pricingData);
    res.json(data);
  } catch (error) {
    console.error('Error in /api/agents/marketing:', error);
    res.status(500).json({
      error: error instanceof Error ? error.message : 'Failed to generate marketing analysis',
    });
  }
});

// Agent 4: Trends
app.post('/api/agents/trends', async (req, res) => {
  try {
    const { profile } = req.body;
    if (!profile) {
      return res.status(400).json({ error: 'Missing profile data' });
    }
    const data = await runTrendsAgent(profile);
    res.json(data);
  } catch (error) {
    console.error('Error in /api/agents/trends:', error);
    res.status(500).json({
      error: error instanceof Error ? error.message : 'Failed to fetch local trends',
    });
  }
});

// Agent 5: Combined Health Report
app.post('/api/agents/report', async (req, res) => {
  try {
    const { profile, competitors, pricing, marketing, trends } = req.body;
    if (!profile || !competitors || !pricing || !marketing || !trends) {
      return res.status(400).json({ error: 'Missing required sub-agent outputs' });
    }
    const data = await runReportAgent(profile, competitors, pricing, marketing, trends);
    res.json(data);
  } catch (error) {
    console.error('Error in /api/agents/report:', error);
    res.status(500).json({
      error: error instanceof Error ? error.message : 'Failed to synthesize health report',
    });
  }
});

// Blunt Advisor Chat
app.post('/api/advisor/chat', async (req, res) => {
  try {
    const { message, history, report, language } = req.body;
    if (!message || !report) {
      return res.status(400).json({ error: 'Missing message or report context' });
    }
    const reply = await runAdvisorChat(message, history || [], report, language || 'en');
    res.json({ reply });
  } catch (error) {
    console.error('Error in /api/advisor/chat:', error);
    res.status(500).json({
      error: error instanceof Error ? error.message : 'Failed to generate advisor response',
    });
  }
});

// Setup Vite middleware in dev or static files in production
async function startServer() {
  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`ScaleSathi server running at http://0.0.0.0:${port} [${isProd ? 'production' : 'development'}]`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
