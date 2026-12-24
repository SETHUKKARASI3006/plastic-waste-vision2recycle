import React from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, PointElement, LineElement, BarElement } from 'chart.js';
import { Doughnut, Line, Bar } from 'react-chartjs-2';
import { BarChart3, TrendingUp, Leaf, Award, Recycle, ShieldCheck, Zap } from 'lucide-react';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, PointElement, LineElement, BarElement);

export default function Dashboard({ stats }) {
  if (!stats) return null;

  // Chart 1: Doughnut Chart Data (Plastic Category Distribution)
  const doughnutData = {
    labels: Object.keys(stats.plasticDistribution),
    datasets: [
      {
        label: 'Items Detected',
        data: Object.values(stats.plasticDistribution),
        backgroundColor: [
          '#0ea5e9', // PET
          '#10b981', // HDPE
          '#ec4899', // PP
          '#8b5cf6', // LDPE
          '#ef4444', // PS
          '#f59e0b', // PVC
          '#64748b', // OTHER
        ],
        borderColor: '#0f172a',
        borderWidth: 2,
      },
    ],
  };

  const doughnutOptions = {
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          color: '#cbd5e1',
          font: { family: 'Inter', size: 11 },
          padding: 14,
        },
      },
    },
    cutout: '70%',
    responsive: true,
    maintainAspectRatio: false,
  };

  // Chart 2: Line Chart Data (Weekly Trends)
  const lineData = {
    labels: stats.weeklyTrends.map(t => t.day),
    datasets: [
      {
        label: 'Scans Analyzed',
        data: stats.weeklyTrends.map(t => t.scans),
        borderColor: '#22c55e',
        backgroundColor: 'rgba(34, 197, 94, 0.1)',
        tension: 0.4,
        fill: true,
      },
      {
        label: 'CO₂ Avoided (kg)',
        data: stats.weeklyTrends.map(t => t.co2Saved),
        borderColor: '#38bdf8',
        backgroundColor: 'transparent',
        tension: 0.4,
        borderDash: [5, 5],
      }
    ],
  };

  const lineOptions = {
    plugins: {
      legend: {
        position: 'top',
        labels: { color: '#cbd5e1', font: { family: 'Inter', size: 11 } },
      },
    },
    scales: {
      x: { grid: { color: 'rgba(255, 255, 255, 0.05)' }, ticks: { color: '#94a3b8' } },
      y: { grid: { color: 'rgba(255, 255, 255, 0.05)' }, ticks: { color: '#94a3b8' } },
    },
    responsive: true,
    maintainAspectRatio: false,
  };

  return (
    <div className="space-y-6">
      {/* Top 4 Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Total Scans */}
        <div className="glass-panel rounded-2xl p-5 border border-slate-800 shadow-xl flex items-center space-x-4">
          <div className="w-12 h-12 rounded-xl bg-ocean-500/10 text-ocean-400 border border-ocean-500/20 flex items-center justify-center shrink-0">
            <BarChart3 className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Scanned</span>
            <h3 className="text-2xl font-black text-white font-mono mt-0.5">{stats.totalScans}</h3>
            <span className="text-[10px] font-bold text-eco-400 flex items-center space-x-0.5 mt-0.5">
              <TrendingUp className="w-3 h-3" />
              <span>+18.4% this week</span>
            </span>
          </div>
        </div>

        {/* Card 2: Recyclable % */}
        <div className="glass-panel rounded-2xl p-5 border border-slate-800 shadow-xl flex items-center space-x-4">
          <div className="w-12 h-12 rounded-xl bg-eco-500/10 text-eco-400 border border-eco-500/20 flex items-center justify-center shrink-0">
            <Recycle className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Recyclable Waste</span>
            <h3 className="text-2xl font-black text-white font-mono mt-0.5">{stats.recyclablePercent}%</h3>
            <span className="text-[10px] text-slate-400 mt-0.5 block">High recovery potential</span>
          </div>
        </div>

        {/* Card 3: CO2 Avoided */}
        <div className="glass-panel rounded-2xl p-5 border border-slate-800 shadow-xl flex items-center space-x-4">
          <div className="w-12 h-12 rounded-xl bg-eco-500/10 text-eco-400 border border-eco-500/20 flex items-center justify-center shrink-0">
            <Leaf className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">CO₂ Avoided</span>
            <h3 className="text-2xl font-black text-eco-400 font-mono mt-0.5">{stats.totalCo2AvoidedKg} kg</h3>
            <span className="text-[10px] text-slate-400 mt-0.5 block">Equivalent ~54 km driven</span>
          </div>
        </div>

        {/* Card 4: Top Plastic */}
        <div className="glass-panel rounded-2xl p-5 border border-slate-800 shadow-xl flex items-center space-x-4">
          <div className="w-12 h-12 rounded-xl bg-yellow-500/10 text-yellow-400 border border-yellow-500/20 flex items-center justify-center shrink-0">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Dominant Type</span>
            <h3 className="text-2xl font-black text-white font-mono mt-0.5">{stats.topPlasticType}</h3>
            <span className="text-[10px] text-slate-400 mt-0.5 block">Beverage container PET</span>
          </div>
        </div>
      </div>

      {/* Analytics Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Chart 1: Category Doughnut */}
        <div className="lg:col-span-5 glass-panel rounded-2xl p-6 border border-slate-800 shadow-xl flex flex-col justify-between">
          <div>
            <h3 className="font-display text-base font-bold text-white mb-1">
              Plastic Category Distribution
            </h3>
            <p className="text-xs text-slate-400 mb-4">
              Breakdown of detected polymer resin types (#1 to #7)
            </p>
          </div>

          <div className="relative h-64 flex items-center justify-center">
            <Doughnut data={doughnutData} options={doughnutOptions} />
            <div className="absolute flex flex-col items-center pointer-events-none">
              <span className="text-xl font-black font-mono text-white">{stats.totalScans}</span>
              <span className="text-[10px] text-slate-400 uppercase font-bold">Total Items</span>
            </div>
          </div>
        </div>

        {/* Chart 2: Weekly Trends Line Chart */}
        <div className="lg:col-span-7 glass-panel rounded-2xl p-6 border border-slate-800 shadow-xl flex flex-col justify-between">
          <div>
            <h3 className="font-display text-base font-bold text-white mb-1">
              Weekly Uploads & Carbon Avoided Trends
            </h3>
            <p className="text-xs text-slate-400 mb-4">
              Daily volume of scanned plastic waste and cumulative CO₂ savings
            </p>
          </div>

          <div className="h-64">
            <Line data={lineData} options={lineOptions} />
          </div>
        </div>
      </div>

      {/* Badges & Sustainability Achievements */}
      <div className="glass-panel rounded-2xl p-6 border border-slate-800 shadow-xl">
        <h3 className="font-display text-base font-bold text-white mb-4 flex items-center space-x-2">
          <Award className="w-5 h-5 text-yellow-400" />
          <span>User Sustainability Milestones & Badges</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-eco-500/20 text-eco-400 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-white">Eco Champion Level 2</h4>
              <p className="text-[11px] text-slate-400">100+ Scans Completed</p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-ocean-500/20 text-ocean-400 flex items-center justify-center shrink-0">
              <Leaf className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-white">Carbon Guardian</h4>
              <p className="text-[11px] text-slate-400">10+ kg CO₂ Avoided</p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-yellow-500/20 text-yellow-400 flex items-center justify-center shrink-0">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-white">Zero Waste Pioneer</h4>
              <p className="text-[11px] text-slate-400">75%+ Recyclable Ratio</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
