import React from 'react';
import { useApp } from '../context/AppContext';
import { Command, Search, Bell } from 'lucide-react';

const moduleTitles: Record<string, string> = {
  dashboard: 'Inicio', performance: 'Rendimiento', 'process-manager': 'Procesos',
  gaming: 'Gaming', 'file-explorer': 'Explorador', 'music-center': 'Música',
  widgets: 'Widgets', personalization: 'Personalización', 'quick-tools': 'Herramientas',
  automation: 'Automatización', workshop: 'Extensiones', settings: 'Configuración'
};

export function Header() {
  const { activeModule, setCommandPaletteOpen, addToast } = useApp();
  return (
    <header className="app-topbar h-[66px] shrink-0 flex items-center justify-between px-6 border-b border-white/[0.06]">
      <div>
        <p className="text-[9px] uppercase tracking-[.2em] text-slate-600">PC CONTROL CENTER</p>
        <h2 className="text-sm font-semibold text-slate-100 mt-1">{moduleTitles[activeModule] || 'Panel'}</h2>
      </div>
      <div className="flex items-center gap-2">
        <span className="hidden sm:inline-flex items-center gap-2 rounded-full px-3 py-2 bg-amber-300/[0.06] border border-amber-300/10 text-[10px] text-amber-200/80">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-300" /> Modo demostración
        </span>
        <button onClick={() => setCommandPaletteOpen(true)} aria-label="Buscar comandos" className="p-2.5 rounded-xl border border-white/[0.07] bg-white/[0.03] text-slate-400 hover:text-white hover:bg-white/[0.07]"><Search className="w-4 h-4" /></button>
        <button onClick={() => addToast('Notificaciones', 'No hay notificaciones nuevas.', 'info')} aria-label="Notificaciones" className="p-2.5 rounded-xl border border-white/[0.07] bg-white/[0.03] text-slate-400 hover:text-white hover:bg-white/[0.07]"><Bell className="w-4 h-4" /></button>
      </div>
    </header>
  );
}
