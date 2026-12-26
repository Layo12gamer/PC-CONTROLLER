import React from 'react';
import { useApp } from '../context/AppContext';
import {
  Activity, Cpu, MemoryStick, HardDrive, Thermometer, Wifi,
  CheckCircle2, Zap, ArrowDown, ArrowUp, ChevronRight, Gauge,
  Gamepad2, FolderOpen, Settings2
} from 'lucide-react';

function MetricCard({ label, value, detail, icon: Icon, tone, trend }: {
  label: string; value: string; detail: string; icon: React.ElementType;
  tone: 'blue' | 'purple' | 'green' | 'orange'; trend: string;
}) {
  const tones = {
    blue: 'text-sky-300 bg-sky-400/10 border-sky-300/15',
    purple: 'text-violet-300 bg-violet-400/10 border-violet-300/15',
    green: 'text-emerald-300 bg-emerald-400/10 border-emerald-300/15',
    orange: 'text-orange-300 bg-orange-400/10 border-orange-300/15'
  };
  const lineTones = { blue: 'text-sky-300', purple: 'text-violet-300', green: 'text-emerald-300', orange: 'text-orange-300' };
  return (
    <section className="metric-card glass-panel rounded-2xl p-4 min-w-0">
      <div className="flex items-center justify-between gap-3">
        <div className={`metric-icon rounded-xl border p-2.5 ${tones[tone]}`}><Icon className="w-5 h-5" /></div>
        <span className="text-[10px] text-slate-500 uppercase tracking-wider">Muestra</span>
      </div>
      <div className="mt-3 flex items-end justify-between gap-2">
        <div className="min-w-0">
          <p className="text-xs text-slate-400">{label}</p>
          <p className="text-2xl font-semibold tracking-tight text-white tabular-nums">{value}</p>
          <p className="text-[11px] text-slate-500 mt-0.5 truncate">{detail}</p>
        </div>
        <Activity className={`w-5 h-5 shrink-0 mb-1 ${lineTones[tone]}`} />
      </div>
      <div className="mt-3 h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
        <div className={`h-full rounded-full ${tone === 'blue' ? 'bg-sky-400' : tone === 'purple' ? 'bg-violet-400' : tone === 'green' ? 'bg-emerald-400' : 'bg-orange-400'}`} style={{ width: trend }} />
      </div>
    </section>
  );
}

