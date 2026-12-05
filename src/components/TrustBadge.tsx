import React from 'react';
import { ShieldCheck, Calendar, Info } from 'lucide-react';
import type { TrustBadgeData } from '../../agents/types.js';

interface TrustBadgeProps {
  data: TrustBadgeData;
  className?: string;
}

export const TrustBadge: React.FC<TrustBadgeProps> = ({ data, className = '' }) => {
  const confidenceColor =
    data.confidence === 'High'
      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
      : data.confidence === 'Medium'
      ? 'bg-amber-50 text-amber-700 border-amber-200'
      : 'bg-rose-50 text-rose-700 border-rose-200';

  const dotColor =
    data.confidence === 'High'
      ? 'bg-emerald-500'
      : data.confidence === 'Medium'
      ? 'bg-amber-500'
      : 'bg-rose-500';

  return (
    <div className={`flex flex-wrap items-center gap-2 text-xs py-1.5 px-2.5 rounded-lg bg-slate-50 border border-slate-200/80 text-slate-600 ${className}`}>
      <span className="flex items-center gap-1 font-medium text-slate-700">
        <Info className="w-3.5 h-3.5 text-slate-400" />
        <span className="truncate max-w-[160px]">{data.source}</span>
      </span>

      <span className="text-slate-300">|</span>

      <span className="flex items-center gap-1 text-slate-500">
        <Calendar className="w-3 h-3 text-slate-400" />
        <span>{data.date}</span>
      </span>

      <span className="text-slate-300">|</span>

      <span className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full border text-[11px] font-medium ${confidenceColor}`}>
        <span className={`w-1.5 h-1.5 rounded-full ${dotColor}`}></span>
        {data.confidence}
      </span>
    </div>
  );
};
