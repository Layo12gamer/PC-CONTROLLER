import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  LayoutDashboard, Activity, Cpu, Gamepad2, FolderOpen, Music,
  LayoutGrid, Palette, Zap, Sliders, Wrench, Settings, Command,
  ChevronDown, Gauge, Boxes
} from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
  LayoutDashboard: <LayoutDashboard className="w-[18px] h-[18px]" />,
  Activity: <Activity className="w-[18px] h-[18px]" />,
  Cpu: <Cpu className="w-[18px] h-[18px]" />,
  Gamepad2: <Gamepad2 className="w-[18px] h-[18px]" />,
  FolderOpen: <FolderOpen className="w-[18px] h-[18px]" />,
  Music: <Music className="w-[18px] h-[18px]" />,
  LayoutGrid: <LayoutGrid className="w-[18px] h-[18px]" />,
  Palette: <Palette className="w-[18px] h-[18px]" />,
  Zap: <Zap className="w-[18px] h-[18px]" />,
  Sliders: <Sliders className="w-[18px] h-[18px]" />,
  Wrench: <Wrench className="w-[18px] h-[18px]" />,
  Settings: <Settings className="w-[18px] h-[18px]" />
};

const labels: Record<string, string> = {
  dashboard: 'Inicio', performance: 'Rendimiento', 'process-manager': 'Procesos',
  gaming: 'Gaming', 'file-explorer': 'Explorador', 'music-center': 'Música',
  widgets: 'Widgets', personalization: 'Personalización', 'quick-tools': 'Herramientas',
  automation: 'Automatización', workshop: 'Extensiones', settings: 'Configuración'
};

export function Sidebar() {
  const { activeModule, setActiveModule, modules, setCommandPaletteOpen } = useApp();
  const [showMore, setShowMore] = useState(false);
  const primaryIds = ['dashboard', 'performance', 'process-manager', 'settings'];
  const primaryModules = primaryIds.map(id => modules.find(module => module.id === id)).filter(Boolean);
  const moreModules = modules.filter(module => !primaryIds.includes(module.id) && module.enabled);
  const renderItem = (module: typeof modules[number]) => {
    const active = activeModule === module.id;
    return (
      <button key={module.id} onClick={() => setActiveModule(module.id)}
        className={`sidebar-link w-full flex items-center gap-3 px-3.5 py-3 rounded-xl text-left text-xs font-medium transition-all ${active ? 'sidebar-link-active text-white' : 'text-slate-400 hover:text-slate-100 hover:bg-white/[0.045]'}`}>
        <span className={active ? 'text-violet-200' : 'text-slate-500'}>{iconMap[module.icon] || <Boxes className="w-[18px] h-[18px]" />}</span>
        <span className="flex-1">{labels[module.id] || module.name}</span>
        {active && <span className="w-1.5 h-1.5 rounded-full bg-cyan-300 shadow-[0_0_10px_rgba(34,211,238,.8)]" />}
      </button>
    );
  };

  return (
    <aside className="app-sidebar w-[224px] shrink-0 flex flex-col z-30">
      <div className="h-[76px] px-5 flex items-center gap-3 border-b border-white/[0.07]">
        <img src="/assets/pc-control-mark.svg" alt="" className="w-10 h-10 object-contain" />
        <div className="min-w-0">
          <h1 className="text-[13px] font-semibold text-white tracking-tight">PC Control Center</h1>
          <p className="text-[10px] text-slate-500 mt-0.5">Panel de Windows</p>
        </div>
      </div>

      <div className="px-3 pt-4">
        <button onClick={() => setCommandPaletteOpen(true)} className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-white/[0.035] border border-white/[0.07] text-slate-400 hover:text-white hover:bg-white/[0.06] text-[11px]">
          <Command className="w-4 h-4" /><span className="flex-1 text-left">Buscar</span><kbd className="text-[9px] border border-white/10 rounded px-1.5 py-0.5">Ctrl K</kbd>
        </button>
      </div>

      <nav className="flex-1 min-h-0 overflow-y-auto custom-scrollbar px-3 pt-5 space-y-1">
        <p className="px-3 pb-2 text-[9px] font-semibold uppercase tracking-[.18em] text-slate-600">Principal</p>
        {primaryModules.map(module => module && renderItem(module))}
        <div className="pt-4">
          <button onClick={() => setShowMore(value => !value)} aria-expanded={showMore} className="w-full flex items-center justify-between px-3 py-2 text-[10px] font-semibold uppercase tracking-[.16em] text-slate-500 hover:text-slate-300">
            <span>Más herramientas</span><ChevronDown className={`w-3.5 h-3.5 transition-transform ${showMore ? 'rotate-180' : ''}`} />
          </button>
          {showMore && <div className="space-y-1 pt-1">{moreModules.map(renderItem)}</div>}
        </div>
      </nav>

      <div className="p-4 border-t border-white/[0.07]">
        <div className="flex items-center gap-2.5 rounded-xl bg-white/[0.025] border border-white/[0.05] p-3">
          <span className="w-2 h-2 rounded-full bg-amber-300" />
          <div><p className="text-[10px] text-slate-300">Vista previa</p><p className="text-[9px] text-slate-600">Telemetría pendiente</p></div>
        </div>
      </div>
    </aside>
  );
}