export function DashboardModule() {
  const { stats, setActiveModule, addToast } = useApp();
  const diskUsed = stats.storage.total > 0 ? Math.round((stats.storage.used / stats.storage.total) * 100) : 0;
  const ramUsed = Math.round(stats.ram.percentage);
  const cpuUsed = Math.round(stats.cpu.usage);
  const totalRam = stats.ram.total.toFixed(0);
  const usedRam = stats.ram.used.toFixed(1);
  const download = stats.network.download.toFixed(1);
  const upload = stats.network.upload.toFixed(1);
  const gaugeStyle = { background: `conic-gradient(from 220deg, #20c8ff 0deg, #7654ff ${Math.max(0, Math.min(100, cpuUsed)) * 2.7}deg, rgba(255,255,255,.07) 270deg, transparent 271deg)` };

  return (
    <div className="dashboard-view animate-fade-in space-y-4 pb-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-[11px] text-violet-300 font-semibold tracking-[.18em] uppercase">Centro de control</p>
          <h2 className="text-2xl font-semibold text-white tracking-tight mt-1">Resumen del sistema</h2>
          <p className="text-xs text-slate-400 mt-1">Una vista rápida del estado y los recursos de tu PC.</p>
        </div>
        <div className="inline-flex items-center gap-2 rounded-full border border-amber-300/15 bg-amber-300/[0.06] px-3 py-2 text-[11px] text-amber-200/90">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-300" />
          Datos de demostración
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-[.9fr_1.5fr] gap-4">
        <section className="glass-panel rounded-2xl p-5 flex items-center gap-5 min-h-[190px]">
          <div className="relative w-36 h-36 shrink-0 rounded-full p-[9px]" style={gaugeStyle}>
            <div className="w-full h-full rounded-full bg-[#0c1020] border border-white/[0.06] flex flex-col items-center justify-center shadow-inner">
              <Gauge className="w-5 h-5 text-violet-300 mb-1" />
              <span className="text-3xl font-semibold text-white tabular-nums">{cpuUsed}%</span>
              <span className="text-[10px] text-slate-400">CPU</span>
            </div>
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-emerald-300 text-xs font-medium">
              <CheckCircle2 className="w-4 h-4" /> Vista previa
            </div>
            <h3 className="text-lg font-semibold text-white mt-2">Estado general</h3>
            <p className="text-xs text-slate-400 leading-relaxed mt-1">Los indicadores son valores de muestra. La lectura real del hardware se conectará al agente nativo.</p>
            <button onClick={() => setActiveModule('performance')} className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-violet-300 hover:text-violet-200">
              Ver rendimiento <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </section>

        <div className="grid grid-cols-2 gap-3">
          <MetricCard label="Procesador" value={`${cpuUsed}%`} detail={`${stats.cpu.temp}°C · ${stats.cpu.frequency}`} icon={Cpu} tone="blue" trend={`${cpuUsed}%`} />
          <MetricCard label="Memoria RAM" value={`${ramUsed}%`} detail={`${usedRam} / ${totalRam} GB`} icon={MemoryStick} tone="purple" trend={`${ramUsed}%`} />
          <MetricCard label="Almacenamiento" value={`${diskUsed}%`} detail={`${stats.storage.used} / ${stats.storage.total} GB usados`} icon={HardDrive} tone="green" trend={`${diskUsed}%`} />
          <MetricCard label="Temperatura CPU" value={`${stats.cpu.temp}°C`} detail="Lectura de muestra" icon={Thermometer} tone="orange" trend={`${Math.min(100, stats.cpu.temp)}%`} />
        </div>
      </div>

      <section className="glass-panel rounded-2xl p-4">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <div>
            <h3 className="text-sm font-semibold text-white">Actividad de red</h3>
            <p className="text-[11px] text-slate-500">Tráfico de red · datos de muestra</p>
          </div>
          <Wifi className="w-5 h-5 text-sky-300" />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <div className="rounded-xl bg-white/[0.035] border border-white/[0.06] p-3">
            <div className="flex items-center gap-2 text-slate-400 text-[11px]"><ArrowDown className="w-3.5 h-3.5 text-sky-300" /> Descarga</div>
            <p className="text-lg text-white font-semibold mt-1 tabular-nums">{download} <span className="text-xs text-slate-500 font-normal">Mbps</span></p>
          </div>
          <div className="rounded-xl bg-white/[0.035] border border-white/[0.06] p-3">
            <div className="flex items-center gap-2 text-slate-400 text-[11px]"><ArrowUp className="w-3.5 h-3.5 text-violet-300" /> Subida</div>
            <p className="text-lg text-white font-semibold mt-1 tabular-nums">{upload} <span className="text-xs text-slate-500 font-normal">Mbps</span></p>
          </div>
          <div className="rounded-xl bg-white/[0.035] border border-white/[0.06] p-3">
            <p className="text-[11px] text-slate-400">Latencia</p>
            <p className="text-lg text-white font-semibold mt-1 tabular-nums">{stats.network.ping} <span className="text-xs text-slate-500 font-normal">ms</span></p>
          </div>
          <div className="rounded-xl bg-white/[0.035] border border-white/[0.06] p-3">
            <p className="text-[11px] text-slate-400">Unidades detectadas</p>
            <p className="text-lg text-white font-semibold mt-1 tabular-nums">{stats.storage.drives.length}</p>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <button onClick={() => setActiveModule('gaming')} className="quick-link glass-panel rounded-xl p-3.5 flex items-center gap-3 text-left hover:border-violet-300/30">
          <span className="rounded-lg p-2 bg-violet-400/10 text-violet-300"><Gamepad2 className="w-4 h-4" /></span>
          <span className="min-w-0 flex-1"><strong className="block text-xs text-white">Perfiles gaming</strong><small className="text-[10px] text-slate-500">Configura tus perfiles</small></span>
          <ChevronRight className="w-4 h-4 text-slate-500" />
        </button>
        <button onClick={() => setActiveModule('process-manager')} className="quick-link glass-panel rounded-xl p-3.5 flex items-center gap-3 text-left hover:border-sky-300/30">
          <span className="rounded-lg p-2 bg-sky-400/10 text-sky-300"><Activity className="w-4 h-4" /></span>
          <span className="min-w-0 flex-1"><strong className="block text-xs text-white">Procesos</strong><small className="text-[10px] text-slate-500">Explora el administrador</small></span>
          <ChevronRight className="w-4 h-4 text-slate-500" />
        </button>
        <button onClick={() => setActiveModule('settings')} className="quick-link glass-panel rounded-xl p-3.5 flex items-center gap-3 text-left hover:border-emerald-300/30">
          <span className="rounded-lg p-2 bg-emerald-400/10 text-emerald-300"><Settings2 className="w-4 h-4" /></span>
          <span className="min-w-0 flex-1"><strong className="block text-xs text-white">Configuración</strong><small className="text-[10px] text-slate-500">Personaliza la aplicación</small></span>
          <ChevronRight className="w-4 h-4 text-slate-500" />
        </button>
      </div>
      <p className="text-[10px] text-slate-600 text-center">La optimización automática todavía no está conectada a acciones reales de Windows.</p>
    </div>
  );
}
