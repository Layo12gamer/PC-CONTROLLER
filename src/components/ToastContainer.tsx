import React from 'react';
import { useApp } from '../context/AppContext';
import { CheckCircle2, AlertTriangle, Info, XCircle, X } from 'lucide-react';

export function ToastContainer() {
  const { toasts, removeToast } = useApp();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 max-w-sm w-full pointer-events-none">
      {toasts.map(toast => {
        const icons = {
          success: <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />,
          warning: <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0" />,
          info: <Info className="w-5 h-5 text-sky-400 shrink-0" />,
          error: <XCircle className="w-5 h-5 text-rose-400 shrink-0" />
        };

        const bgColors = {
          success: 'bg-emerald-950/80 border-emerald-500/30 text-emerald-100',
          warning: 'bg-amber-950/80 border-amber-500/30 text-amber-100',
          info: 'bg-slate-900/90 border-sky-500/30 text-sky-100',
          error: 'bg-rose-950/80 border-rose-500/30 text-rose-100'
        };

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-start gap-3 p-4 rounded-xl border backdrop-blur-xl shadow-2xl transition-all duration-300 animate-slide-up ${bgColors[toast.type]}`}
          >
            {icons[toast.type]}
            <div className="flex-1">
              <h5 className="font-semibold text-sm">{toast.title}</h5>
              <p className="text-xs text-slate-300 mt-0.5">{toast.message}</p>
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              className="text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
