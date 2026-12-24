import React from 'react';
import { Leaf, BarChart3, BookOpen, History, Camera, Award, Cpu, Video, User, LogOut, LogIn } from 'lucide-react';

export default function Header({
  activeTab,
  setActiveTab,
  totalScansCount = 0,
  totalCo2Avoided = '0.00',
  currentUser,
  onOpenAuth,
  onLogout
}) {
  const navItems = [
    { id: 'scan', label: 'Scan & XAI', icon: Camera },
    { id: 'live', label: 'Live Cam AI', icon: Video, isLive: true },
    { id: 'benchmarks', label: 'Research Benchmarks', icon: Cpu },
    { id: 'dashboard', label: 'Analytics Dashboard', icon: BarChart3 },
    { id: 'knowledge', label: 'Plastic Guide', icon: BookOpen },
    { id: 'history', label: 'Scan History', icon: History },
  ];

  return (
    <header className="sticky top-0 z-50 glass-panel border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Research Framework Badge */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab('scan')}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-eco-600 via-eco-500 to-ocean-400 p-0.5 shadow-lg shadow-eco-500/20 flex items-center justify-center">
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                <Leaf className="w-5 h-5 text-eco-400 animate-pulse-slow" />
              </div>
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-display font-extrabold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-100 to-eco-400">
                  VISION2RECYCLE<span className="text-eco-400">.AI</span>
                </span>
                <span className="px-2 py-0.5 text-[10px] font-bold tracking-wider uppercase bg-eco-500/10 text-eco-400 border border-eco-500/30 rounded-full">
                  RESEARCH
                </span>
              </div>
              <p className="text-xs text-slate-400 font-medium hidden sm:block">
                Account-Based Waste Detection & Carbon Estimator
              </p>
            </div>
          </div>

          {/* Center Navigation Tabs */}
          <nav className="hidden lg:flex space-x-1 bg-slate-900/90 p-1 rounded-xl border border-slate-800">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center space-x-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 relative ${
                    isActive
                      ? 'bg-gradient-to-r from-eco-600 to-eco-500 text-white shadow-md shadow-eco-500/20'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                  {item.isLive && (
                    <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping absolute top-1 right-1" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* User Account & Metrics Bar */}
          <div className="flex items-center space-x-3">
            {/* Eco Counters */}
            <div className="hidden xl:flex items-center space-x-3 px-3 py-1.5 rounded-xl bg-slate-900/80 border border-slate-800 text-xs">
              <div className="flex items-center space-x-1.5">
                <Award className="w-3.5 h-3.5 text-yellow-400" />
                <span className="text-slate-400">My Scans:</span>
                <span className="font-bold text-white font-mono">{totalScansCount}</span>
              </div>
              <div className="h-3 w-px bg-slate-800" />
              <div className="flex items-center space-x-1.5">
                <Leaf className="w-3.5 h-3.5 text-eco-400" />
                <span className="text-slate-400">CO₂ Avoided:</span>
                <span className="font-bold text-eco-400 font-mono">{totalCo2Avoided} kg</span>
              </div>
            </div>

            {/* User Profile Badge / Sign In Trigger */}
            {currentUser ? (
              <div className="flex items-center space-x-2 bg-slate-900/90 pl-2 pr-3 py-1 rounded-xl border border-slate-800">
                <span className="text-lg leading-none">{currentUser.avatar || '👤'}</span>
                <div className="text-left hidden sm:block">
                  <div className="font-bold text-xs text-white truncate max-w-[120px]">{currentUser.name}</div>
                  <span className="text-[10px] text-eco-400 truncate block">{currentUser.role}</span>
                </div>
                <button
                  onClick={onLogout}
                  title="Sign out"
                  className="p-1 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-slate-800/80 transition-colors ml-1"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <button
                onClick={onOpenAuth}
                className="flex items-center space-x-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold bg-eco-500 hover:bg-eco-400 text-slate-950 transition-all shadow-md shadow-eco-500/20"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>Sign In</span>
              </button>
            )}
          </div>
        </div>

        {/* Mobile Navigation Row */}
        <div className="lg:hidden flex overflow-x-auto space-x-1 py-2 border-t border-slate-900 scrollbar-none">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center space-x-1.5 px-3 py-1 rounded-lg text-xs font-semibold whitespace-nowrap ${
                  isActive ? 'bg-eco-500 text-slate-950' : 'text-slate-400 bg-slate-900/60'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
}
