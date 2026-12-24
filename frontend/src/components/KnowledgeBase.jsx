import React, { useState } from 'react';
import { BookOpen, Search, Info, ShieldCheck, AlertTriangle, HelpCircle } from 'lucide-react';
import { PLASTIC_TYPES } from '../data/mockPlastics';

export default function KnowledgeBase() {
  const [searchItem, setSearchItem] = useState('');

  const commonItemLookup = [
    { name: 'Water Bottle', type: 'PET', code: 1, note: 'Rinse and recycle in blue bins.' },
    { name: 'Milk Jug', type: 'HDPE', code: 2, note: 'Wash thoroughly and recycle.' },
    { name: 'Shampoo Bottle', type: 'HDPE', code: 2, note: 'Remove pump dispenser before recycling.' },
    { name: 'Pipes & Tubing', type: 'PVC', code: 3, note: 'Specialized industrial recycling only. Do not burn.' },
    { name: 'Grocery Bag', type: 'LDPE', code: 4, note: 'Return to store plastic film recycling drop-offs.' },
    { name: 'Yogurt Tub / Container', type: 'PP', code: 5, note: 'Peel off foil lid and recycle tub.' },
    { name: 'Drinking Straw', type: 'PP', code: 5, note: 'Check local recycling guidelines or switch to bamboo.' },
    { name: 'Styrofoam Plate / Cup', type: 'PS', code: 6, note: 'Avoid thermal degradation. Landfill hazard.' },
    { name: 'Crisp Packet / Multi-layer Pouch', type: 'OTHER', code: 7, note: 'Non-recyclable multi-laminate material.' },
  ];

  const filteredLookup = commonItemLookup.filter(item =>
    item.name.toLowerCase().includes(searchItem.toLowerCase()) ||
    item.type.toLowerCase().includes(searchItem.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Title & Quick Item Search Bar */}
      <div className="glass-panel rounded-2xl p-6 border border-slate-800 shadow-xl space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-xl font-bold text-white flex items-center space-x-2">
              <BookOpen className="w-5 h-5 text-eco-400" />
              <span>Plastic Resin Guide & Knowledge Base</span>
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Comprehensive reference for Resin Identification Codes (RIC #1 - #7), chemical stability, and recyclability
            </p>
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search household item (e.g. shampoo, straw, bag)..."
              value={searchItem}
              onChange={(e) => setSearchItem(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 focus:border-eco-500 rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder-slate-500 outline-none"
            />
          </div>
        </div>

        {/* Quick Item Search Results Banner */}
        {searchItem && (
          <div className="p-3 rounded-xl bg-slate-900 border border-eco-500/30 space-y-2">
            <h4 className="text-xs font-bold text-eco-400 flex items-center space-x-1">
              <HelpCircle className="w-3.5 h-3.5" />
              <span>Search Results for "{searchItem}":</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
              {filteredLookup.map((item, idx) => (
                <div key={idx} className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 text-xs">
                  <div className="flex items-center justify-between font-bold text-white">
                    <span>{item.name}</span>
                    <span className="text-eco-400 font-mono">♻️#{item.code} ({item.type})</span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1">{item.note}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Grid of 7 Resin Codes */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Object.entries(PLASTIC_TYPES).map(([key, plastic]) => (
          <div
            key={key}
            className="glass-panel rounded-2xl p-5 border border-slate-800 shadow-xl flex flex-col justify-between space-y-4 hover:border-slate-700 transition-all"
          >
            {/* Code Banner */}
            <div className="flex items-start justify-between">
              <div>
                <span className={`px-2.5 py-0.5 rounded text-[10px] font-black text-white ${plastic.badgeClass}`}>
                  CODE #{plastic.code}
                </span>
                <h3 className="font-display text-lg font-bold text-white mt-1">
                  {plastic.name}
                </h3>
                <p className="text-xs text-slate-400 font-mono">{plastic.fullName}</p>
              </div>

              <div className="text-2xl">♻️</div>
            </div>

            {/* Recyclability & Decomposition */}
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="p-2.5 rounded-lg bg-slate-900/80 border border-slate-800">
                <span className="text-[10px] text-slate-500 font-bold block uppercase">Recyclable?</span>
                <span className={`font-bold ${plastic.recyclable ? 'text-eco-400' : 'text-amber-400'}`}>
                  {plastic.recyclable ? 'Yes' : 'No / Difficult'}
                </span>
              </div>

              <div className="p-2.5 rounded-lg bg-slate-900/80 border border-slate-800">
                <span className="text-[10px] text-slate-500 font-bold block uppercase">Decomposition</span>
                <span className="font-bold text-ocean-400">{plastic.decompYears} Years</span>
              </div>
            </div>

            {/* Common Products */}
            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">
                Common Uses:
              </span>
              <div className="flex flex-wrap gap-1">
                {plastic.commonUses.map((use, idx) => (
                  <span key={idx} className="px-2 py-0.5 rounded bg-slate-900 text-slate-300 text-[10px] border border-slate-800">
                    {use}
                  </span>
                ))}
              </div>
            </div>

            {/* Safety & Hazard Note */}
            <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-900 text-[11px] text-slate-400 leading-tight">
              <strong className="text-slate-300">Safety & Toxicity:</strong> {plastic.hazardLevel}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
