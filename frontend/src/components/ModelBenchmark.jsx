import React from 'react';
import { Award, CheckCircle2, Cpu, BarChart2, ShieldCheck } from 'lucide-react';
import { MODEL_BENCHMARKS } from '../data/mockPlastics';

export default function ModelBenchmark() {
  return (
    <div className="glass-panel rounded-2xl p-6 border border-slate-800 shadow-xl space-y-6">
      {/* Title Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800/80 pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="px-2.5 py-0.5 rounded text-[10px] font-black uppercase tracking-wider bg-eco-500/10 text-eco-400 border border-eco-500/30">
              TABLE 2 BENCHMARKS
            </span>
            <span className="text-xs font-semibold text-slate-400">VISION2RECYCLE Research Evaluation</span>
          </div>
          <h2 className="font-display text-xl font-bold text-white mt-1 flex items-center space-x-2">
            <Cpu className="w-5 h-5 text-eco-400" />
            <span>Deep Transfer Learning Performance Benchmarks</span>
          </h2>
        </div>

        <div className="flex items-center space-x-2 bg-slate-900 px-3 py-1.5 rounded-xl border border-slate-800 text-xs">
          <ShieldCheck className="w-4 h-4 text-eco-400" />
          <span className="text-slate-400">Proposed Accuracy:</span>
          <span className="font-mono font-extrabold text-eco-400">96.8%</span>
        </div>
      </div>

      {/* Benchmarks Comparison Table */}
      <div className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-950">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-slate-900/80 text-slate-400 border-b border-slate-800 font-bold uppercase tracking-wider">
              <th className="p-3">Model / Architecture Configuration</th>
              <th className="p-3 text-center">Accuracy (%)</th>
              <th className="p-3 text-center">Sensitivity / Recall (%)</th>
              <th className="p-3 text-center">Specificity (%)</th>
              <th className="p-3 text-center">F1-Score (%)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-900 text-slate-200 font-mono">
            {MODEL_BENCHMARKS.map((model) => (
              <tr
                key={model.key}
                className={`transition-colors ${
                  model.isProposed
                    ? 'bg-eco-950/40 border-l-4 border-l-eco-500 hover:bg-eco-950/60'
                    : 'hover:bg-slate-900/50'
                }`}
              >
                <td className="p-3 font-sans">
                  <div className="flex items-center space-x-2">
                    <span className="font-bold text-white">{model.name}</span>
                    {model.isProposed && (
                      <span className="px-2 py-0.5 rounded text-[9px] font-black uppercase bg-eco-500/20 text-eco-300 border border-eco-500/40 flex items-center space-x-1">
                        <CheckCircle2 className="w-3 h-3 text-eco-400" />
                        <span>PROPOSED</span>
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-slate-400 font-sans mt-0.5">{model.description}</p>
                </td>
                <td className="p-3 text-center font-bold text-eco-400">{model.accuracy}%</td>
                <td className="p-3 text-center text-slate-300">{model.sensitivity}%</td>
                <td className="p-3 text-center text-slate-300">{model.specificity}%</td>
                <td className="p-3 text-center font-bold text-cyan-300">{model.f1Score}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Research Insights Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
        <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1">
          <span className="font-bold text-eco-400 uppercase tracking-wider block text-[10px]">1. High Sensitivity (96.0%):</span>
          <p className="text-slate-300 text-[11px] leading-relaxed">
            Minimizes false negatives for hazardous non-recyclable polymers (PVC & PS), protecting material recovery streams.
          </p>
        </div>

        <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1">
          <span className="font-bold text-cyan-400 uppercase tracking-wider block text-[10px]">2. Specificity (94.2%):</span>
          <p className="text-slate-300 text-[11px] leading-relaxed">
            Accurately identifies recyclable PET and HDPE materials, preventing valuable plastics from being landfilled.
          </p>
        </div>

        <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1">
          <span className="font-bold text-yellow-400 uppercase tracking-wider block text-[10px]">3. Transfer Learning Advantage:</span>
          <p className="text-slate-300 text-[11px] leading-relaxed">
            Outperforms baseline CNNs (81.3%) by +15.5% accuracy using pretrained ImageNet representations.
          </p>
        </div>
      </div>
    </div>
  );
}
