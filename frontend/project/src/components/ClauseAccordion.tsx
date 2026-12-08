import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import RiskBadge from '@/components/RiskBadge';
import type { Clause } from '@/data/mockData';

interface ClauseAccordionProps {
  clause: Clause;
}

export default function ClauseAccordion({ clause }: ClauseAccordionProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border border-slate-200 rounded-xl overflow-hidden transition-all duration-200">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-5 py-4 bg-white hover:bg-slate-50 transition-colors text-left"
      >
        <div className="flex items-center gap-3 min-w-0">
          <span className="font-semibold text-slate-800 text-sm">{clause.title}</span>
          <RiskBadge level={clause.riskLevel} size="sm" />
        </div>
        {open ? (
          <ChevronUp className="w-4 h-4 text-slate-400 flex-shrink-0 ml-2" />
        ) : (
          <ChevronDown className="w-4 h-4 text-slate-400 flex-shrink-0 ml-2" />
        )}
      </button>

      {open && (
        <div className="px-5 pb-5 bg-slate-50 border-t border-slate-100 space-y-4">
          <div className="pt-4">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
              Original Clause
            </p>
            <blockquote className="border-l-3 border-slate-300 pl-3 text-sm text-slate-600 italic bg-white rounded-r-lg py-2 pr-3">
              {clause.original}
            </blockquote>
          </div>

          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
              Plain-English Explanation
            </p>
            <p className="text-sm text-slate-700 leading-relaxed">{clause.explanation}</p>
          </div>

          <div className="flex items-center gap-2">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Risk Level:</p>
            <RiskBadge level={clause.riskLevel} size="sm" />
          </div>

          {clause.recommendation && (
            <div className="bg-blue-50 border border-blue-100 rounded-lg p-3">
              <p className="text-xs font-semibold text-blue-700 uppercase tracking-wider mb-1">
                AI Recommendation
              </p>
              <p className="text-sm text-blue-800 leading-relaxed">{clause.recommendation}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
