import React, { useState, useRef } from 'react';
import { Upload, Camera, Sparkles, Image as ImageIcon, Scale, RefreshCw, Cpu, Layers, Sliders, CheckCircle2, Zap } from 'lucide-react';
import { SAMPLE_ITEMS, MODEL_BENCHMARKS } from '../data/mockPlastics';
import { estimateMassFromGeometry } from '../services/api';

export default function ImageScanner({ onAnalyze, isAnalyzing, currentWeight, setWeight, selectedModel, setSelectedModel }) {
  const [activeMode, setActiveMode] = useState('upload'); // 'upload' | 'camera' | 'samples'
  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [selectedSampleId, setSelectedSampleId] = useState(null);
  const [cameraActive, setCameraActive] = useState(false);
  const [autoMassEnabled, setAutoMassEnabled] = useState(true);
  const videoRef = useRef(null);
  const fileInputRef = useRef(null);

  // File Upload Handlers
  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      processSelectedFile(e.target.files[0]);
    }
  };

  const processSelectedFile = (file) => {
    setSelectedFile(file);
    setSelectedSampleId(null);
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
    if (autoMassEnabled) {
      setWeight(24.5); // Default CV estimated mass
    }
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processSelectedFile(e.dataTransfer.files[0]);
    }
  };

  // Preset Sample Selection
  const handleSelectSample = (sample) => {
    setSelectedSampleId(sample.id);
    setSelectedFile(null);
    setPreviewUrl(sample.image);
    if (autoMassEnabled) {
      setWeight(sample.autoEstimatedWeight || sample.defaultWeight);
    } else {
      setWeight(sample.defaultWeight);
    }
  };

  // Live Camera Scanner
  const startCamera = async () => {
    setActiveMode('camera');
    setCameraActive(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.error('Webcam error:', err);
      alert('Camera access unavailable or blocked. You can upload an image or select a sample instead.');
      setActiveMode('upload');
      setCameraActive(false);
    }
  };

  const captureCameraFrame = () => {
    if (!videoRef.current) return;
    const canvas = document.createElement('canvas');
    canvas.width = videoRef.current.videoWidth || 640;
    canvas.height = videoRef.current.videoHeight || 480;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
    const dataUrl = canvas.toDataURL('image/jpeg');
    setPreviewUrl(dataUrl);
    setSelectedFile(dataUrl);
    setSelectedSampleId(null);

    if (videoRef.current.srcObject) {
      videoRef.current.srcObject.getTracks().forEach(track => track.stop());
    }
    setCameraActive(false);
  };

  const handleStartAnalysis = () => {
    if (!previewUrl) return;
    onAnalyze({
      imageInput: selectedFile || previewUrl,
      selectedSampleId,
      weightGrams: currentWeight,
      modelKey: selectedModel
    });
  };

  return (
    <div className="glass-panel rounded-2xl p-6 border border-slate-800 shadow-xl relative overflow-hidden space-y-6">
      {/* Background Accent Blur */}
      <div className="absolute -top-24 -left-24 w-60 h-60 bg-eco-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 w-60 h-60 bg-ocean-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header & Mode Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800/60 pb-4">
        <div>
          <div className="flex items-center space-x-2 mb-1">
            <span className="px-2.5 py-0.5 rounded text-[10px] font-black uppercase tracking-wider bg-eco-500/10 text-eco-400 border border-eco-500/30">
              VISION2RECYCLE PIPELINE
            </span>
            <span className="px-2.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
              CV DENSITY ESTIMATION
            </span>
          </div>
          <h2 className="font-display text-xl font-bold text-white flex items-center space-x-2">
            <Sparkles className="w-5 h-5 text-eco-400" />
            <span>AI Plastic Waste Scanner & XAI Engine</span>
          </h2>
        </div>

        {/* Input Mode Tabs */}
        <div className="flex items-center space-x-1 bg-slate-900/90 p-1 rounded-xl border border-slate-800 self-start sm:self-auto">
          <button
            onClick={() => { setActiveMode('upload'); setCameraActive(false); }}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeMode === 'upload' ? 'bg-eco-500 text-slate-950 shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Upload className="w-3.5 h-3.5" />
            <span>Upload</span>
          </button>
          <button
            onClick={startCamera}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeMode === 'camera' ? 'bg-eco-500 text-slate-950 shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Camera className="w-3.5 h-3.5" />
            <span>Live Cam</span>
          </button>
          <button
            onClick={() => { setActiveMode('samples'); setCameraActive(false); }}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeMode === 'samples' ? 'bg-eco-500 text-slate-950 shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            <ImageIcon className="w-3.5 h-3.5" />
            <span>Samples</span>
          </button>
        </div>
      </div>

      {/* Model Architecture & Preprocessing Configuration Bar */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 p-4 rounded-xl bg-slate-900/90 border border-slate-800">
        {/* Architecture Selector */}
        <div className="md:col-span-7 space-y-1">
          <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center space-x-1">
            <Cpu className="w-3.5 h-3.5 text-eco-400" />
            <span>Deep Learning Architecture (Section III-B):</span>
          </label>
          <select
            value={selectedModel}
            onChange={(e) => setSelectedModel(e.target.value)}
            className="w-full bg-slate-950 border border-slate-700 focus:border-eco-500 rounded-lg px-3 py-1.5 text-xs text-white outline-none font-semibold"
          >
            {MODEL_BENCHMARKS.map((m) => (
              <option key={m.key} value={m.key}>
                {m.name} ({m.accuracy}% Acc)
              </option>
            ))}
          </select>
        </div>

        {/* Preprocessing Indicators */}
        <div className="md:col-span-5 space-y-1">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center space-x-1">
            <Sliders className="w-3.5 h-3.5 text-ocean-400" />
            <span>Preprocessing Pipeline (Section III-A):</span>
          </span>
          <div className="flex flex-wrap gap-1 text-[10px]">
            <span className="px-2 py-0.5 rounded bg-slate-950 text-eco-400 font-mono border border-slate-800">
              Min-Max [0, 1]
            </span>
            <span className="px-2 py-0.5 rounded bg-slate-950 text-ocean-400 font-mono border border-slate-800">
              224 × 224 × 3
            </span>
            <span className="px-2 py-0.5 rounded bg-slate-950 text-purple-300 font-mono border border-slate-800">
              Aug: ±20° Rot / Flip
            </span>
          </div>
        </div>
      </div>

      {/* Main Scanner Container */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Image Input Area */}
        <div className="lg:col-span-7 flex flex-col">
          {activeMode === 'camera' && cameraActive ? (
            <div className="relative rounded-xl overflow-hidden bg-slate-900 border border-slate-800 aspect-video flex items-center justify-center">
              <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover" />
              <div className="absolute inset-8 border-2 border-dashed border-eco-400/60 rounded-xl pointer-events-none flex items-center justify-center">
                <div className="w-8 h-8 border-t-2 border-l-2 border-eco-400 absolute top-0 left-0" />
                <div className="w-8 h-8 border-t-2 border-r-2 border-eco-400 absolute top-0 right-0" />
                <div className="w-8 h-8 border-b-2 border-l-2 border-eco-400 absolute bottom-0 left-0" />
                <div className="w-8 h-8 border-b-2 border-r-2 border-eco-400 absolute bottom-0 right-0" />
                <div className="scan-line-animation" />
              </div>
              <button
                onClick={captureCameraFrame}
                className="absolute bottom-4 left-1/2 -translate-x-1/2 px-6 py-2.5 bg-eco-500 hover:bg-eco-400 text-slate-950 font-bold text-xs rounded-full shadow-lg flex items-center space-x-2"
              >
                <Camera className="w-4 h-4" />
                <span>Capture Frame</span>
              </button>
            </div>
          ) : previewUrl ? (
            /* Selected Image Preview with Rescan Button */
            <div className="relative rounded-xl overflow-hidden bg-slate-900 border border-slate-800 aspect-video group">
              <img src={previewUrl} alt="Waste preview" className="w-full h-full object-contain bg-slate-950/80" />
              <div className="absolute inset-0 bg-gradient-to-b from-eco-500/10 via-transparent to-slate-950/60 pointer-events-none" />
              <div className="scan-line-animation" />

              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                <span className="px-2.5 py-1 bg-slate-950/90 text-eco-400 border border-eco-500/30 text-[11px] font-semibold rounded-lg flex items-center space-x-1">
                  <Sparkles className="w-3 h-3 text-eco-400" />
                  <span>Ready for Multi-Part Classification</span>
                </span>

                <button
                  onClick={() => { setPreviewUrl(null); setSelectedFile(null); setSelectedSampleId(null); }}
                  className="px-3 py-1 bg-slate-900/90 hover:bg-slate-800 text-slate-300 text-xs font-semibold rounded-lg border border-slate-700 flex items-center space-x-1"
                >
                  <RefreshCw className="w-3 h-3" />
                  <span>Change</span>
                </button>
              </div>
            </div>
          ) : (
            /* Drag and Drop Zone */
            <div
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all flex flex-col items-center justify-center min-h-[240px] ${
                dragActive
                  ? 'border-eco-400 bg-eco-500/10'
                  : 'border-slate-800 bg-slate-900/40 hover:border-eco-500/50 hover:bg-slate-900/80'
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
              <div className="w-14 h-14 rounded-2xl bg-eco-500/10 border border-eco-500/20 flex items-center justify-center mb-3 text-eco-400">
                <Upload className="w-7 h-7" />
              </div>
              <h3 className="text-sm font-bold text-white mb-1">
                Drag & Drop Plastic Photo Here
              </h3>
              <p className="text-xs text-slate-400 max-w-xs mb-3">
                Supports JPG, PNG, WEBP. Preprocessed automatically to 224×224 normalized tensor.
              </p>
              <span className="px-4 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 border border-slate-700">
                Browse Files
              </span>
            </div>
          )}

          {/* Automated AI Mass Estimation & Fine-Tuning Slider */}
          <div className="mt-4 p-4 rounded-xl bg-slate-900/70 border border-slate-800/80 space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-300 flex items-center space-x-1.5">
                <Scale className="w-3.5 h-3.5 text-eco-400" />
                <span>Estimated Item Mass (m):</span>
              </span>

              {/* Mode Toggle Button */}
              <button
                onClick={() => setAutoMassEnabled(!autoMassEnabled)}
                className={`px-2 py-0.5 rounded text-[10px] font-bold flex items-center space-x-1 transition-all ${
                  autoMassEnabled
                    ? 'bg-eco-500 text-slate-950'
                    : 'bg-slate-800 text-slate-300 border border-slate-700'
                }`}
              >
                <Zap className="w-3 h-3" />
                <span>{autoMassEnabled ? 'AI Auto-Density ON' : 'Manual Override'}</span>
              </button>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-[11px] text-slate-400 font-mono">
                {autoMassEnabled ? 'm = Volume(cm³) × Polymer Density(ρ)' : 'Custom slider adjustment'}
              </span>
              <span className="font-mono font-bold text-eco-400 bg-eco-500/10 px-2 py-0.5 rounded border border-eco-500/30">
                {currentWeight} grams
              </span>
            </div>

            <input
              type="range"
              min="5"
              max="500"
              step="5"
              value={currentWeight}
              onChange={(e) => {
                setWeight(Number(e.target.value));
                setAutoMassEnabled(false);
              }}
              className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-eco-500"
            />
          </div>
        </div>

        {/* Right Column: Sample Selector & Action CTA */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
          <div>
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center space-x-1">
              <ImageIcon className="w-3.5 h-3.5 text-ocean-400" />
              <span>Or Choose a Sample Plastic Item:</span>
            </h4>

            {/* Samples Grid */}
            <div className="grid grid-cols-3 gap-2">
              {SAMPLE_ITEMS.map((item) => {
                const isSelected = selectedSampleId === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleSelectSample(item)}
                    className={`relative rounded-xl overflow-hidden border text-left p-1.5 transition-all group ${
                      isSelected
                        ? 'border-eco-400 bg-eco-500/10 ring-2 ring-eco-500/30'
                        : 'border-slate-800 bg-slate-900/60 hover:border-slate-700 hover:bg-slate-800/60'
                    }`}
                  >
                    <div className="aspect-square rounded-lg overflow-hidden bg-slate-950 mb-1">
                      <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                    </div>
                    <p className="text-[11px] font-bold text-white truncate">{item.category}</p>
                    <span className="text-[9px] font-bold text-eco-400">{item.plasticType}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Primary Action CTA */}
          <button
            onClick={handleStartAnalysis}
            disabled={!previewUrl || isAnalyzing}
            className={`w-full py-3.5 px-6 rounded-xl font-display font-bold text-sm flex items-center justify-center space-x-2 transition-all shadow-lg ${
              !previewUrl || isAnalyzing
                ? 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700'
                : 'bg-gradient-to-r from-eco-500 via-eco-400 to-ocean-400 hover:from-eco-400 hover:to-ocean-300 text-slate-950 shadow-eco-500/20 hover:shadow-eco-500/40 active:scale-[0.99]'
            }`}
          >
            {isAnalyzing ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin text-slate-950" />
                <span>Processing Multi-Part Decomposition & Density Estimation...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-slate-950" />
                <span>Decompose & Estimate Carbon Footprint</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
