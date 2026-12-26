import React from 'react';
import { useApp } from '../context/AppContext';
import {
  Activity, Cpu, MemoryStick, HardDrive, Thermometer, Wifi,
  ArrowDown, ArrowUp, ChevronRight, Gauge, Gamepad2, FolderOpen,
  Settings2, Monitor, Zap, ShieldCheck, Radio, CircuitBoard
} from 'lucide-react';

type Tone = 'cyan' | 'violet' | 'green' | 'orange' | 'blue';

function MetricCard({ label, value, detail, icon: Icon, tone, progress }: {
  label: string; value: string; detail: string; icon: React.ElementType;
  tone: Tone; progress: number;
}) {
  const tones: Record<Tone, { icon: string; bar: string; glow: string }> = {
    cyan: { icon: 'text-cyan-300 bg-cyan-300/10 border-cyan-300/15', bar: 'from-cyan-400 to-sky-400', glow: 'bg-cyan-400/10' },
    violet: { icon: 'text-violet-300 bg-violet-300/10 border-violet-300/15', bar: 'from-violet-500 to-fuchsia-400', glow: 'bg-violet-400/10' },
    green: { icon: 'text-emerald-300 bg-emerald-300/10 border-emerald-300/15', bar: 'from-emerald-400 to-teal-300', glow: 'bg-emerald-400/10' },
    orange: { icon: 'text-orange-300 bg-orange-300/10 border-orange-300/15', bar: 'from-orange-400 to-amber-300', glow: 'bg-orange-400/10' },
    blue: { icon: 'text-blue-300 bg-blue-300/10 border-blue-300/15', bar: 'from-blue-500 to-cyan-300', glow: 'bg-blue-400/10' }
  };
  const style = tones[tone];
  return (
    <section className="metric-card glass-panel rounded-2xl p-4 min-w-0">
      <div className="flex items-center justify-between gap-3">
        <div className={`metric-icon rounded-xl border p-2.5 ${style.icon}`}><Icon className="w-[18px] h-[18px]" /></div>
        <span className="text-[9px] uppercase tracking-[.16em] text-slate-500">Vista previa</span>
      </div>
      <div className="mt-3 min-w-0">
        <p className="text-[11px] font-medium text-slate-400">{label}</p>
        <div className="mt-0.5 flex items-baseline gap-1.5">
          <p className="text-[25px] leading-8 font-semibold tracking-tight text-white tabular-nums">{value}</p>
        </div>
        <p className="text-[10px] text-slate-500 mt-0.5 truncate">{detail}</p>
      </div>
      <div className="mt-3 h-1 rounded-full bg-white/[0.055] overflow-hidden">
        <div className={`h-full rounded-full bg-gradient-to-r ${style.bar}`} style={{ width: `${Math.max(0, Math.min(100, progress))}%` }} />
      </div>
    </section>
  );
}

function QuickLink({ title, description, icon: Icon, tone, onClick }: {
  title: string; description: string; icon: React.ElementType; tone: string; onClick: () => void;
}) {
  return (
    <button onClick={onClick} className="quick-link glass-panel glass-panel-hover rounded-2xl p-3.5 flex items-center gap-3 text-left min-w-0">
      <span className={`w-9 h-9 shrink-0 rounded-xl border flex items-center justify-center ${tone}`}><Icon className="w-[17px] h-[17px]" /></span>
      <span className="min-w-0 flex-1">
        <strong className="block text-[11px] text-slate-100 font-semibold">{title}</strong>
        <small className="block text-[10px] text-slate-500 mt-0.5 truncate">{description}</small>
      </span>
      <ChevronRight className="w-4 h-4 text-slate-600 shrink-0" />
    </button>
  );
}

