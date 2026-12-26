import React from 'react';
import { useApp } from '../context/AppContext';
import { Wrench, Download, Trash2, CheckCircle2, Star } from 'lucide-react';

export function WorkshopModule() {
  const { extensions, installExtension, uninstallExtension } = useApp();

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Header */}
      <div className="glass-panel p-6 rounded-2xl">
        <h2 className="text-xl font-bold text-white mb-1">Workshop & SDK Extensions</h2>
        <p className="text-xs text-slate-400">Download community-crafted themes, widgets, and tools with sandboxed permissions</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {extensions.map(ext => (
          <div key={ext.id} className="glass-panel rounded-2xl p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
                    <Wrench className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-white">{ext.name}</h4>
                    <p className="text-[10px] text-slate-400">By {ext.author} • v{ext.version}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-xs text-amber-400 bg-amber-950/60 px-2 py-0.5 rounded border border-amber-800/50">
                  <Star className="w-3.5 h-3.5 fill-current" />
                  <span>{ext.rating}</span>
                </div>
              </div>

              <p className="text-xs text-slate-300 mb-6">{ext.description}</p>
            </div>

            <div>
              {ext.installed ? (
                <button
                  onClick={() => uninstallExtension(ext.id)}
                  className="w-full py-2.5 rounded-xl bg-rose-950/60 hover:bg-rose-900 border border-rose-500/30 text-rose-300 font-medium text-xs transition-colors flex items-center justify-center gap-2"
                >
                  <Trash2 className="w-4 h-4" />
                  <span>Uninstall</span>
                </button>
              ) : (
                <button
                  onClick={() => installExtension(ext.id)}
                  className="w-full py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-medium text-xs transition-colors flex items-center justify-center gap-2 shadow-lg shadow-purple-500/20"
                >
                  <Download className="w-4 h-4" />
                  <span>Install Extension</span>
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
