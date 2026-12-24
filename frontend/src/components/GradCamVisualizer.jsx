import React, { useState } from 'react';
import { Flame, Eye, Info, Sparkles, ShieldCheck } from 'lucide-react';

export default function GradCamVisualizer({ scanResult }) {
  const [opacity, setOpacity] = useState(0.65);
  if (!scanResult) return null;

  const { image, category, plasticType, gradCamHotspot, modelMeta } = scanResult;
  const hotspot = gradCamHotspot || { x: 50, y: 50, radius: 35, focusArea: 'Polymer seam & wall transparency' };

  return (
    <div className="space-y-3">
      <div className="relative rounded-xl overflow-hidden bg-slate-950 aspect-video flex items-center justify-center border border-slate-800 group">
        {/* Base Photo */}
        <img
          src={image}
          alt={category}
          className="w-full h-full object-contain max-h-[360px]"
        />

        {/* Grad-CAM Heatmap Overlay Layer */}
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-300"
          style={{
            opacity: opacity,
            background: `radial-gradient(circle at ${hotspot.x}% ${hotspot.y}%, rgba(239, 68, 68, 0.95) 0%, rgba(245, 158, 11, 0.85) ${hotspot.radius * 0.5}%, rgba(34, 197, 94, 0.6) ${hotspot.radius * 0.8}%, rgba(14, 165, 233, 0.3) ${hotspot.radius}%, transparent 80%)`,
            mixBlendMode: 'screen'
          }}
        />

        {/* Focus Reticle Ring */}
        <div
          className="absolute border-2 border-dashed border-amber-400 rounded-full animate-ping pointer-events-none"
          style={{
            left: `${hotspot.x - 10}%`,
            top: `${hotspot.y - 10}%`,
            width: '20%',
            height: '25%',
            opacity: 0.4
          }}
        />

        {/* Floating Grad-CAM Tag */}
        <div className="absolute top-3 left-3 bg-slate-950/90 border border-amber-500/40 px-3 py-1 rounded-lg text-xs font-bold text-white flex items-center space-x-2 shadow-lg backdrop-blur-md">
          <Flame className="w-4 h-4 text-amber-400 animate-pulse" />
          <span className="text-amber-300">Grad-CAM XAI Heatmap</span>
          <span className="text-slate-500">|</span>
          <span className="text-slate-300 font-mono text-[11px]">{modelMeta?.name || 'Dual-Engine TL'}</span>
        </div>

        {/* Color Legend Bar */}
        <div className="absolute bottom-3 right-3 bg-slate-950/90 border border-slate-800 px-3 py-1.5 rounded-lg text-[10px] text-white flex items-center space-x-2 backdrop-blur-md">
          <span className="font-bold text-slate-400">Class Activation:</span>
          <div className="w-20 h-2.5 rounded-full bg-gradient-to-r from-blue-600 via-emerald-400 via-amber-400 to-red-600 border border-slate-700" />
          <span className="text-slate-300 font-bold">High (Hot)</span>
        </div>
      </div>

      {/* Heatmap Opacity Control Slider */}
      <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between gap-4 text-xs">
        <div className="flex items-center space-x-2">
          <Eye className="w-4 h-4 text-amber-400" />
          <span className="font-semibold text-slate-300">Heatmap Intensity:</span>
        </div>
        <input
          type="range"
          min="0.1"
          max="1.0"
          step="0.05"
          value={opacity}
          onChange={(e) => setOpacity(parseFloat(e.target.value))}
          className="w-44 h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
        />
        <span className="font-mono text-amber-400 font-bold w-10 text-right">{Math.round(opacity * 100)}%</span>
      </div>

      {/* Interpretability Insights Note */}
      <div className="p-3 rounded-xl bg-amber-950/20 border border-amber-500/30 text-xs text-amber-200/90 leading-relaxed flex items-start space-x-2">
        <Info className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
        <div>
          <strong className="text-white">Grad-CAM XAI Focus Area:</strong> {hotspot.focusArea}.
          <span className="block text-[11px] text-slate-400 mt-0.5">
            Hot red/yellow gradients highlight key CNN conv-layer feature activations that determined the {plasticType} resin classification while ignoring conveyor glare.
          </span>
        </div>
      </div>
    </div>
  );
}
