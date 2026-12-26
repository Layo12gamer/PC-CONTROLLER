import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { ModuleId } from '../types';
import {
  Search,
  LayoutDashboard,
  Activity,
  Cpu,
  Gamepad2,
  FolderOpen,
  Music,
  LayoutGrid,
  Palette,
  Zap,
  Sliders,
  Wrench,
  Settings,
  X
} from 'lucide-react';

export function CommandPalette() {
  const { isCommandPaletteOpen, setCommandPaletteOpen, setActiveModule, modules } = useApp();
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setCommandPaletteOpen(!isCommandPaletteOpen);
      }
      if (e.key === 'Escape' && isCommandPaletteOpen) {
        setCommandPaletteOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isCommandPaletteOpen, setCommandPaletteOpen]);

  if (!isCommandPaletteOpen) return null;

  const filteredModules = modules.filter(m =>
    m.name.toLowerCase().includes(query.toLowerCase()) ||
    m.description.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-start justify-center pt-32 px-4 animate-fade-in">
      <div className="w-full max-w-xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden">
        {/* Search Input */}
        <div className="flex items-center px-4 py-3.5 border-b border-slate-800 gap-3">
          <Search className="w-5 h-5 text-slate-400" />
          <input
            type="text"
            placeholder="Escribe un comando o busca un módulo..."
            value={query}
            onChange={e => setQuery(e.target.value)}
            autoFocus
            className="flex-1 bg-transparent text-white placeholder-slate-500 text-sm focus:outline-none"
          />
          <button
            onClick={() => setCommandPaletteOpen(false)}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results list */}
        <div className="p-2 max-h-96 overflow-y-auto space-y-1 custom-scrollbar">
          <div className="text-[10px] font-semibold text-slate-500 px-3 uppercase tracking-wider mb-1">Módulos del Sistema</div>
          {filteredModules.map(mod => (
            <button
              key={mod.id}
              onClick={() => {
                setActiveModule(mod.id);
                setCommandPaletteOpen(false);
              }}
              className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-slate-800/80 text-left transition-colors group"
            >
              <div>
                <p className="text-sm font-medium text-white group-hover:text-blue-400 transition-colors">{mod.name}</p>
                <p className="text-xs text-slate-400">{mod.description}</p>
              </div>
              <span className="text-xs font-mono text-slate-500 bg-slate-800 px-2 py-1 rounded">Navegar</span>
            </button>
          ))}
          {filteredModules.length === 0 && (
            <div className="py-8 text-center text-slate-500 text-sm">
              No se encontraron resultados para "{query}"
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-4 py-2.5 bg-slate-950/60 border-t border-slate-800 flex justify-between items-center text-[11px] text-slate-500">
          <span>Usa las flechas o haz clic para seleccionar</span>
          <kbd className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 border border-slate-700">ESC para cerrar</kbd>
        </div>
      </div>
    </div>
  );
}
