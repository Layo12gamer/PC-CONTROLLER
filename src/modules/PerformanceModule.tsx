import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Activity,
  Cpu,
  HardDrive,
  Zap,
  Thermometer,
  Shield,
  CheckCircle2,
  RefreshCw,
  Sliders
} from 'lucide-react';

export function PerformanceModule() {
  const { stats, addToast, theme } = useApp();
  const [selectedPowerPlan, setSelectedPowerPlan] = useState<'ultimate' | 'balanced' | 'eco'>('ultimate');
  const [isCleaning, setIsCleaning] = useState(false);

  const handleCleanMemory = () => {
    setIsCleaning(true);
    setTimeout(() => {
      setIsCleaning(false);
      addToast('Memory Cleared', 'Freed 3.4 GB of inactive RAM and standby cache.', 'success');
    }, 1200);
  };

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 glass-panel p-6 rounded-2xl">
        <div>
          <h2 className="text-xl font-bold text-white mb-1">Performance Analyzer & Hardware</h2>
          <p className="text-xs text-slate-400">Real-time hardware telemetry and ultimate performance power plans</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={handleCleanMemory}
            disabled={isCleaning}
            className="px-4 py-2.5 rounded-xl font-medium text-xs text-white shadow-xl transition-all hover:scale-105 flex items-center gap-2 border border-white/10 disabled:opacity-50"
            style={{ backgroundColor: theme.accentColor }}
          >
            <RefreshCw className={`w-4 h-4 ${isCleaning ? 'animate-spin' : ''}`} />
            <span>{isCleaning ? 'Cleaning RAM...' : 'Free RAM Cache'}</span>
          </button>
        </div>
      </div>

      {/* Power Plans */}
      <div className="glass-panel rounded-2xl p-6">
        <h3 className="text-base font-bold text-white mb-4">Windows Power Plans</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div
            onClick={() => { setSelectedPowerPlan('ultimate'); addToast('Power Plan', 'Ultimate Performance activated', 'success'); }}
            className={`p-4 rounded-xl border cursor-pointer transition-all ${
              selectedPowerPlan === 'ultimate' ? 'border-blue-500 bg-blue-950/30 shadow-lg' : 'border-white/5 bg-slate-950/50 hover:border-white/15'
            }`}
          >
            <div className="flex justify-between items-center mb-2">
              <span className="font-bold text-sm text-white">Ultimate Performance</span>
              {selectedPowerPlan === 'ultimate' && <CheckCircle2 className="w-4 h-4 text-blue-400" />}
            </div>
            <p className="text-xs text-slate-400">Removes micro-latencies and maximizes CPU & GPU clock frequencies.</p>
          </div>

          <div
            onClick={() => { setSelectedPowerPlan('balanced'); addToast('Power Plan', 'Balanced mode activated', 'success'); }}
            className={`p-4 rounded-xl border cursor-pointer transition-all ${
              selectedPowerPlan === 'balanced' ? 'border-blue-500 bg-blue-950/30 shadow-lg' : 'border-white/5 bg-slate-950/50 hover:border-white/15'
            }`}
          >
            <div className="flex justify-between items-center mb-2">
              <span className="font-bold text-sm text-white">Balanced (Recommended)</span>
              {selectedPowerPlan === 'balanced' && <CheckCircle2 className="w-4 h-4 text-blue-400" />}
            </div>
            <p className="text-xs text-slate-400">Dynamic workload scaling for optimal thermal and energy efficiency.</p>
          </div>

          <div
            onClick={() => { setSelectedPowerPlan('eco'); addToast('Power Plan', 'Eco mode activated', 'success'); }}
            className={`p-4 rounded-xl border cursor-pointer transition-all ${
              selectedPowerPlan === 'eco' ? 'border-blue-500 bg-blue-950/30 shadow-lg' : 'border-white/5 bg-slate-950/50 hover:border-white/15'
            }`}
          >
            <div className="flex justify-between items-center mb-2">
              <span className="font-bold text-sm text-white">Eco Saver</span>
              {selectedPowerPlan === 'eco' && <CheckCircle2 className="w-4 h-4 text-blue-400" />}
            </div>
            <p className="text-xs text-slate-400">Reduces thermal footprint and fan speeds for quiet office operation.</p>
          </div>
        </div>
      </div>

      {/* Storage Drives */}
      <div className="glass-panel rounded-2xl p-6">
        <h3 className="text-base font-bold text-white mb-4">Storage Drives & Health</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {stats.storage.drives.map(drive => {
            const used = drive.total - drive.free;
            const percentage = Math.round((used / drive.total) * 100);
            return (
              <div key={drive.letter} className="p-4 rounded-xl bg-slate-950/60 border border-white/5">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                      <HardDrive className="w-4 h-4" />
                    </div>
                    <div>
                      <h5 className="font-bold text-sm text-white">{drive.letter} - {drive.name}</h5>
                      <p className="text-[10px] text-slate-400">{drive.free} GB free of {drive.total} GB ({drive.type})</p>
                    </div>
                  </div>
                  <span className="text-xs font-mono text-slate-300">{percentage}%</span>
                </div>
                <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-500 rounded-full" style={{ width: `${percentage}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
