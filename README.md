# ScaleSathi

**An AI growth advisor for new local shop owners in India.**

Most new shop owners can't afford a consultant. They guess prices, don't know their competitors, and market their shop like everyone else. ScaleSathi gives them consultant-style advice for free, in English, Hindi or Marathi.

> Prototype built for **Track 4: Local business and creator tools**.

**Live demo:** _add your Cloud Run link here_

---

## How it works

1. **First-time walkthrough:** 5 short cards explain the app.
2. **Enter shop details:** shop name, area, shop type, rent, staff cost, purchase cost, and an optional poster or business details.
3. **Agents run (about 2 minutes):** a chain of Gemini-powered agents builds the report.
4. **Dashboard:** Business Health Report, competitor insights, pricing, marketing ideas, daily trends and advisor chat.

## The agents

| Agent | What it does |
|---|---|
| Competitor | Finds nearby rivals with Google Maps grounding, then reads their websites and review complaints |
| Pricing | Suggests a price from purchase cost, rent, staff cost and local market prices, with the calculation shown step by step |
| Marketing | Compares your poster (multimodal) with competitors and suggests 3 unique offers |
| Trends | Shows a daily card of what's trending locally and what to change |
| Report | Combines everything into one Business Health Report |
| Advisor chat | A blunt expert that says "no" when needed, with real reasons. Replies in English, Hindi or Marathi |

## Why you can trust it

- Every claim shows its **source, date and confidence level** (High / Medium / Low).
- If data isn't available, the app says **"Data not available"**.
- It never invents research, competitor sales or profit figures.

## Tech stack

- **Gemini API** (Flash models) with Google Search and Google Maps grounding
- Gemini multimodal input for posters
- **React** frontend, **Node.js + Express** backend
- **Google Cloud Run** for deployment

## Project structure

```
scalesathi/
├── server/        # Express server: routes, middleware, validation
├── agents/        # One file per agent
├── components/    # UI components
├── config/        # Prompts and constants
├── utils/         # Cache, image resize, JSON parser
├── .env.example   # Example environment variables (no real values)
├── Dockerfile
├── SECURITY.md
└── README.md
```

## Run locally

**Requirements:** Node.js 18 or newer and a Gemini API key from [Google AI Studio](https://aistudio.google.com/apikey).

```bash
# 1. Clone
git clone https://github.com/YOUR-USERNAME/scalesathi.git
cd scalesathi

# 2. Install
npm install

# 3. Add your key
cp .env.example .env
# open .env and set GEMINI_API_KEY=your_key_here

# 4. Start
npm run dev
```

Open the local address shown in the terminal.

## Environment variables

| Name | Description |
|---|---|
| `GEMINI_API_KEY` | Your Gemini API key. Required. Never commit it. |

## Deploy to Google Cloud Run

1. Create a Google Cloud project and enable Cloud Run, Cloud Build, Artifact Registry and Secret Manager.
2. Store `GEMINI_API_KEY` as a secret in Secret Manager.
3. Deploy from this repo (Cloud Run, then **Create service**, then **Continuously deploy from a repository**).
4. In the service settings, add the secret as the environment variable `GEMINI_API_KEY`.

## Security

- The API key stays on the server and is never sent to the browser.
- Rate limiting, request size limits and a daily call cap protect against abuse and cost.
- All inputs and uploads are validated on the server.
- User content, posters and web results are treated as untrusted data (prompt-injection defense).
- AI output is rendered as plain text, never as raw HTML.
- Helmet security headers, strict CORS and HTTPS in production.
- No database. Shop data and images are not stored on the server.

See [SECURITY.md](SECURITY.md) for details.

## Privacy

Your inputs are sent to Google Gemini to generate the report. This app does not store them. The browser keeps only the walkthrough flag, language and cached results, and a **Reset app** button clears all of it.

## Limitations

- This is a prototype, not a full security audit or a substitute for professional advice.
- Free-tier limits of the Gemini API apply.
- AI advice can be wrong. Verify before making big decisions.

## License

MIT, or choose your own. Add a `LICENSE` file to match.
