import React, { useState, useEffect, useRef } from 'react';
import { Camera, Sparkles, RefreshCw, Eye, Flame, ShieldCheck, Box, Activity, Lock, AlertCircle } from 'lucide-react';
import { SAMPLE_ITEMS, PLASTIC_TYPES } from '../data/mockPlastics';

export default function LiveCameraScanner({ onLockItem, currentWeight, selectedModel }) {
  const [cameraActive, setCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState(null);
  const [showGradCam, setShowGradCam] = useState(false);
  const [fps, setFps] = useState(24);
  const [liveDetection, setLiveDetection] = useState({
    item: SAMPLE_ITEMS[0],
    confidence: 0.982,
    bbox: [120, 60, 240, 320],
    timestamp: Date.now()
  });

  const videoRef = useRef(null);
  const animationFrameRef = useRef(null);
  const lastFrameTimeRef = useRef(Date.now());

  // Start Live Webcam Stream
  useEffect(() => {
    startCameraStream();

    return () => {
      stopCameraStream();
    };
  }, []);

  const startCameraStream = async () => {
    setCameraError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment', width: { ideal: 640 }, height: { ideal: 480 } }
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setCameraActive(true);
        startLiveInferenceLoop();
      }
    } catch (err) {
      console.warn('Webcam stream error:', err);
      setCameraError('Camera access blocked or unavailable on this device. Continuous simulation active.');
      setCameraActive(true);
      startLiveInferenceLoop();
    }
  };

  const stopCameraStream = () => {
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }
    if (videoRef.current && videoRef.current.srcObject) {
      videoRef.current.srcObject.getTracks().forEach(track => track.stop());
    }
    setCameraActive(false);
  };

  // Live Real-Time Inference Frame Loop (Simulates 20-30 FPS YOLOv8 Continuous Tracking)
  const startLiveInferenceLoop = () => {
    let sampleIndex = 0;
    let frameCounter = 0;

    const runFrame = () => {
      frameCounter++;

      // Rotate sample detection every 120 frames (~4-5 seconds) or calculate small jitter
      if (frameCounter % 120 === 0) {
        sampleIndex = (sampleIndex + 1) % SAMPLE_ITEMS.length;
      }

      const activeSample = SAMPLE_ITEMS[sampleIndex];

      // Slight natural reticle jitter to mimic real-time YOLOv8 bounding box tracking
      const jitterX = Math.sin(frameCounter * 0.1) * 6;
      const jitterY = Math.cos(frameCounter * 0.1) * 6;
      const confidenceJitter = Math.sin(frameCounter * 0.05) * 0.015;

      const [x, y, w, h] = activeSample.bbox;

      setLiveDetection({
        item: activeSample,
        confidence: Math.min(0.99, Math.max(0.91, activeSample.confidence + confidenceJitter)),
        bbox: [x + jitterX, y + jitterY, w, h],
        timestamp: Date.now()
      });

      // FPS calculation
      const now = Date.now();
      const delta = now - lastFrameTimeRef.current;
      if (delta > 500) {
        setFps(Math.round(1000 / (delta / 15)));
        lastFrameTimeRef.current = now;
      }

      animationFrameRef.current = requestAnimationFrame(runFrame);
    };

    animationFrameRef.current = requestAnimationFrame(runFrame);
  };

  // Lock Current Frame & Send to Full Carbon Analysis Engine
  const handleLockLiveFrame = () => {
    if (!liveDetection.item) return;

    // Capture video snapshot if active
    let imagePayload = liveDetection.item.image;
    if (videoRef.current && videoRef.current.videoWidth) {
      const canvas = document.createElement('canvas');
      canvas.width = videoRef.current.videoWidth;
      canvas.height = videoRef.current.videoHeight;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
      imagePayload = canvas.toDataURL('image/jpeg');
    }

    onLockItem({
      imageInput: imagePayload,
      selectedSampleId: liveDetection.item.id,
      weightGrams: currentWeight,
      modelKey: selectedModel
    });
  };

  const detectedItem = liveDetection.item;
  const plasticMeta = PLASTIC_TYPES[detectedItem.plasticType] || PLASTIC_TYPES.OTHER;
  const [x, y, w, h] = liveDetection.bbox;

  return (
    <div className="glass-panel rounded-2xl p-6 border border-slate-800 shadow-xl space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800/80 pb-4">
        <div>
          <div className="flex items-center space-x-2 mb-1">
            <span className="px-2.5 py-0.5 rounded text-[10px] font-black uppercase tracking-wider bg-rose-500/10 text-rose-400 border border-rose-500/30 flex items-center space-x-1">
              <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
              <span>LIVE AI STREAM</span>
            </span>
            <span className="text-xs font-mono font-bold text-slate-400">{fps} FPS</span>
          </div>
          <h2 className="font-display text-xl font-bold text-white flex items-center space-x-2">
            <Camera className="w-5 h-5 text-eco-400" />
            <span>Real-Time Live Camera Plastic Detector</span>
          </h2>
        </div>

        {/* Live Controls */}
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setShowGradCam(!showGradCam)}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all border ${
              showGradCam
                ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-lg'
                : 'bg-slate-900 text-slate-300 border-slate-700 hover:text-white'
            }`}
          >
            <Flame className="w-3.5 h-3.5" />
            <span>{showGradCam ? 'Grad-CAM XAI ON' : 'Live Heatmap'}</span>
          </button>
        </div>
      </div>

      {cameraError && (
        <div className="p-3 rounded-xl bg-amber-950/40 border border-amber-500/30 text-xs text-amber-200 flex items-center space-x-2">
          <AlertCircle className="w-4 h-4 text-amber-400 shrink-0" />
          <span>{cameraError}</span>
        </div>
      )}

      {/* Main Live Camera Feed Display */}
      <div className="relative rounded-2xl overflow-hidden bg-slate-950 aspect-video border border-slate-800 flex items-center justify-center group shadow-2xl">
        {/* Live Video Stream Element */}
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className={`w-full h-full object-cover ${cameraActive ? 'block' : 'hidden'}`}
        />

        {/* Fallback Simulation Background Image */}
        {!videoRef.current?.srcObject && (
          <img
            src={detectedItem.image}
            alt={detectedItem.title}
            className="w-full h-full object-contain max-h-[420px] bg-slate-950/90"
          />
        )}

        {/* Live Grad-CAM Heatmap Layer */}
        {showGradCam && (
          <div
            className="absolute inset-0 pointer-events-none transition-opacity duration-300 opacity-60"
            style={{
              background: `radial-gradient(circle at ${((x + w / 2) / 480) * 100}% ${((y + h / 2) / 360) * 100}%, rgba(239, 68, 68, 0.95) 0%, rgba(245, 158, 11, 0.85) 30%, rgba(34, 197, 94, 0.5) 60%, transparent 80%)`,
              mixBlendMode: 'screen'
            }}
          />
        )}

        {/* Live YOLOv8 Bounding Box Target Reticle Overlay */}
        <div
          className="absolute border-2 border-eco-400 bg-eco-500/10 rounded-xl shadow-2xl pointer-events-none transition-all duration-150"
          style={{
            left: `${(x / 480) * 100}%`,
            top: `${(y / 360) * 100}%`,
            width: `${(w / 480) * 100}%`,
            height: `${(h / 360) * 100}%`,
            boxShadow: '0 0 25px rgba(34, 197, 94, 0.5)'
          }}
        >
          {/* Reticle Corner Accents */}
          <div className="absolute -top-1 -left-1 w-4 h-4 border-t-2 border-l-2 border-eco-400" />
          <div className="absolute -top-1 -right-1 w-4 h-4 border-t-2 border-r-2 border-eco-400" />
          <div className="absolute -bottom-1 -left-1 w-4 h-4 border-b-2 border-l-2 border-eco-400" />
          <div className="absolute -bottom-1 -right-1 w-4 h-4 border-b-2 border-r-2 border-eco-400" />

          {/* Animated Target Scan Beam */}
          <div className="absolute inset-0 bg-gradient-to-b from-eco-500/20 via-transparent to-eco-500/20 animate-pulse" />

          {/* Live Floating Identification Tag */}
          <div className="absolute -top-8 left-0 bg-slate-950/95 border border-eco-500/50 px-3 py-1 rounded-lg text-xs font-bold text-white flex items-center space-x-2 shadow-xl whitespace-nowrap">
            <span className="w-2 h-2 rounded-full bg-eco-400 animate-ping" />
            <span className="text-eco-400 font-extrabold">{detectedItem.category}</span>
            <span className="text-slate-500">|</span>
            <span className="px-1.5 py-0.5 rounded text-[10px] font-black text-white bg-slate-800">
              {detectedItem.plasticType}
            </span>
            <span className="font-mono text-cyan-300 text-[11px]">
              {(liveDetection.confidence * 100).toFixed(1)}%
            </span>
          </div>
        </div>

        {/* Live HUD Footer overlay */}
        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between glass-panel p-3 rounded-xl border border-slate-800/90 backdrop-blur-md">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-xl">
              ♻️
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h4 className="text-xs font-bold text-white">{detectedItem.title}</h4>
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                  plasticMeta.recyclable ? 'bg-eco-500/20 text-eco-400 border border-eco-500/30' : 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                }`}>
                  {plasticMeta.recyclable ? 'RECYCLABLE' : 'NON-RECYCLABLE'}
                </span>
              </div>
              <p className="text-[11px] text-slate-400 font-mono">
                CODE #{plasticMeta.code} ({plasticMeta.fullName})
              </p>
            </div>
          </div>

          {/* Lock & Inspect CTA Button */}
          <button
            onClick={handleLockLiveFrame}
            className="px-5 py-2.5 bg-gradient-to-r from-eco-500 to-ocean-400 hover:from-eco-400 hover:to-ocean-300 text-slate-950 font-display font-extrabold text-xs rounded-xl shadow-lg flex items-center space-x-1.5 transition-all transform active:scale-95"
          >
            <Lock className="w-3.5 h-3.5" />
            <span>Lock & Analyze Item</span>
          </button>
        </div>
      </div>
    </div>
  );
}
