import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  LayoutDashboard, Activity, Cpu, Gamepad2, FolderOpen, Music,
  LayoutGrid, Palette, Zap, Sliders, Wrench, Settings,
  ChevronDown, Boxes, Search, Sparkles
} from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
  LayoutDashboard: <LayoutDashboard className="w-[17px] h-[17px]" />,
  Activity: <Activity className="w-[17px] h-[17px]" />,
  Cpu: <Cpu className="w-[17px] h-[17px]" />,
  Gamepad2: <Gamepad2 className="w-[17px] h-[17px]" />,
  FolderOpen: <FolderOpen className="w-[17px] h-[17px]" />,
  Music: <Music className="w-[17px] h-[17px]" />,
  LayoutGrid: <LayoutGrid className="w-[17px] h-[17px]" />,
  Palette: <Palette className="w-[17px] h-[17px]" />,
  Zap: <Zap className="w-[17px] h-[17px]" />,
  Sliders: <Sliders className="w-[17px] h-[17px]" />,
  Wrench: <Wrench className="w-[17px] h-[17px]" />,
  Settings: <Settings className="w-[17px] h-[17px]" />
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
  const primaryModules = primaryIds.map(id => modules.find(module => module.id === id && module.enabled)).filter(Boolean);
  const moreModules = modules.filter(module => !primaryIds.includes(module.id) && module.enabled);

  const renderItem = (module: typeof modules[number]) => {
    const active = activeModule === module.id;
    return (
      <button key={module.id} type="button" onClick={() => setActiveModule(module.id)}
        aria-current={active ? 'page' : undefined}
        className={`sidebar-link w-full flex items-center gap-3 px-3 py-[10px] rounded-xl text-left text-[11px] font-medium transition-all ${active ? 'sidebar-link-active text-white' : 'text-slate-400 hover:text-slate-100 hover:bg-white/[0.045]'}`}>
        <span className={active ? 'text-cyan-200' : 'text-slate-500'}>{iconMap[module.icon] || <Boxes className="w-[17px] h-[17px]" />}</span>
        <span className="nav-label flex-1">{labels[module.id] || module.name}</span>
        {active && <span className="w-1.5 h-1.5 rounded-full bg-cyan-300 shadow-[0_0_10px_rgba(34,211,238,.8)]" />}
      </button>
    );
  };

  return (
    <aside className="app-sidebar w-[216px] shrink-0 flex flex-col z-30">
      <div className="h-[70px] px-4 flex items-center gap-3 border-b border-white/[0.065]">
        <img src="/assets/pc-control-mark.png" alt="Mascota de PC Control Center" className="w-11 h-11 object-contain drop-shadow-[0_0_14px_rgba(112,73,255,.24)]" />
        <div className="min-w-0">
          <h1 className="text-[12px] font-semibold text-white tracking-tight">PC Control Center</h1>
          <p className="text-[9px] text-slate-500 mt-0.5">Tu centro de control</p>
        </div>
      </div>

      <div className="px-3 pt-3">
        <button type="button" onClick={() => setCommandPaletteOpen(true)} className="w-full flex items-center gap-2 px-3 py-2.5 rounded-xl bg-white/[0.025] border border-white/[0.065] text-slate-400 hover:text-white hover:bg-white/[0.055] text-[10px]">
          <Search className="w-3.5 h-3.5" /><span className="flex-1 text-left">Buscar en la app</span><kbd className="text-[9px] border border-white/10 rounded-md px-1.5 py-0.5">Ctrl K</kbd>
        </button>
      </div>

      <nav aria-label="Navegación principal" className="flex-1 min-h-0 overflow-y-auto custom-scrollbar px-3 pt-5 space-y-1">
        <p className="px-3 pb-2 text-[9px] font-semibold uppercase tracking-[.18em] text-slate-600">Principal</p>
        {primaryModules.map(module => module && renderItem(module))}
        <div className="pt-4">
          <button type="button" onClick={() => setShowMore(value => !value)} aria-expanded={showMore} className="w-full flex items-center justify-between px-3 py-2 text-[9px] font-semibold uppercase tracking-[.16em] text-slate-500 hover:text-slate-300">
            <span>Más herramientas</span><ChevronDown className={`w-3.5 h-3.5 transition-transform ${showMore ? 'rotate-180' : ''}`} />
          </button>
          {showMore && <div className="space-y-1 pt-1">{moreModules.map(renderItem)}</div>}
        </div>
      </nav>

      <div className="p-3 border-t border-white/[0.065]">
        <div className="flex items-center gap-2.5 rounded-xl bg-white/[0.025] border border-white/[0.055] p-2.5">
          <span className="w-7 h-7 rounded-lg bg-violet-400/10 border border-violet-300/10 flex items-center justify-center text-violet-300"><Sparkles className="w-3.5 h-3.5" /></span>
          <div className="min-w-0"><p className="text-[10px] text-slate-300">Modo de vista previa</p><p className="text-[9px] text-slate-600">Funciones nativas en desarrollo</p></div>
        </div>
      </div>
    </aside>
  );
}
