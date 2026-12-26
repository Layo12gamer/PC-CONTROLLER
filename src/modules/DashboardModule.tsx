import React from 'react';
import { useApp } from '../context/AppContext';
import {
  Cpu,
  Activity,
  HardDrive,
  Gamepad2,
  Zap,
  ShieldCheck,
  TrendingUp,
  Server,
  Play,
  ArrowUpRight,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';

export function DashboardModule() {
  const { stats, gameProfiles, toggleGameMode, setActiveModule, theme } = useApp();

  const activeGames = gameProfiles.filter(g => g.status === 'running');

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-2xl glass-panel p-8 shadow-2xl">
        <div className="absolute right-0 top-0 w-96 h-full bg-gradient-to-l from-blue-500/15 via-purple-500/10 to-transparent pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-xs font-semibold mb-4">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Modo demostración · datos simulados</span>
            </div>
            <h2 className="text-3xl font-extrabold text-white tracking-tight mb-2">
              PC Control Center
            </h2>
            <p className="text-slate-400 text-xs leading-relaxed">
              Panel de control en desarrollo. Conecta el agente nativo de Windows para consultar telemetría y ejecutar acciones reales.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setActiveModule('performance')}
              className="px-5 py-3 rounded-xl font-medium text-xs text-white shadow-xl transition-all hover:scale-105 flex items-center gap-2 border border-white/10"
              style={{ backgroundColor: theme.accentColor }}
            >
              <Activity className="w-4 h-4" />
              <span>Performance Analyzer</span>
            </button>
            <button
              onClick={() => setActiveModule('gaming')}
              className="px-5 py-3 rounded-xl font-medium text-xs bg-slate-900/80 hover:bg-slate-800 text-slate-200 transition-all border border-white/10 flex items-center gap-2 shadow-lg"
            >
              <Gamepad2 className="w-4 h-4 text-purple-400" />
              <span>Game Profiles</span>
            </button>
          </div>
        </div>
      </div>

      {/* Hardware Radial / Gauge Grid (IQON Style) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* CPU */}
        <div className="glass-panel glass-panel-hover rounded-2xl p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                  <Cpu className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-white">Processor</h4>
                  <p className="text-[11px] text-slate-400">Procesador · muestra</p>
                </div>
              </div>
              <span className="text-xs font-mono text-emerald-400 bg-emerald-950/60 px-2.5 py-1 rounded-lg border border-emerald-800/50">
                {stats.cpu.temp}°C
              </span>
            </div>

            {/* Radial Arc Simulation */}
            <div className="py-4 flex flex-col items-center justify-center">
              <div className="relative w-32 h-32 flex items-center justify-center rounded-full border-4 border-slate-800/80 shadow-inner">
                <div className="absolute inset-0 rounded-full border-4 border-blue-500 border-t-transparent animate-spin-slow" style={{ opacity: stats.cpu.usage / 100 + 0.3 }} />
                <div className="text-center">
                  <span className="text-2xl font-black font-mono text-white">{stats.cpu.usage}%</span>
                  <span className="block text-[10px] text-slate-400 uppercase tracking-widest mt-0.5">Utilization</span>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-white/5 flex justify-between items-center text-xs">
            <span className="text-slate-400">Status</span>
            <span className="text-emerald-400 font-medium">Optimal</span>
          </div>
        </div>

        {/* RAM */}
        <div className="glass-panel glass-panel-hover rounded-2xl p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                  <Activity className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-white">Memory (RAM)</h4>
                  <p className="text-[11px] text-slate-400">Memoria · muestra</p>
                </div>
              </div>
              <span className="text-xs font-mono text-emerald-400 bg-emerald-950/60 px-2.5 py-1 rounded-lg border border-emerald-800/50">
                Optimal
              </span>
            </div>

            <div className="py-4 flex flex-col items-center justify-center">
              <div className="relative w-32 h-32 flex items-center justify-center rounded-full border-4 border-slate-800/80 shadow-inner">
                <div className="absolute inset-0 rounded-full border-4 border-emerald-500 border-t-transparent animate-spin-slow" style={{ opacity: stats.ram.percentage / 100 + 0.3 }} />
                <div className="text-center">
                  <span className="text-2xl font-black font-mono text-white">{stats.ram.percentage}%</span>
                  <span className="block text-[10px] text-slate-400 uppercase tracking-widest mt-0.5">Utilization</span>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-white/5 flex justify-between items-center text-xs">
            <span className="text-slate-400">Used</span>
            <span className="text-white font-mono font-medium">{stats.ram.used} GB / {stats.ram.total} GB</span>
          </div>
        </div>

        {/* GPU */}
        <div className="glass-panel glass-panel-hover rounded-2xl p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
                  <HardDrive className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-white">Video Card</h4>
                  <p className="text-[11px] text-slate-400">GPU · muestra</p>
                </div>
              </div>
              <span className="text-xs font-mono text-purple-400 bg-purple-950/60 px-2.5 py-1 rounded-lg border border-purple-800/50">
                {stats.gpu.temp}°C
              </span>
            </div>

            <div className="py-4 flex flex-col items-center justify-center">
              <div className="relative w-32 h-32 flex items-center justify-center rounded-full border-4 border-slate-800/80 shadow-inner">
                <div className="absolute inset-0 rounded-full border-4 border-purple-500 border-t-transparent animate-spin-slow" style={{ opacity: stats.gpu.usage / 100 + 0.3 }} />
                <div className="text-center">
                  <span className="text-2xl font-black font-mono text-white">{stats.gpu.usage}%</span>
                  <span className="block text-[10px] text-slate-400 uppercase tracking-widest mt-0.5">Utilization</span>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-white/5 flex justify-between items-center text-xs">
            <span className="text-slate-400">VRAM</span>
            <span className="text-white font-mono font-medium">{stats.gpu.vramUsed} / {stats.gpu.vramTotal} GB</span>
          </div>
        </div>

        {/* Storage */}
        <div className="glass-panel glass-panel-hover rounded-2xl p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
                  <Zap className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-white">Storage Drive</h4>
                  <p className="text-[11px] text-slate-400">Unidad · muestra</p>
                </div>
              </div>
              <span className="text-xs font-mono text-amber-400 bg-amber-950/60 px-2.5 py-1 rounded-lg border border-amber-800/50">
                Optimal
              </span>
            </div>

            <div className="py-4 flex flex-col items-center justify-center">
              <div className="relative w-32 h-32 flex items-center justify-center rounded-full border-4 border-slate-800/80 shadow-inner">
                <div className="absolute inset-0 rounded-full border-4 border-amber-500 border-t-transparent animate-spin-slow" style={{ opacity: 0.83 }} />
                <div className="text-center">
                  <span className="text-2xl font-black font-mono text-white">83%</span>
                  <span className="block text-[10px] text-slate-400 uppercase tracking-widest mt-0.5">Utilization</span>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-white/5 flex justify-between items-center text-xs">
            <span className="text-slate-400">Free Space</span>
            <span className="text-white font-mono font-medium">348 GB / 2048 GB</span>
          </div>
        </div>
      </div>

      {/* Active Game Profiles & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Active Games */}
        <div className="lg:col-span-2 glass-panel rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-base font-bold text-white">Gaming Profiles & Optimization</h3>
              <p className="text-xs text-slate-400">Automatic game detection and background task suspension</p>
            </div>
            <button
              onClick={() => setActiveModule('gaming')}
              className="text-xs text-blue-400 hover:text-blue-300 font-medium flex items-center gap-1"
            >
              <span>View all</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {gameProfiles.map(game => {
              const isRunning = game.status === 'running';
              return (
                <div
                  key={game.id}
                  className={`relative rounded-xl border p-4 flex flex-col justify-between overflow-hidden transition-all ${
                    isRunning ? 'border-purple-500/50 bg-purple-950/20' : 'border-white/5 bg-slate-950/50'
                  }`}
                >
                  <div className="absolute inset-0 opacity-15 bg-cover bg-center pointer-events-none" style={{ backgroundImage: `url(${game.coverUrl})` }} />
                  <div className="relative z-10">
                    <div className="flex justify-between items-start mb-2">
                      <span className={`text-[10px] font-semibold px-2.5 py-0.5 rounded-full uppercase ${
                        isRunning ? 'bg-purple-600 text-white' : 'bg-slate-800 text-slate-300'
                      }`}>
                        {isRunning ? 'Running' : 'Ready'}
                      </span>
                    </div>
                    <h4 className="font-bold text-sm text-white mb-1">{game.name}</h4>
                    <p className="text-[10px] text-slate-400 mb-4">Mode: {game.powerMode.toUpperCase()}</p>
                  </div>
                  <div className="relative z-10">
                    <button
                      onClick={() => toggleGameMode(game.id)}
                      className={`w-full py-2.5 rounded-xl font-medium text-xs flex items-center justify-center gap-2 transition-all ${
                        isRunning
                          ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30 hover:bg-rose-500/30'
                          : 'bg-purple-600 hover:bg-purple-500 text-white shadow-lg shadow-purple-500/20'
                      }`}
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>{isRunning ? 'Stop Game' : 'Launch & Optimize'}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* System Health Center */}
        <div className="glass-panel rounded-2xl p-6 flex flex-col justify-between">
          <div>
            <h3 className="text-base font-bold text-white mb-1">Health Center</h3>
            <p className="text-xs text-slate-400 mb-6">Self-help tools for troubleshooting</p>

            <div className="space-y-4">
              <div className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-950/60 border border-white/5">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                <div>
                  <h5 className="font-semibold text-xs text-white">Temperatures</h5>
                  <p className="text-[10px] text-slate-400">Datos de demostración; diagnóstico real pendiente.</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-950/60 border border-white/5">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                <div>
                  <h5 className="font-semibold text-xs text-white">System Stability</h5>
                  <p className="text-[10px] text-slate-400">Sin conexión al diagnóstico nativo.</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-950/60 border border-white/5">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                <div>
                  <h5 className="font-semibold text-xs text-white">Drivers Updated</h5>
                  <p className="text-[10px] text-slate-400">Versión del controlador no disponible.</p>
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={() => setActiveModule('settings')}
            className="w-full mt-6 py-2.5 rounded-xl font-medium text-xs bg-white/5 hover:bg-white/10 text-slate-200 transition-colors border border-white/10"
          >
            All Settings
          </button>
        </div>
      </div>
    </div>
  );
}
