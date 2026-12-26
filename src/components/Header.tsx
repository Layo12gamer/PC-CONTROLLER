import React from 'react';
import { useApp } from '../context/AppContext';
import { Search, Bell, Command } from 'lucide-react';

const moduleTitles: Record<string, string> = {
  dashboard: 'Inicio', performance: 'Rendimiento', 'process-manager': 'Procesos',
  gaming: 'Gaming', 'file-explorer': 'Explorador', 'music-center': 'Música',
  widgets: 'Widgets', personalization: 'Personalización', 'quick-tools': 'Herramientas',
  automation: 'Automatización', workshop: 'Extensiones', settings: 'Configuración'
};

export function Header() {
  const { activeModule, setCommandPaletteOpen, addToast } = useApp();
  return (
    <header className="app-topbar h-[62px] shrink-0 flex items-center justify-between px-5 border-b border-white/[0.055]">
      <div className="flex items-center gap-3 min-w-0">
        <div className="w-1 h-7 rounded-full bg-gradient-to-b from-violet-400 to-cyan-300" />
        <div className="min-w-0">
          <p className="text-[9px] uppercase tracking-[.2em] text-slate-600">PC CONTROL CENTER</p>
          <h2 className="text-[13px] font-semibold text-slate-100 mt-0.5 truncate">{moduleTitles[activeModule] || 'Panel'}</h2>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 bg-amber-300/[0.055] border border-amber-300/10 text-[9px] text-amber-200/80">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-300" /> Vista previa
        </span>
        <button type="button" onClick={() => setCommandPaletteOpen(true)} aria-label="Buscar comandos" title="Buscar (Ctrl+K)" className="p-2 rounded-xl border border-white/[0.065] bg-white/[0.025] text-slate-400 hover:text-white hover:bg-white/[0.07]"><Search className="w-4 h-4" /></button>
        <button type="button" onClick={() => addToast('Notificaciones', 'No hay notificaciones nuevas.', 'info')} aria-label="Notificaciones" title="Notificaciones" className="p-2 rounded-xl border border-white/[0.065] bg-white/[0.025] text-slate-400 hover:text-white hover:bg-white/[0.07]"><Bell className="w-4 h-4" /></button>
      </div>
    </header>
  );
}
