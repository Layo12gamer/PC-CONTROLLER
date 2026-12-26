import React from 'react';
import { useApp } from '../context/AppContext';
import {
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
  ShieldCheck,
  Command,
  User
} from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
  LayoutDashboard: <LayoutDashboard className="w-4 h-4" />,
  Activity: <Activity className="w-4 h-4" />,
  Cpu: <Cpu className="w-4 h-4" />,
  Gamepad2: <Gamepad2 className="w-4 h-4" />,
  FolderOpen: <FolderOpen className="w-4 h-4" />,
  Music: <Music className="w-4 h-4" />,
  LayoutGrid: <LayoutGrid className="w-4 h-4" />,
  Palette: <Palette className="w-4 h-4" />,
  Zap: <Zap className="w-4 h-4" />,
  Sliders: <Sliders className="w-4 h-4" />,
  Wrench: <Wrench className="w-4 h-4" />,
  Settings: <Settings className="w-4 h-4" />
};

export function Sidebar() {
  const { activeModule, setActiveModule, modules, theme, setCommandPaletteOpen } = useApp();

  const enabledModules = modules.filter(m => m.enabled);

  return (
    <aside className="w-72 glass-sidebar flex flex-col shrink-0 select-none z-30">
      {/* App Branding */}
      <div className="p-6 border-b border-white/5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20 border border-white/10"
            style={{ backgroundColor: theme.accentColor }}
          >
            <ShieldCheck className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="font-bold text-sm tracking-widest uppercase text-white font-mono">IQON <span className="text-[10px] text-blue-400 font-sans normal-case tracking-normal px-1.5 py-0.5 rounded bg-blue-500/10 border border-blue-500/20">PRO</span></h1>
            <p className="text-[10px] text-slate-400 font-medium">PC Control Center v2.5</p>
          </div>
        </div>
      </div>

      {/* Quick Search trigger */}
      <div className="px-4 py-3">
        <button
          onClick={() => setCommandPaletteOpen(true)}
          className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-slate-900/60 border border-white/5 text-slate-400 hover:text-white hover:border-white/15 transition-all text-xs group shadow-inner"
        >
          <span className="flex items-center gap-2.5">
            <Command className="w-3.5 h-3.5 text-slate-500 group-hover:text-blue-400 transition-colors" />
            <span className="font-medium">Buscar comando...</span>
          </span>
          <kbd className="px-1.5 py-0.5 rounded bg-white/5 text-[10px] text-slate-400 border border-white/10 font-mono">Ctrl K</kbd>
        </button>
      </div>

      {/* Navigation Modules */}
      <div className="flex-1 overflow-y-auto px-3 py-2 space-y-1 custom-scrollbar">
        <div className="text-[10px] font-semibold text-slate-500 px-3 uppercase tracking-wider mb-2 mt-1">Módulos del Sistema</div>
        {enabledModules.map(mod => {
          const isActive = activeModule === mod.id;
          return (
            <button
              key={mod.id}
              onClick={() => setActiveModule(mod.id)}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-medium text-xs transition-all group relative ${
                isActive
                  ? 'text-white shadow-lg'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
              }`}
              style={isActive ? { backgroundColor: `${theme.accentColor}25`, borderColor: `${theme.accentColor}50`, borderWidth: '1px' } : {}}
            >
              <span className={isActive ? 'text-white' : 'text-slate-400 group-hover:text-slate-200'} style={isActive ? { color: theme.accentColor } : {}}>
                {iconMap[mod.icon] || <LayoutDashboard className="w-4 h-4" />}
              </span>
              <span className="truncate flex-1 text-left font-medium">{mod.name}</span>
              {isActive && (
                <div className="w-1.5 h-1.5 rounded-full shadow-md shadow-current" style={{ backgroundColor: theme.accentColor }} />
              )}
            </button>
          );
        })}
      </div>

      {/* User Profile Footer */}
      <div className="p-4 border-t border-white/5 bg-slate-950/40">
        <div className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-900/60 border border-white/5">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-xs shadow">
            ED
          </div>
          <div className="flex-1 min-w-0">
            <h5 className="font-semibold text-xs text-white truncate">Eduardo Lahione</h5>
            <p className="text-[10px] text-emerald-400 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>Conectado a Windows</span>
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}
