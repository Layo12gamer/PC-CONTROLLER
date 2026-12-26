import React, { useEffect, useState } from 'react';
import { Download, RefreshCw, ShieldCheck, CheckCircle2, AlertCircle, MonitorDown } from 'lucide-react';
import type { FrontendUpdate } from '../services/updateService';
import { checkForAppUpdate, installAppUpdate } from '../services/updateService';

type UpdateStatus = 'idle' | 'checking' | 'current' | 'available' | 'installing' | 'web' | 'error';

export function UpdateCenter() {
  const [status, setStatus] = useState<UpdateStatus>('idle');
  const [update, setUpdate] = useState<FrontendUpdate | null>(null);
  const [error, setError] = useState('');
  const [lastChecked, setLastChecked] = useState<string | null>(null);

  const runCheck = async () => {
    setStatus('checking');
    setError('');
    try {
      const result = await checkForAppUpdate();
      setLastChecked(new Date().toLocaleString());
      if (result.kind === 'web') setStatus('web');
      else if (result.kind === 'current') { setUpdate(null); setStatus('current'); }
      else { setUpdate(result.update); setStatus('available'); }
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'No se pudo comprobar si hay actualizaciones.');
      setStatus('error');
    }
  };

  useEffect(() => {
    const onUpdateFound = () => { void runCheck(); };
    window.addEventListener('pc-control-update-found', onUpdateFound);
    void runCheck();
    return () => window.removeEventListener('pc-control-update-found', onUpdateFound);
  }, []);

  const install = async () => {
    if (!update) return;
    setStatus('installing');
    setError('');
    try { await installAppUpdate(update); }
    catch (cause) {
      setError(cause instanceof Error ? cause.message : 'No se pudo aplicar la actualización.');
      setStatus('error');
    }
  };

  return (
    <section className="glass-panel rounded-2xl p-6 space-y-4">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-500/15 border border-blue-300/15 flex items-center justify-center">
            <MonitorDown className="w-5 h-5 text-blue-300" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white">Actualizaciones de la aplicación</h3>
            <p className="text-xs text-slate-400 mt-1">Los archivos se descargan y aplican desde GitHub, sin descargar otro instalador.</p>
          </div>
        </div>
        <span className="text-[10px] uppercase tracking-wider text-emerald-300 border border-emerald-300/15 bg-emerald-300/5 px-2 py-1 rounded-lg flex items-center gap-1.5">
          <ShieldCheck className="w-3 h-3" /> Integridad SHA-256
        </span>
      </div>

      {status === 'available' && update && (
        <div className="rounded-xl border border-blue-300/20 bg-blue-400/10 p-4 space-y-2">
          <div className="flex items-center gap-2 text-sm font-semibold text-white">
            <Download className="w-4 h-4 text-blue-300" /> Nueva versión {update.version}
          </div>
          <p className="text-xs text-slate-300 whitespace-pre-wrap">{update.notes || 'Hay una actualización disponible.'}</p>
          <button onClick={install} className="px-4 py-2 rounded-lg bg-blue-500 hover:bg-blue-400 text-white text-xs font-semibold transition-colors">
            Descargar y actualizar
          </button>
        </div>
      )}
      {status === 'current' && <p className="text-xs text-emerald-300 flex items-center gap-2"><CheckCircle2 className="w-4 h-4" /> La aplicación está actualizada.</p>}
      {status === 'web' && <p className="text-xs text-amber-200">El actualizador solo funciona dentro de la aplicación de Windows.</p>}
      {status === 'installing' && <p className="text-xs text-blue-200">Descargando, verificando y preparando los archivos nuevos…</p>}
      {status === 'error' && <p className="text-xs text-rose-300 flex items-start gap-2"><AlertCircle className="w-4 h-4 shrink-0" /> {error}</p>}

      <div className="flex items-center justify-between gap-3 pt-2 border-t border-white/5">
        <div className="text-[10px] text-slate-500">{lastChecked ? `Última comprobación: ${lastChecked}` : 'Comprobación automática al iniciar la aplicación'}</div>
        <button onClick={runCheck} disabled={status === 'checking' || status === 'installing'} className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-white/10 hover:bg-white/5 text-xs text-slate-200 disabled:opacity-50">
          <RefreshCw className={`w-3.5 h-3.5 ${status === 'checking' ? 'animate-spin' : ''}`} />
          {status === 'checking' ? 'Comprobando…' : 'Buscar actualizaciones'}
        </button>
      </div>
    </section>
  );
}
