import React, { useState } from 'react';
import { Eye, ShieldCheck, Tag, Sparkles, Flame, Box, Layers, HelpCircle } from 'lucide-react';
import GradCamVisualizer from './GradCamVisualizer';

export default function DetectionOverlay({ scanResult }) {
  const [viewMode, setViewMode] = useState('subcomponents'); // 'bbox' | 'subcomponents' | 'gradcam' | 'raw'
  if (!scanResult) return null;

  const { image, category, confidence, bbox, modelMeta, subComponents } = scanResult;

  // Bbox coordinates format [x, y, w, h] normalized to container
  const [x, y, w, h] = bbox || [100, 50, 260, 320];

  return (
    <div className="glass-panel rounded-2xl p-4 border border-slate-800 shadow-xl space-y-3">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800/80 pb-2">
        <div className="flex items-center space-x-2">
          <Sparkles className="w-4 h-4 text-eco-400" />
          <h3 className="text-sm font-bold text-white">VISION2RECYCLE Computer Vision Visualizer</h3>
        </div>

        {/* View Switcher Tabs */}
        <div className="flex items-center space-x-1 bg-slate-900/90 p-1 rounded-xl border border-slate-800 overflow-x-auto scrollbar-none">
          <button
            onClick={() => setViewMode('subcomponents')}
            className={`flex items-center space-x-1 px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all whitespace-nowrap ${
              viewMode === 'subcomponents' ? 'bg-eco-500 text-slate-950 shadow' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Multi-Part (Cap/Body)</span>
          </button>
          <button
            onClick={() => setViewMode('bbox')}
            className={`flex items-center space-x-1 px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all whitespace-nowrap ${
              viewMode === 'bbox' ? 'bg-cyan-500 text-slate-950 shadow' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Box className="w-3.5 h-3.5" />
            <span>Main BBox</span>
          </button>
          <button
            onClick={() => setViewMode('gradcam')}
            className={`flex items-center space-x-1 px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all whitespace-nowrap ${
              viewMode === 'gradcam' ? 'bg-amber-500 text-slate-950 shadow' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Flame className="w-3.5 h-3.5 text-amber-950" />
            <span>Grad-CAM XAI</span>
          </button>
          <button
            onClick={() => setViewMode('raw')}
            className={`flex items-center space-x-1 px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all whitespace-nowrap ${
              viewMode === 'raw' ? 'bg-slate-700 text-white shadow' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Raw</span>
          </button>
        </div>
      </div>

      {/* Render View */}
      {viewMode === 'gradcam' ? (
        <GradCamVisualizer scanResult={scanResult} />
      ) : (
        /* Image Container with Canvas Overlays */
        <div className="relative rounded-xl overflow-hidden bg-slate-950 aspect-video flex items-center justify-center border border-slate-800">
          <img
            src={image}
            alt={category}
            className="w-full h-full object-contain max-h-[360px]"
          />

          {/* Mode 1: Main YOLOv8 Bounding Box */}
          {viewMode === 'bbox' && (
            <div
              className="absolute border-2 border-cyan-400 bg-cyan-500/10 rounded-lg shadow-lg pointer-events-none transition-all duration-300"
              style={{
                left: `${(x / 480) * 100}%`,
                top: `${(y / 360) * 100}%`,
                width: `${(w / 480) * 100}%`,
                height: `${(h / 360) * 100}%`,
                boxShadow: '0 0 20px rgba(6, 182, 212, 0.4)'
              }}
            >
              <div className="absolute -top-1 -left-1 w-3 h-3 border-t-2 border-l-2 border-cyan-400" />
              <div className="absolute -top-1 -right-1 w-3 h-3 border-t-2 border-r-2 border-cyan-400" />
              <div className="absolute -bottom-1 -left-1 w-3 h-3 border-b-2 border-l-2 border-cyan-400" />
              <div className="absolute -bottom-1 -right-1 w-3 h-3 border-b-2 border-r-2 border-cyan-400" />

              <div className="absolute -top-7 left-0 bg-slate-950/95 border border-cyan-500/50 px-2.5 py-0.5 rounded-md text-[10px] font-bold text-white flex items-center space-x-1.5 shadow-md whitespace-nowrap">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                <span className="text-cyan-400">{category}</span>
                <span className="text-slate-400">|</span>
                <span className="font-mono text-cyan-300">{(confidence * 100).toFixed(1)}%</span>
              </div>
            </div>
          )}

          {/* Mode 2: Multi-Component Sub-Part Decomposition (Body, Cap, Label) */}
          {viewMode === 'subcomponents' && subComponents && subComponents.map((sub, idx) => {
            const [sx, sy, sw, sh] = sub.bbox || [x, y, w, h];
            return (
              <div
                key={idx}
                className="absolute border-2 rounded-lg pointer-events-none transition-all duration-300"
                style={{
                  left: `${(sx / 480) * 100}%`,
                  top: `${(sy / 360) * 100}%`,
                  width: `${(sw / 480) * 100}%`,
                  height: `${(sh / 360) * 100}%`,
                  borderColor: sub.color || '#22c55e',
                  backgroundColor: `${sub.color}15` || 'rgba(34, 197, 94, 0.1)',
                  boxShadow: `0 0 15px ${sub.color}40`
                }}
              >
                {/* Floating Sub-Part Badge */}
                <div
                  className="absolute -top-6 left-0 px-2 py-0.5 rounded text-[9px] font-black text-white shadow-lg whitespace-nowrap flex items-center space-x-1"
                  style={{ backgroundColor: sub.color || '#16a34a' }}
                >
                  <span>{sub.name}: {sub.resin}</span>
                  <span className="opacity-80">({sub.weightGrams}g)</span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Sub-Components Legend Bar */}
      {viewMode === 'subcomponents' && subComponents && (
        <div className="flex flex-wrap items-center gap-2 p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-xs">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center space-x-1">
            <Layers className="w-3 h-3 text-eco-400" />
            <span>Decomposed Sub-Parts:</span>
          </span>
          {subComponents.map((sub, idx) => (
            <span
              key={idx}
              className="px-2 py-0.5 rounded text-[10px] font-bold text-white flex items-center space-x-1 border"
              style={{ backgroundColor: `${sub.color}25`, borderColor: sub.color }}
            >
              <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: sub.color }} />
              <span>{sub.name} ({sub.resin}) - {sub.weightGrams}g</span>
            </span>
          ))}
        </div>
      )}

      {/* Footer Meta */}
      <div className="flex items-center justify-between text-xs text-slate-400 pt-1 border-t border-slate-900">
        <div className="flex items-center space-x-2">
          <Tag className="w-3.5 h-3.5 text-slate-400" />
          <span>Architecture: <strong className="text-white font-mono">{modelMeta?.name || 'Dual-Engine TL'}</strong></span>
        </div>
        <div className="flex items-center space-x-1 text-eco-400 font-medium">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Acc: {modelMeta?.accuracy || 96.8}%</span>
        </div>
      </div>
    </div>
  );
}