export function DashboardModule() {
  const { stats, setActiveModule } = useApp();
  const cpu = Math.round(stats.cpu.usage);
  const ram = Math.round(stats.ram.percentage);
  const disk = stats.storage.total > 0 ? Math.round((stats.storage.used / stats.storage.total) * 100) : 0;
  const gpu = Math.round(stats.gpu.usage);
  const usedRam = stats.ram.used.toFixed(1);
  const totalRam = stats.ram.total.toFixed(0);
  const download = stats.network.download.toFixed(1);
  const upload = stats.network.upload.toFixed(1);
  const gaugeDegrees = Math.max(0, Math.min(100, cpu)) * 3.6;

  return (
    <div className="dashboard-view animate-fade-in space-y-4 pb-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 text-[10px] uppercase tracking-[.2em] text-violet-300 font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-violet-400 shadow-[0_0_10px_rgba(167,139,250,.8)]" />
            Centro de control
          </div>
          <h2 className="text-[25px] leading-8 font-semibold tracking-tight text-white mt-1">Tu PC, de un vistazo.</h2>
          <p className="text-[11px] text-slate-400 mt-1">Un resumen rápido de los recursos y accesos principales.</p>
        </div>
        <div className="inline-flex items-center gap-2 rounded-full border border-amber-300/15 bg-amber-300/[0.06] px-3 py-2 text-[10px] text-amber-200/90">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-300" />
          Datos de demostración
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-[minmax(245px,.78fr)_minmax(0,1.7fr)] gap-3">
        <section className="overview-card glass-panel rounded-2xl p-4 flex flex-col justify-between min-h-[222px]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[10px] uppercase tracking-[.16em] text-slate-500">Estado del equipo</p>
              <p className="text-sm font-semibold text-white mt-1">Resumen de recursos</p>
            </div>
            <span className="w-8 h-8 rounded-xl bg-violet-400/10 border border-violet-300/15 flex items-center justify-center text-violet-300"><Monitor className="w-4 h-4" /></span>
          </div>
          <div className="flex items-center gap-4 py-3">
            <div className="relative w-[118px] h-[118px] shrink-0 rounded-full p-[7px]" style={{ background: `conic-gradient(from 220deg, #19d4ff 0deg, #7755ff ${gaugeDegrees * .75}deg, rgba(255,255,255,.07) ${gaugeDegrees * .75}deg 270deg, transparent 271deg)` }}>
              <div className="w-full h-full rounded-full bg-[#0b0d1b] border border-white/[0.07] flex flex-col items-center justify-center">
                <Gauge className="w-4 h-4 text-violet-300 mb-1" />
                <span className="text-[27px] leading-7 font-semibold text-white tabular-nums">{cpu}%</span>
                <span className="text-[9px] text-slate-500 mt-1">USO CPU</span>
              </div>
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 text-emerald-300 text-[10px] font-medium"><ShieldCheck className="w-3.5 h-3.5" /> Panel de muestra</div>
              <p className="text-[12px] text-slate-300 mt-2 leading-relaxed">Consulta tus indicadores y entra directamente a cada herramienta.</p>
            </div>
          </div>
          <button onClick={() => setActiveModule('performance')} className="w-full inline-flex items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-[11px] font-semibold text-white bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 shadow-[0_8px_24px_rgba(92,55,220,.22)]">
            Ver rendimiento <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </section>

        <div className="grid grid-cols-2 gap-3">
          <MetricCard label="Procesador" value={`${cpu}%`} detail={`${stats.cpu.cores} núcleos · ${stats.cpu.frequency}`} icon={Cpu} tone="cyan" progress={cpu} />
          <MetricCard label="Memoria RAM" value={`${ram}%`} detail={`${usedRam} de ${totalRam} GB`} icon={MemoryStick} tone="violet" progress={ram} />
          <MetricCard label="Tarjeta gráfica" value={`${gpu}%`} detail={stats.gpu.name} icon={CircuitBoard} tone="blue" progress={gpu} />
          <MetricCard label="Almacenamiento" value={`${disk}%`} detail={`${stats.storage.drives.length} unidades detectadas`} icon={HardDrive} tone="green" progress={disk} />
        </div>
      </div>

      <section className="glass-panel rounded-2xl p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div>
            <h3 className="text-[12px] font-semibold text-white">Actividad y sensores</h3>
            <p className="text-[10px] text-slate-500 mt-0.5">Indicadores de ejemplo; no son lecturas en vivo del hardware.</p>
          </div>
          <Radio className="w-4 h-4 text-cyan-300" />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
          <div className="rounded-xl bg-white/[0.025] border border-white/[0.055] p-3">
            <div className="flex items-center gap-2 text-[10px] text-slate-400"><Thermometer className="w-3.5 h-3.5 text-orange-300" /> Temperatura CPU</div>
            <p className="text-[17px] font-semibold text-white mt-1 tabular-nums">{stats.cpu.temp}<span className="text-[10px] text-slate-500 ml-1">°C</span></p>
          </div>
          <div className="rounded-xl bg-white/[0.025] border border-white/[0.055] p-3">
            <div className="flex items-center gap-2 text-[10px] text-slate-400"><ArrowDown className="w-3.5 h-3.5 text-cyan-300" /> Descarga</div>
            <p className="text-[17px] font-semibold text-white mt-1 tabular-nums">{download}<span className="text-[10px] text-slate-500 ml-1">Mbps</span></p>
          </div>
          <div className="rounded-xl bg-white/[0.025] border border-white/[0.055] p-3">
            <div className="flex items-center gap-2 text-[10px] text-slate-400"><ArrowUp className="w-3.5 h-3.5 text-violet-300" /> Subida</div>
            <p className="text-[17px] font-semibold text-white mt-1 tabular-nums">{upload}<span className="text-[10px] text-slate-500 ml-1">Mbps</span></p>
          </div>
          <div className="rounded-xl bg-white/[0.025] border border-white/[0.055] p-3">
            <div className="flex items-center gap-2 text-[10px] text-slate-400"><Wifi className="w-3.5 h-3.5 text-emerald-300" /> Latencia</div>
            <p className="text-[17px] font-semibold text-white mt-1 tabular-nums">{stats.network.ping}<span className="text-[10px] text-slate-500 ml-1">ms</span></p>
          </div>
        </div>
      </section>

      <div className="flex items-center justify-between gap-2 pt-1">
        <div>
          <h3 className="text-[12px] font-semibold text-white">Accesos rápidos</h3>
          <p className="text-[10px] text-slate-500 mt-0.5">Continúa directamente donde lo necesitas.</p>
        </div>
        <Zap className="w-4 h-4 text-violet-300" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <QuickLink title="Perfiles gaming" description="Gestiona tus perfiles de juego" icon={Gamepad2} tone="text-violet-300 bg-violet-300/10 border-violet-300/15" onClick={() => setActiveModule('gaming')} />
        <QuickLink title="Explorador" description="Accede a tus archivos y carpetas" icon={FolderOpen} tone="text-cyan-300 bg-cyan-300/10 border-cyan-300/15" onClick={() => setActiveModule('file-explorer')} />
        <QuickLink title="Configuración" description="Ajusta el comportamiento de la app" icon={Settings2} tone="text-emerald-300 bg-emerald-300/10 border-emerald-300/15" onClick={() => setActiveModule('settings')} />
      </div>
      <p className="text-[9px] text-slate-600 text-center">La telemetría nativa y las acciones de optimización se conectarán en una actualización posterior.</p>
    </div>
  );
}
