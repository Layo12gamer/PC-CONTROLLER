import React from 'react';
import { useApp } from '../context/AppContext';
import { LayoutGrid, Plus, Trash2, Cpu, Music, Clock } from 'lucide-react';

export function WidgetsModule() {
  const { widgets, addWidget, removeWidget } = useApp();

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 glass-panel p-6 rounded-2xl">
        <div>
          <h2 className="text-xl font-bold text-white mb-1">Floating Desktop Widgets</h2>
          <p className="text-xs text-slate-400">Customize your desktop with interactive widgets for hardware, Spotify, and system stats</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => addWidget('hardware', 'Hardware Monitor')}
            className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-medium text-xs transition-colors flex items-center gap-2 shadow-lg shadow-blue-500/20"
          >
            <Plus className="w-4 h-4" />
            <span>Hardware Widget</span>
          </button>
          <button
            onClick={() => addWidget('spotify', 'Spotify Mini')}
            className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-medium text-xs transition-colors flex items-center gap-2 shadow-lg shadow-emerald-500/20"
          >
            <Plus className="w-4 h-4" />
            <span>Spotify Widget</span>
          </button>
        </div>
      </div>

      {/* Widgets Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {widgets.map(w => (
          <div key={w.id} className="glass-panel rounded-2xl p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                    <LayoutGrid className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-white">{w.title}</h4>
                    <p className="text-[10px] text-slate-400 uppercase font-mono">Type: {w.type}</p>
                  </div>
                </div>
                <button
                  onClick={() => removeWidget(w.id)}
                  className="p-2 rounded-xl bg-rose-950/60 hover:bg-rose-900 text-rose-300 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="p-4 rounded-xl bg-slate-950/60 border border-white/5 text-xs text-slate-300 mb-4">
                Position: X: {Math.round(w.x)}, Y: {Math.round(w.y)} • Size: {w.w}x{w.h}px
              </div>
            </div>

            <div className="text-[11px] text-emerald-400 font-mono flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Active on Desktop</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
