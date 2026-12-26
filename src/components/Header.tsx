import React from 'react';
import { useApp } from '../context/AppContext';
import {
  Cpu,
  Activity,
  HardDrive,
  Music,
  Play,
  Pause,
  SkipForward,
  Volume2,
  Maximize2,
  Bell,
  Sparkles,
  Command
} from 'lucide-react';

export function Header() {
  const {
    stats,
    currentTrack,
    isPlaying,
    togglePlay,
    nextTrack,
    setFloatingMusicOpen,
    isFloatingMusicOpen,
    setCommandPaletteOpen,
    theme,
    updateTheme
  } = useApp();

  const accentColors = [
    { name: 'Azul Neón', value: '#3b82f6' },
    { name: 'Esmeralda', value: '#10b981' },
    { name: 'Violeta', value: '#8b5cf6' },
    { name: 'Fucsia', value: '#ec4899' },
    { name: 'Ámbar', value: '#f59e0b' }
  ];

  return (
    <header className="h-16 glass-header px-6 flex items-center justify-between z-20 select-none shrink-0">
      {/* Native bridge status: these figures are currently sample data until the Windows agent is connected. */}
      <div className="hidden xl:flex items-center gap-2 px-3 py-1.5 rounded-lg border border-amber-300/15 bg-amber-300/[0.06] text-[10px] font-semibold uppercase tracking-wider text-amber-200/80">
        <span className="w-1.5 h-1.5 rounded-full bg-amber-300 animate-pulse" />
        Demo · datos de muestra
      </div>

      {/* Hardware Pills Overview */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-slate-900/60 border border-white/5 text-xs text-slate-300 shadow-inner">
          <Cpu className="w-3.5 h-3.5 text-blue-400" />
          <span>CPU: <strong className="text-white font-mono">{stats.cpu.usage}%</strong> <span className="text-slate-400">({stats.cpu.temp}°C)</span></span>
        </div>
        <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-slate-900/60 border border-white/5 text-xs text-slate-300 shadow-inner">
          <Activity className="w-3.5 h-3.5 text-emerald-400" />
          <span>RAM: <strong className="text-white font-mono">{stats.ram.used}GB</strong> <span className="text-slate-400">({stats.ram.percentage}%)</span></span>
        </div>
        <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-slate-900/60 border border-white/5 text-xs text-slate-300 hidden md:flex shadow-inner">
          <HardDrive className="w-3.5 h-3.5 text-amber-400" />
          <span>GPU: <strong className="text-white font-mono">{stats.gpu.usage}%</strong> <span className="text-slate-400">({stats.gpu.temp}°C)</span></span>
        </div>
      </div>

      {/* Center / Right Controls: Music Mini Player & Quick Actions */}
      <div className="flex items-center gap-4">
        {/* Mini Music Bar */}
        <div className="hidden lg:flex items-center gap-3 px-3.5 py-1.5 rounded-xl bg-slate-900/80 border border-white/10 shadow-lg">
          <img src={currentTrack.coverUrl} alt={currentTrack.title} className="w-7 h-7 rounded-lg object-cover shadow" />
          <div className="max-w-[140px]">
            <p className="text-xs font-semibold text-white truncate">{currentTrack.title}</p>
            <p className="text-[10px] text-slate-400 truncate">{currentTrack.artist}</p>
          </div>
          <div className="flex items-center gap-1 ml-2">
            <button
              onClick={togglePlay}
              className="p-1.5 rounded-lg hover:bg-white/10 text-slate-300 hover:text-white transition-colors"
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            </button>
            <button
              onClick={nextTrack}
              className="p-1.5 rounded-lg hover:bg-white/10 text-slate-300 hover:text-white transition-colors"
            >
              <SkipForward className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setFloatingMusicOpen(!isFloatingMusicOpen)}
              className="p-1.5 rounded-lg hover:bg-white/10 text-slate-300 hover:text-white transition-colors ml-1"
              title="Abrir Widget Flotante"
            >
              <Maximize2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Accent Color Quick Switcher */}
        <div className="flex items-center gap-1.5 bg-slate-900/60 border border-white/5 px-2.5 py-1.5 rounded-xl">
          <Sparkles className="w-3.5 h-3.5 text-slate-400 ml-0.5" />
          {accentColors.map(c => (
            <button
              key={c.value}
              onClick={() => updateTheme({ accentColor: c.value })}
              className={`w-4 h-4 rounded-full transition-transform ${theme.accentColor === c.value ? 'scale-125 ring-2 ring-white/60 shadow-md' : 'opacity-70 hover:opacity-100'}`}
              style={{ backgroundColor: c.value }}
              title={c.name}
            />
          ))}
        </div>

        {/* Command Palette Button */}
        <button
          onClick={() => setCommandPaletteOpen(true)}
          className="p-2 rounded-xl bg-slate-900/60 border border-white/5 text-slate-400 hover:text-white hover:border-white/15 transition-colors shadow-inner"
          title="Buscar (Ctrl+K)"
        >
          <Command className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
}
