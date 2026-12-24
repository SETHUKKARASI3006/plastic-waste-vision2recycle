import React from 'react';
import { Lightbulb, AlertTriangle, ShieldCheck, Sparkles } from 'lucide-react';

export default function Recommendation({ scanResult }) {
  if (!scanResult) return null;

  const { plasticType, disposalBest, upcycleIdea, hazardNotice, plasticMeta } = scanResult;

  return (
    <div className="glass-panel rounded-2xl p-6 border border-slate-800 shadow-xl space-y-6">
      {/* Title Header */}
      <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
        <h3 className="font-display text-lg font-bold text-white flex items-center space-x-2">
          <ShieldCheck className="w-5 h-5 text-eco-400" />
          <span>Actionable Recycling & Upcycling Recommendations</span>
        </h3>
        <span className="px-2.5 py-1 rounded-md text-[11px] font-bold bg-eco-500/10 text-eco-400 border border-eco-500/30">
          Smart Decision Support
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Recommended Disposal Route */}
        <div className="p-4 rounded-xl bg-slate-900/90 border border-eco-500/30 space-y-2 relative overflow-hidden">
          <div className="flex items-center space-x-2 text-eco-400">
            <ShieldCheck className="w-4 h-4" />
            <h4 className="text-xs font-bold uppercase tracking-wider">Best Recommended Option:</h4>
          </div>
          <p className="text-sm font-semibold text-white leading-relaxed">
            {disposalBest}
          </p>
        </div>

        {/* Upcycling & Reuse Idea */}
        <div className="p-4 rounded-xl bg-slate-900/90 border border-ocean-500/30 space-y-2 relative overflow-hidden">
          <div className="flex items-center space-x-2 text-ocean-400">
            <Lightbulb className="w-4 h-4" />
            <h4 className="text-xs font-bold uppercase tracking-wider">Creative Upcycling Alternative:</h4>
          </div>
          <p className="text-sm font-medium text-slate-200 leading-relaxed">
            {upcycleIdea}
          </p>
        </div>
      </div>

      {/* Hazard / Health Caution Note */}
      {hazardNotice && (
        <div className="p-4 rounded-xl bg-amber-950/30 border border-amber-500/30 flex items-start space-x-3 text-amber-200">
          <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
          <div>
            <h5 className="text-xs font-bold uppercase tracking-wider text-amber-400">Environmental & Health Warning:</h5>
            <p className="text-xs text-amber-200/90 mt-0.5 leading-relaxed">
              {hazardNotice}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
