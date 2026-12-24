import React from 'react';
import { Flame, Trash2, Recycle, Scale, Leaf, TrendingDown, Zap, AlertCircle } from 'lucide-react';

export default function CarbonImpact({ scanResult, weightGrams, setWeightGrams }) {
  if (!scanResult) return null;

  const { plasticMeta } = scanResult;
  const massKg = weightGrams / 1000;

  // Real-time carbon math
  const co2Recycled = Number((massKg * plasticMeta.carbonFactorRecycled).toFixed(3));
  const co2Landfill = Number((massKg * plasticMeta.carbonFactorLandfill).toFixed(3));
  const co2Incinerate = Number((massKg * plasticMeta.carbonFactorIncinerate).toFixed(3));
  const co2Avoided = Number((co2Landfill - co2Recycled).toFixed(3));

  // Equivalent metrics
  const kilometersDrivenAvoided = (co2Avoided * 4.2).toFixed(1); // avg car ~0.24 kg CO2/km
  const smartphoneChargesSaved = Math.round(co2Avoided * 120);

  const maxVal = Math.max(co2Recycled, co2Landfill, co2Incinerate, 0.01);

  return (
    <div className="glass-panel rounded-2xl p-6 border border-slate-800 shadow-xl space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800/80 pb-4">
        <div>
          <h3 className="font-display text-lg font-bold text-white flex items-center space-x-2">
            <Leaf className="w-5 h-5 text-eco-400" />
            <span>Carbon Footprint & Environmental Impact</span>
          </h3>
          <p className="text-xs text-slate-400">
            Estimated greenhouse gas emissions ($kg\ CO_2e$) across 3 disposal pathways
          </p>
        </div>

        {/* Mass indicator */}
        <div className="flex items-center space-x-2 bg-slate-900 px-3 py-1.5 rounded-xl border border-slate-800 text-xs">
          <Scale className="w-4 h-4 text-eco-400" />
          <span className="text-slate-400">Item Mass:</span>
          <span className="font-mono font-bold text-eco-400">{weightGrams}g</span>
        </div>
      </div>

      {/* 3 Disposal Scenario Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Scenario 1: Recycled */}
        <div className="p-4 rounded-xl bg-eco-950/40 border border-eco-500/30 flex flex-col justify-between space-y-3 relative overflow-hidden group hover:border-eco-400 transition-all">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-lg bg-eco-500/20 text-eco-400 flex items-center justify-center">
                <Recycle className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-white">Scenario 1</h4>
                <span className="text-[11px] font-bold text-eco-400">Recycled</span>
              </div>
            </div>
            <span className="px-2 py-0.5 rounded text-[10px] font-extrabold bg-eco-500/20 text-eco-300 border border-eco-500/40">
              LOW IMPACT
            </span>
          </div>

          <div>
            <div className="flex items-baseline space-x-1">
              <span className="text-2xl font-black font-mono text-eco-400">{co2Recycled}</span>
              <span className="text-xs font-bold text-slate-400">kg CO₂e</span>
            </div>
            {/* Visual Bar */}
            <div className="w-full bg-slate-900 h-2 rounded-full mt-2 overflow-hidden">
              <div
                className="bg-eco-500 h-full rounded-full transition-all duration-500"
                style={{ width: `${(co2Recycled / maxVal) * 100}%` }}
              />
            </div>
          </div>

          <p className="text-[11px] text-slate-400 leading-tight">
            Saves ~80% energy vs virgin resin synthesis. Circular economy loop.
          </p>
        </div>

        {/* Scenario 2: Landfilled */}
        <div className="p-4 rounded-xl bg-amber-950/40 border border-amber-500/30 flex flex-col justify-between space-y-3 relative overflow-hidden group hover:border-amber-400 transition-all">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center">
                <Trash2 className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-white">Scenario 2</h4>
                <span className="text-[11px] font-bold text-amber-400">Landfilled</span>
              </div>
            </div>
            <span className="px-2 py-0.5 rounded text-[10px] font-extrabold bg-amber-500/20 text-amber-300 border border-amber-500/40">
              MEDIUM IMPACT
            </span>
          </div>

          <div>
            <div className="flex items-baseline space-x-1">
              <span className="text-2xl font-black font-mono text-amber-400">{co2Landfill}</span>
              <span className="text-xs font-bold text-slate-400">kg CO₂e</span>
            </div>
            {/* Visual Bar */}
            <div className="w-full bg-slate-900 h-2 rounded-full mt-2 overflow-hidden">
              <div
                className="bg-amber-500 h-full rounded-full transition-all duration-500"
                style={{ width: `${(co2Landfill / maxVal) * 100}%` }}
              />
            </div>
          </div>

          <p className="text-[11px] text-slate-400 leading-tight">
            Slow breakdown. Releases microplastics into soil and groundwater.
          </p>
        </div>

        {/* Scenario 3: Incinerated */}
        <div className="p-4 rounded-xl bg-rose-950/40 border border-rose-500/30 flex flex-col justify-between space-y-3 relative overflow-hidden group hover:border-rose-400 transition-all">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-lg bg-rose-500/20 text-rose-400 flex items-center justify-center">
                <Flame className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-white">Scenario 3</h4>
                <span className="text-[11px] font-bold text-rose-400">Incinerated</span>
              </div>
            </div>
            <span className="px-2 py-0.5 rounded text-[10px] font-extrabold bg-rose-500/20 text-rose-300 border border-rose-500/40">
              HIGH IMPACT
            </span>
          </div>

          <div>
            <div className="flex items-baseline space-x-1">
              <span className="text-2xl font-black font-mono text-rose-400">{co2Incinerate}</span>
              <span className="text-xs font-bold text-slate-400">kg CO₂e</span>
            </div>
            {/* Visual Bar */}
            <div className="w-full bg-slate-900 h-2 rounded-full mt-2 overflow-hidden">
              <div
                className="bg-rose-500 h-full rounded-full transition-all duration-500"
                style={{ width: `${(co2Incinerate / maxVal) * 100}%` }}
              />
            </div>
          </div>

          <p className="text-[11px] text-slate-400 leading-tight">
            Direct combustion emissions. Risk of toxic fumes (chlorine/styrene).
          </p>
        </div>
      </div>

      {/* Net Avoided Emissions Banner */}
      <div className="p-4 rounded-xl bg-gradient-to-r from-eco-950/60 via-slate-900 to-ocean-950/60 border border-eco-500/40 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-eco-500/20 text-eco-400 flex items-center justify-center shrink-0">
            <TrendingDown className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs font-bold text-slate-300 uppercase tracking-wider">Net Carbon Saved by Recycling:</span>
            <div className="flex items-baseline space-x-1.5">
              <span className="text-xl font-black text-eco-400 font-mono">+{co2Avoided} kg CO₂e</span>
              <span className="text-xs text-slate-400">prevented vs landfill</span>
            </div>
          </div>
        </div>

        {/* Equivalents */}
        <div className="flex items-center space-x-4 text-xs">
          <div className="flex items-center space-x-1.5 text-slate-300">
            <Zap className="w-4 h-4 text-yellow-400" />
            <span>~{smartphoneChargesSaved} phone charges saved</span>
          </div>
        </div>
      </div>
    </div>
  );
}
