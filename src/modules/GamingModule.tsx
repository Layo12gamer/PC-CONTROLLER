import React from 'react';
import { useApp } from '../context/AppContext';
import { Gamepad2, Play, Sliders, Zap, CheckCircle2 } from 'lucide-react';

export function GamingModule() {
  const { gameProfiles, toggleGameMode, updateGameProfile, addToast } = useApp();

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Header */}
      <div className="glass-panel p-6 rounded-2xl">
        <h2 className="text-xl font-bold text-white mb-1">Gaming Center & Auto-Optimization</h2>
        <p className="text-xs text-slate-400">Individual game profiles, GPU priority scheduling, and background app suspension</p>
      </div>

      {/* Game Profiles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {gameProfiles.map(game => {
          const isRunning = game.status === 'running';
          return (
            <div
              key={game.id}
              className={`rounded-2xl glass-panel overflow-hidden flex flex-col justify-between transition-all ${
                isRunning ? 'border-purple-500 shadow-xl shadow-purple-500/15' : 'border-white/5'
              }`}
            >
              <div className="relative h-44 bg-slate-950">
                <img src={game.coverUrl} alt={game.name} className="w-full h-full object-cover opacity-70" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent" />
                <div className="absolute top-3 right-3">
                  <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                    isRunning ? 'bg-purple-600 text-white animate-pulse' : 'bg-slate-950/80 text-slate-300'
                  }`}>
                    {isRunning ? 'Running' : 'Ready'}
                  </span>
                </div>
                <div className="absolute bottom-3 left-4">
                  <h4 className="font-extrabold text-lg text-white">{game.name}</h4>
                  <p className="text-xs text-slate-300 font-mono">{game.executable}</p>
                </div>
              </div>

              <div className="p-5 space-y-4">
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="p-2.5 rounded-xl bg-slate-950/60 border border-white/5">
                    <span className="text-slate-400 block mb-0.5">Power Mode</span>
                    <strong className="text-white uppercase">{game.powerMode}</strong>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-950/60 border border-white/5">
                    <span className="text-slate-400 block mb-0.5">FPS Limit</span>
                    <strong className="text-white font-mono">{game.fpsLimit} FPS</strong>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs text-slate-300 bg-slate-950/40 p-3 rounded-xl border border-white/5">
                  <span>Suspend Background Apps</span>
                  <input
                    type="checkbox"
                    checked={game.bgAppsSuspended}
                    onChange={e => {
                      updateGameProfile(game.id, { bgAppsSuspended: e.target.checked });
                      addToast('Updated', 'Background app suspension preference saved', 'success');
                    }}
                    className="w-4 h-4 accent-purple-500 rounded cursor-pointer"
                  />
                </div>

                <button
                  onClick={() => toggleGameMode(game.id)}
                  className={`w-full py-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all ${
                    isRunning
                      ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40 hover:bg-rose-500/30'
                      : 'bg-purple-600 hover:bg-purple-500 text-white shadow-lg shadow-purple-500/25'
                  }`}
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>{isRunning ? 'Stop Gaming Mode' : 'Launch & Optimize'}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
