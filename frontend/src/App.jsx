import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import Header from './components/Header';
import AuthModal from './components/AuthModal';
import ImageScanner from './components/ImageScanner';
import LiveCameraScanner from './components/LiveCameraScanner';
import DetectionOverlay from './components/DetectionOverlay';
import ResultCard from './components/ResultCard';
import CarbonImpact from './components/CarbonImpact';
import Recommendation from './components/Recommendation';
import ModelBenchmark from './components/ModelBenchmark';
import Dashboard from './components/Dashboard';
import HistoryLog from './components/HistoryLog';
import KnowledgeBase from './components/KnowledgeBase';

import { predictPlasticItem, getAnalyticsStats } from './services/api';
import {
  getCurrentUser,
  logoutUser,
  getUserScans,
  saveUserScan,
  clearUserScans
} from './services/auth';
import { SAMPLE_ITEMS } from './data/mockPlastics';

export default function App() {
  const [activeTab, setActiveTab] = useState('scan');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [weightGrams, setWeightGrams] = useState(25);
  const [selectedModel, setSelectedModel] = useState('dual_engine');
  const [scanResult, setScanResult] = useState(null);
  const [stats, setStats] = useState(null);

  // ── Auth state ──────────────────────────────────────────────────────────────
  const [currentUser, setCurrentUser] = useState(null);
  const [showAuthModal, setShowAuthModal] = useState(false);

  // ── Per-user scan history (persisted to localStorage) ──────────────────────
  const [userScans, setUserScans] = useState([]);

  // Bootstrap: load persisted user & their scan history on mount
  useEffect(() => {
    const user = getCurrentUser();
    setCurrentUser(user);
    if (user) {
      const history = getUserScans(user.email);
      setUserScans(history);
    }
    getAnalyticsStats().then(data => setStats(data));

    // Auto-preview on first load
    handleAnalyzeImage({
      imageInput: SAMPLE_ITEMS[0].image,
      selectedSampleId: SAMPLE_ITEMS[0].id,
      weightGrams: 25,
      modelKey: 'dual_engine'
    });
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // When user changes (login / logout), reload their history
  useEffect(() => {
    if (currentUser) {
      const history = getUserScans(currentUser.email);
      setUserScans(history);
    } else {
      setUserScans([]);
    }
  }, [currentUser]);

  // ── Auth handlers ────────────────────────────────────────────────────────────
  const handleAuthSuccess = (user) => {
    setCurrentUser(user);
    setShowAuthModal(false);
  };

  const handleLogout = () => {
    logoutUser();
    setCurrentUser(null);
  };

  // ── Core analysis logic ──────────────────────────────────────────────────────
  const handleAnalyzeImage = async ({ imageInput, selectedSampleId, weightGrams: wg, modelKey }) => {
    setIsAnalyzing(true);
    try {
      const activeModelKey = modelKey || selectedModel;
      const result = await predictPlasticItem(imageInput, selectedSampleId, wg ?? weightGrams, activeModelKey);
      setScanResult(result);

      // Save to user-scoped history if logged in
      if (currentUser) {
        const updated = saveUserScan(currentUser.email, result);
        if (updated) setUserScans(updated);
      }

      // Celebrate high recyclability
      if (result.recyclable) {
        confetti({
          particleCount: 60,
          spread: 65,
          origin: { y: 0.8 },
          colors: ['#22c55e', '#38bdf8', '#4ade80']
        });
      }
    } catch (err) {
      console.error('Prediction failed:', err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleLiveLockItem = (lockedPayload) => {
    handleAnalyzeImage(lockedPayload);
    setActiveTab('scan');
  };

  const handleClearHistory = () => {
    if (currentUser) {
      clearUserScans(currentUser.email);
      setUserScans([]);
    }
  };

  // Cumulative CO₂ avoided (based on current user's scans or session)
  const cumulativeCo2Avoided = (
    userScans.reduce((sum, item) => sum + (item.carbonSavedKg || 0.02), 0) +
    (userScans.length === 0 ? 1.42 : 0)
  ).toFixed(2);

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100">

      {/* Auth Modal – rendered at the top level so it sits above everything */}
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        onAuthSuccess={handleAuthSuccess}
      />

      {/* App Top Navigation Bar */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        totalScansCount={userScans.length}
        totalCo2Avoided={cumulativeCo2Avoided}
        currentUser={currentUser}
        onOpenAuth={() => setShowAuthModal(true)}
        onLogout={handleLogout}
      />

      {/* Main App Workspace */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">

        {/* ── Guest banner: prompt sign-in for persistent history ── */}
        {!currentUser && (
          <div className="flex items-center justify-between gap-4 px-5 py-3 rounded-2xl bg-eco-950/40 border border-eco-500/20 text-xs animate-fadeIn">
            <div className="flex items-center space-x-2 text-eco-300">
              <span className="text-lg">🔒</span>
              <span>
                <strong>Sign in</strong> to save your scan history, carbon wallet, and recycling achievements across sessions.
              </span>
            </div>
            <button
              onClick={() => setShowAuthModal(true)}
              className="shrink-0 px-4 py-1.5 rounded-xl bg-eco-500 hover:bg-eco-400 text-slate-950 font-bold transition-all"
            >
              Sign In / Register
            </button>
          </div>
        )}

        {/* Tab 1: Scan & Upload XAI */}
        {activeTab === 'scan' && (
          <div className="space-y-8 animate-fadeIn">
            <ImageScanner
              onAnalyze={handleAnalyzeImage}
              isAnalyzing={isAnalyzing}
              currentWeight={weightGrams}
              setWeight={setWeightGrams}
              selectedModel={selectedModel}
              setSelectedModel={setSelectedModel}
            />

            {scanResult && (
              <div className="space-y-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  <div className="lg:col-span-6">
                    <DetectionOverlay scanResult={scanResult} />
                  </div>
                  <div className="lg:col-span-6">
                    <ResultCard scanResult={scanResult} />
                  </div>
                </div>
                <CarbonImpact
                  scanResult={scanResult}
                  weightGrams={weightGrams}
                  setWeightGrams={setWeightGrams}
                />
                <Recommendation scanResult={scanResult} />
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Continuous Real-Time Live Camera AI Detector */}
        {activeTab === 'live' && (
          <div className="space-y-8 animate-fadeIn">
            <LiveCameraScanner
              onLockItem={handleLiveLockItem}
              currentWeight={weightGrams}
              selectedModel={selectedModel}
            />
            {scanResult && (
              <div className="space-y-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  <div className="lg:col-span-6">
                    <DetectionOverlay scanResult={scanResult} />
                  </div>
                  <div className="lg:col-span-6">
                    <ResultCard scanResult={scanResult} />
                  </div>
                </div>
                <CarbonImpact
                  scanResult={scanResult}
                  weightGrams={weightGrams}
                  setWeightGrams={setWeightGrams}
                />
                <Recommendation scanResult={scanResult} />
              </div>
            )}
          </div>
        )}

        {/* Tab 3: Research Benchmarks */}
        {activeTab === 'benchmarks' && <ModelBenchmark />}

        {/* Tab 4: Analytics Dashboard */}
        {activeTab === 'dashboard' && stats && <Dashboard stats={stats} userScans={userScans} currentUser={currentUser} />}

        {/* Tab 5: Knowledge Base */}
        {activeTab === 'knowledge' && <KnowledgeBase />}

        {/* Tab 6: Account-Scoped Scan History */}
        {activeTab === 'history' && (
          <HistoryLog
            userScans={userScans}
            currentUser={currentUser}
            onSelectScan={(scan) => {
              setScanResult(scan);
              setActiveTab('scan');
            }}
            onClearHistory={handleClearHistory}
            onOpenAuth={() => setShowAuthModal(true)}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="glass-panel border-t border-slate-900 py-6 mt-12 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-2">
            <span className="font-bold text-slate-300">VISION2RECYCLE AI</span>
            <span>• Saveetha Engineering College Research Framework</span>
          </div>
          <p className="text-slate-400">
            Real-Time YOLOv8 Detection & Grad-CAM Interpretability Engine — Account-Based History
          </p>
        </div>
      </footer>
    </div>
  );
}
