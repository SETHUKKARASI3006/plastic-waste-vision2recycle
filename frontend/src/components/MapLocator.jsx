import React, { useState, useEffect } from 'react';
import { MapPin, Search, Filter, Phone, Clock, ExternalLink, CheckCircle2, Navigation, Building2 } from 'lucide-react';
import { RECYCLING_CENTERS } from '../data/mockPlastics';

export default function MapLocator({ activePlasticFilter = '' }) {
  const [searchCity, setSearchCity] = useState('');
  const [selectedPlastic, setSelectedPlastic] = useState(activePlasticFilter);
  const [selectedCenter, setSelectedCenter] = useState(RECYCLING_CENTERS[0]);
  const [centersList, setCentersList] = useState(RECYCLING_CENTERS);

  useEffect(() => {
    let filtered = RECYCLING_CENTERS;
    if (searchCity) {
      filtered = filtered.filter(c => 
        c.city.toLowerCase().includes(searchCity.toLowerCase()) || 
        c.address.toLowerCase().includes(searchCity.toLowerCase())
      );
    }
    if (selectedPlastic) {
      filtered = filtered.filter(c => c.acceptedPlastics.includes(selectedPlastic.toUpperCase()));
    }
    setCentersList(filtered);
    if (filtered.length > 0) {
      setSelectedCenter(filtered[0]);
    }
  }, [searchCity, selectedPlastic]);

  const plasticCodes = ['ALL', 'PET', 'HDPE', 'LDPE', 'PP', 'PVC', 'PS'];

  return (
    <div className="space-y-6">
      {/* Title & Filter Bar */}
      <div className="glass-panel rounded-2xl p-6 border border-slate-800 shadow-xl space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-xl font-bold text-white flex items-center space-x-2">
              <MapPin className="w-5 h-5 text-eco-400" />
              <span>OpenStreetMap Recycling Center Locator</span>
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Locate nearby certified plastic collection kiosks, polymer recovery units, and municipal drop-offs
            </p>
          </div>

          {/* City Search Bar */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search city (e.g. Delhi, Mumbai, Bengaluru)..."
              value={searchCity}
              onChange={(e) => setSearchCity(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 focus:border-eco-500 rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder-slate-500 outline-none transition-colors"
            />
          </div>
        </div>

        {/* Plastic Filter Chips */}
        <div className="flex items-center space-x-2 overflow-x-auto pt-2 pb-1 border-t border-slate-800">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider shrink-0 flex items-center space-x-1">
            <Filter className="w-3.5 h-3.5 text-eco-400" />
            <span>Accepted Resin:</span>
          </span>
          {plasticCodes.map((code) => {
            const isActive = (code === 'ALL' && !selectedPlastic) || selectedPlastic === code;
            return (
              <button
                key={code}
                onClick={() => setSelectedPlastic(code === 'ALL' ? '' : code)}
                className={`px-3 py-1 rounded-lg text-xs font-bold transition-all shrink-0 ${
                  isActive
                    ? 'bg-eco-500 text-slate-950 shadow-md'
                    : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
                }`}
              >
                {code}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Map & Directory Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Interactive Map Display */}
        <div className="lg:col-span-7 glass-panel rounded-2xl p-4 border border-slate-800 shadow-xl flex flex-col h-[480px]">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-slate-300 flex items-center space-x-1.5">
              <Navigation className="w-4 h-4 text-eco-400" />
              <span>Interactive OpenStreetMap View</span>
            </span>
            <span className="text-[11px] text-eco-400 font-mono">
              {centersList.length} Facilities Found
            </span>
          </div>

          {/* Leaflet Map Iframe / Canvas Wrapper */}
          <div className="relative flex-1 rounded-xl overflow-hidden border border-slate-800 bg-slate-950">
            {selectedCenter ? (
              <iframe
                title="OpenStreetMap Facility Location"
                width="100%"
                height="100%"
                frameBorder="0"
                scrolling="no"
                marginHeight="0"
                marginWidth="0"
                src={`https://www.openstreetmap.org/export/embed.html?bbox=${selectedCenter.lng - 0.03}%2C${selectedCenter.lat - 0.03}%2C${selectedCenter.lng + 0.03}%2C${selectedCenter.lat + 0.03}&layer=mapnik&marker=${selectedCenter.lat}%2C${selectedCenter.lng}`}
                className="opacity-90 grayscale contrast-125 invert"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-slate-500 text-xs">
                No recycling centers match your filter criteria.
              </div>
            )}

            {/* Selected Center Floating Info Box */}
            {selectedCenter && (
              <div className="absolute bottom-3 left-3 right-3 glass-panel rounded-xl p-3 border border-slate-800/90 shadow-2xl flex items-center justify-between">
                <div>
                  <div className="flex items-center space-x-1.5">
                    <CheckCircle2 className="w-4 h-4 text-eco-400" />
                    <h4 className="text-xs font-bold text-white truncate max-w-[200px]">
                      {selectedCenter.name}
                    </h4>
                  </div>
                  <p className="text-[11px] text-slate-400 truncate max-w-[240px]">
                    {selectedCenter.address}
                  </p>
                </div>

                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(selectedCenter.name + ' ' + selectedCenter.address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 bg-eco-500 hover:bg-eco-400 text-slate-950 font-bold text-xs rounded-lg flex items-center space-x-1 shrink-0"
                >
                  <span>Directions</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Centers Directory List */}
        <div className="lg:col-span-5 glass-panel rounded-2xl p-4 border border-slate-800 shadow-xl flex flex-col h-[480px]">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
            Facility Directory ({centersList.length})
          </h3>

          <div className="flex-1 overflow-y-auto space-y-3 pr-1">
            {centersList.length === 0 ? (
              <div className="text-center py-8 text-slate-500 text-xs">
                No recycling centers found. Try clearing filters.
              </div>
            ) : (
              centersList.map((center) => {
                const isSelected = selectedCenter?.id === center.id;
                return (
                  <div
                    key={center.id}
                    onClick={() => setSelectedCenter(center)}
                    className={`p-3.5 rounded-xl border cursor-pointer transition-all ${
                      isSelected
                        ? 'border-eco-400 bg-eco-500/10 shadow-lg'
                        : 'border-slate-800 bg-slate-900/60 hover:border-slate-700 hover:bg-slate-800/60'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center space-x-2">
                          <h4 className="text-xs font-bold text-white">{center.name}</h4>
                          {center.verified && (
                            <span className="px-1.5 py-0.5 rounded text-[9px] font-extrabold bg-eco-500/20 text-eco-300 border border-eco-500/30">
                              VERIFIED
                            </span>
                          )}
                        </div>
                        <span className="text-[10px] font-semibold text-ocean-400">{center.type}</span>
                      </div>
                      <span className="text-xs font-mono font-bold text-eco-400 bg-eco-500/10 px-2 py-0.5 rounded border border-eco-500/30">
                        {center.distanceKm} km
                      </span>
                    </div>

                    <p className="text-[11px] text-slate-400 mt-1 line-clamp-1">{center.address}</p>

                    {/* Accepted Plastic Pills */}
                    <div className="flex flex-wrap gap-1 mt-2.5">
                      {center.acceptedPlastics.map((p) => (
                        <span key={p} className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 text-[10px] font-bold">
                          {p}
                        </span>
                      ))}
                    </div>

                    {/* Contact & Hours */}
                    <div className="flex items-center justify-between text-[10px] text-slate-400 mt-2.5 pt-2 border-t border-slate-800">
                      <span className="flex items-center space-x-1">
                        <Phone className="w-3 h-3 text-slate-500" />
                        <span>{center.phone}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <Clock className="w-3 h-3 text-slate-500" />
                        <span>{center.hours}</span>
                      </span>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
