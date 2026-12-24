import React from 'react';
import { ShieldCheck, AlertTriangle, Clock, Star, Info, CheckCircle2, XCircle, Cpu, Layers, Sparkles, Droplets } from 'lucide-react';

export default function ResultCard({ scanResult }) {
  if (!scanResult) return null;

  const { plasticType, plasticMeta, recyclable, recyclabilityLabel, decompYears, score, scoreReason, category, modelMeta, subComponents, cleanliness } = scanResult;

  // Star rating generator
  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalf = rating % 1 >= 0.5;

    for (let i = 1; i <= 5; i++) {
      if (i <= fullStars) {
        stars.push(<Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />);
      } else if (i === fullStars + 1 && hasHalf) {
        stars.push(<Star key={i} className="w-4 h-4 fill-yellow-400/50 text-yellow-400" />);
      } else {
        stars.push(<Star key={i} className="w-4 h-4 text-slate-700" />);
      }
    }
    return stars;
  };

  return (
    <div className="glass-panel rounded-2xl p-6 border border-slate-800 shadow-xl space-y-6">
      {/* Top Banner: Plastic Type & Resin Badge */}
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center space-x-2">
            <span className={`px-2.5 py-1 rounded-md text-xs font-black tracking-wider text-white shadow ${plasticMeta.badgeClass}`}>
              CODE #{plasticMeta.code}
            </span>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              {category}
            </span>
          </div>
          <h2 className="font-display text-2xl font-extrabold text-white mt-1">
            {plasticMeta.fullName} ({plasticType})
          </h2>
        </div>

        {/* Resin Symbol Badge */}
        <div className="w-14 h-14 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col items-center justify-center p-1 text-center shadow-inner">
          <span className="text-2xl leading-none">♻️</span>
          <span className="text-[10px] font-black text-eco-400 mt-0.5">{plasticMeta.code}</span>
        </div>
      </div>

      {/* Cleanliness Quality Inspector Meter */}
      {cleanliness && (
        <div className={`p-4 rounded-xl border flex items-start justify-between gap-3 ${
          cleanliness.isClean
            ? 'bg-eco-950/40 border-eco-500/40 text-eco-300'
            : 'bg-amber-950/40 border-amber-500/40 text-amber-300'
        }`}>
          <div className="flex items-start space-x-3">
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
              cleanliness.isClean ? 'bg-eco-500/20 text-eco-400' : 'bg-amber-500/20 text-amber-400'
            }`}>
              <Droplets className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-xs font-bold uppercase tracking-wider">Cleanliness Quality:</span>
                <span className="font-bold text-white text-xs">{cleanliness.status}</span>
              </div>
              <p className="text-[11px] text-slate-300 mt-0.5 leading-relaxed">
                {cleanliness.message}
              </p>
            </div>
          </div>

          <div className="text-right shrink-0">
            <span className="text-xs font-mono font-black text-white">{cleanliness.score}%</span>
            <span className="block text-[9px] text-slate-400 uppercase">Purity</span>
          </div>
        </div>
      )}

      {/* Multi-Component Sub-Part Breakdown */}
      {subComponents && subComponents.length > 1 && (
        <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center space-x-1.5">
              <Layers className="w-4 h-4 text-cyan-400" />
              <span>Multi-Component Sub-Part Decomposition:</span>
            </span>
            <span className="text-[10px] text-cyan-400 font-mono font-bold">
              {subComponents.length} Parts Detected
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {subComponents.map((sub, idx) => (
              <div key={idx} className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 text-xs">
                <div className="flex items-center space-x-1 mb-1">
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: sub.color }} />
                  <span className="font-bold text-white truncate">{sub.name}</span>
                </div>
                <div className="flex justify-between text-[11px]">
                  <span className="text-slate-400">Resin:</span>
                  <span className="font-bold text-eco-400">{sub.resin}</span>
                </div>
                <div className="flex justify-between text-[11px] mt-0.5">
                  <span className="text-slate-400">Mass:</span>
                  <span className="font-mono text-slate-200">{sub.weightGrams}g</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Diagnostic Research Metrics Badge Bar */}
      <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 grid grid-cols-3 gap-2 text-center text-xs">
        <div>
          <span className="text-[10px] text-slate-400 uppercase font-bold block">Model Accuracy</span>
          <span className="font-mono font-extrabold text-eco-400 text-sm">{modelMeta?.accuracy || 96.8}%</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-400 uppercase font-bold block">Sensitivity (Recall)</span>
          <span className="font-mono font-extrabold text-cyan-300 text-sm">{modelMeta?.sensitivity || 96.0}%</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-400 uppercase font-bold block">Specificity</span>
          <span className="font-mono font-extrabold text-purple-300 text-sm">{modelMeta?.specificity || 94.2}%</span>
        </div>
      </div>

      {/* Grid Features */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Recyclability Status */}
        <div className={`p-4 rounded-xl border flex items-start space-x-3 ${
          recyclable
            ? 'bg-eco-500/10 border-eco-500/30 text-eco-300'
            : 'bg-amber-500/10 border-amber-500/30 text-amber-300'
        }`}>
          {recyclable ? (
            <CheckCircle2 className="w-5 h-5 text-eco-400 shrink-0 mt-0.5" />
          ) : (
            <XCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
          )}
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider opacity-80">Recyclability Status</span>
            <p className="font-bold text-sm text-white mt-0.5">{recyclabilityLabel}</p>
          </div>
        </div>

        {/* Decomposition Time */}
        <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 flex items-start space-x-3 text-ocean-300">
          <Clock className="w-5 h-5 text-ocean-400 shrink-0 mt-0.5" />
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Est. Decomposition Time</span>
            <p className="font-bold text-sm text-white mt-0.5">{decompYears} Years</p>
          </div>
        </div>
      </div>

      {/* Sustainability Waste Score Card */}
      <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800/80 space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-xs font-bold text-slate-300 uppercase tracking-wider">Sustainability Score:</span>
            <div className="flex items-center space-x-1">{renderStars(score)}</div>
            <span className="font-mono text-xs font-bold text-yellow-400">({score.toFixed(1)}/5.0)</span>
          </div>
        </div>
        <p className="text-xs text-slate-300 leading-relaxed flex items-start space-x-2">
          <Info className="w-4 h-4 text-eco-400 shrink-0 mt-0.5" />
          <span><strong>Reason:</strong> {scoreReason}</span>
        </p>
      </div>

      {/* Common Uses Chips */}
      <div>
        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Common Applications:</h4>
        <div className="flex flex-wrap gap-1.5">
          {plasticMeta.commonUses.map((use, idx) => (
            <span key={idx} className="px-2.5 py-1 rounded-lg bg-slate-800/90 text-slate-300 text-xs font-medium border border-slate-700">
              {use}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
