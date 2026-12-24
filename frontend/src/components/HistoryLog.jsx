import React, { useState } from 'react';
import { History, Search, Download, Trash2, CheckCircle2, XCircle, Printer, LogIn, ShieldCheck } from 'lucide-react';

export default function HistoryLog({ userScans = [], onSelectScan, onClearHistory, currentUser, onOpenAuth }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [confirmClear, setConfirmClear] = useState(false);

  const filteredScans = userScans.filter(scan =>
    scan.itemTitle?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    scan.plasticType?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleExportJSON = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(userScans, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `vision2recycle-scans-${currentUser?.email || 'user'}-${Date.now()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const handlePrintReport = () => {
    window.print();
  };

  const handleExecuteClear = () => {
    if (onClearHistory) {
      onClearHistory();
    }
    setConfirmClear(false);
  };

  return (
    <div className="glass-panel rounded-2xl p-6 border border-slate-800 shadow-xl space-y-6">

      {/* ── Guest gate: prompt sign-in ──────────────────────────────── */}
      {!currentUser && (
        <div className="flex flex-col items-center justify-center py-20 space-y-5 text-center animate-fadeIn">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-eco-600 to-ocean-500 p-0.5 shadow-xl shadow-eco-500/20 mx-auto flex items-center justify-center">
            <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
              <ShieldCheck className="w-8 h-8 text-eco-400" />
            </div>
          </div>
          <div>
            <h3 className="font-display text-xl font-bold text-white mb-2">Personal Scan History</h3>
            <p className="text-sm text-slate-400 max-w-sm mx-auto leading-relaxed">
              Sign in to access your private carbon accounting wallet, recycling achievements, and full scan history — all persisted across sessions.
            </p>
          </div>
          <button
            onClick={onOpenAuth}
            className="flex items-center space-x-2 px-6 py-2.5 rounded-xl bg-eco-500 hover:bg-eco-400 text-slate-950 font-bold text-sm transition-all shadow-lg shadow-eco-500/20"
          >
            <LogIn className="w-4 h-4" />
            <span>Sign In / Create Account</span>
          </button>
          <p className="text-[11px] text-slate-500">
            Demo accounts available — no email verification required.
          </p>
        </div>
      )}

      {/* ── Authenticated history ──────────────────────────────────── */}
      {currentUser && (
        <>
          {/* Header & Export CTAs */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800/80 pb-4">
            <div>
              <div className="flex items-center space-x-2 mb-1">
                <span className="px-2 py-0.5 rounded text-[10px] font-black uppercase bg-eco-500/10 text-eco-400 border border-eco-500/30">
                  ACCOUNT HISTORY
                </span>
                <span className="text-xs text-slate-400 font-mono">
                  {currentUser.name} ({currentUser.email})
                </span>
              </div>
              <h2 className="font-display text-xl font-bold text-white flex items-center space-x-2">
                <History className="w-5 h-5 text-eco-400" />
                <span>My Personal Scan Records ({userScans.length})</span>
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {/* Search */}
              <div className="relative w-44">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search items..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 focus:border-eco-500 rounded-xl pl-8 pr-3 py-1.5 text-xs text-white placeholder-slate-500 outline-none"
                />
              </div>

              <button
                onClick={handleExportJSON}
                disabled={userScans.length === 0}
                className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 disabled:opacity-50 text-slate-200 text-xs font-bold rounded-xl border border-slate-700 flex items-center space-x-1.5"
              >
                <Download className="w-3.5 h-3.5 text-eco-400" />
                <span>Export JSON</span>
              </button>

              <button
                onClick={handlePrintReport}
                disabled={userScans.length === 0}
                className="px-3 py-1.5 bg-eco-500 hover:bg-eco-400 disabled:opacity-50 text-slate-950 text-xs font-bold rounded-xl flex items-center space-x-1.5"
              >
                <Printer className="w-3.5 h-3.5 text-slate-950" />
                <span>Print PDF</span>
              </button>

              {/* Clear My History Action */}
              {userScans.length > 0 && (
                confirmClear ? (
                  <div className="flex items-center space-x-1 bg-rose-950/80 p-1 rounded-xl border border-rose-500/50">
                    <button
                      onClick={handleExecuteClear}
                      className="px-2.5 py-1 bg-rose-600 hover:bg-rose-500 text-white text-[11px] font-bold rounded-lg"
                    >
                      Confirm Delete
                    </button>
                    <button
                      onClick={() => setConfirmClear(false)}
                      className="px-2 py-1 text-slate-300 hover:text-white text-[11px]"
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => setConfirmClear(true)}
                    className="px-3 py-1.5 bg-slate-900 hover:bg-rose-950/60 text-slate-400 hover:text-rose-400 text-xs font-bold rounded-xl border border-slate-700 flex items-center space-x-1 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5 text-rose-400" />
                    <span>Clear History</span>
                  </button>
                )
              )}
            </div>
          </div>

          {/* History Table */}
          <div className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-950">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-900/80 text-slate-400 border-b border-slate-800 font-bold uppercase tracking-wider">
                  <th className="p-3">Date</th>
                  <th className="p-3">Item Description</th>
                  <th className="p-3">Resin Code</th>
                  <th className="p-3">Mass</th>
                  <th className="p-3">Cleanliness</th>
                  <th className="p-3">Recyclability</th>
                  <th className="p-3">CO₂ Avoided</th>
                  <th className="p-3 text-right">Disposal</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-900 text-slate-200">
                {filteredScans.length === 0 ? (
                  <tr>
                    <td colSpan="8" className="p-12 text-center text-slate-400">
                      <div className="w-12 h-12 rounded-2xl bg-slate-900 border border-slate-800 mx-auto mb-3 flex items-center justify-center text-2xl">
                        🌱
                      </div>
                      <h4 className="font-bold text-white text-sm mb-1">No Scans Recorded Yet</h4>
                      <p className="text-xs text-slate-500 max-w-sm mx-auto">
                        Your personal history is clean. Upload a photo or use the Live Camera to analyze your first plastic item!
                      </p>
                    </td>
                  </tr>
                ) : (
                  filteredScans.map((log, idx) => (
                    <tr
                      key={log.id || idx}
                      className="hover:bg-slate-900/50 transition-colors cursor-pointer"
                      onClick={() => onSelectScan && onSelectScan(log)}
                    >
                      <td className="p-3 font-mono text-slate-400">
                        {new Date(log.date || log.timestamp || Date.now()).toLocaleDateString()}
                      </td>
                      <td className="p-3 font-semibold text-white">
                        {log.itemTitle || log.title || 'Scanned Item'}
                      </td>
                      <td className="p-3">
                        <span className="px-2 py-0.5 rounded font-black font-mono text-[10px] bg-slate-800 text-eco-400 border border-slate-700">
                          {log.plasticType}
                        </span>
                      </td>
                      <td className="p-3 font-mono text-slate-300">
                        {log.weightGrams}g
                      </td>
                      <td className="p-3">
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-900 text-slate-300 border border-slate-800">
                          {log.cleanliness || 'Clean'}
                        </span>
                      </td>
                      <td className="p-3">
                        {log.recyclable !== false ? (
                          <span className="inline-flex items-center space-x-1 text-eco-400 font-bold">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>Recyclable</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center space-x-1 text-rose-400 font-bold">
                            <XCircle className="w-3.5 h-3.5" />
                            <span>Non-Recyclable</span>
                          </span>
                        )}
                      </td>
                      <td className="p-3 font-mono font-bold text-eco-400">
                        +{(log.carbonSavedKg || log.carbon?.saved || 0.02).toFixed(3)} kg
                      </td>
                      <td className="p-3 text-right">
                        <span className="px-2.5 py-1 rounded-lg bg-slate-900 text-slate-300 font-bold text-[10px] border border-slate-800">
                          {log.disposalChoice || 'Recycled'}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}
