import React from 'react';
import { useApp } from '../context/AppContext';
import { Settings, Shield, RefreshCw, CheckCircle2 } from 'lucide-react';
import { UpdateCenter } from '../components/UpdateCenter';

export function SettingsModule() {
  const { settings, updateSettings, modules, toggleModule } = useApp();

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Header */}
      <div className="glass-panel p-6 rounded-2xl">
        <h2 className="text-xl font-bold text-white mb-1">Ecosystem Settings</h2>
        <p className="text-xs text-slate-400">Manage global modules, Windows integration behavior, and system updates</p>
      </div>

      <UpdateCenter />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* General Settings */}
        <div className="glass-panel rounded-2xl p-6 space-y-4">
          <h3 className="text-base font-bold text-white mb-2">General Preferences</h3>

          <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-950/60 border border-white/5 text-xs">
            <span className="text-white font-medium">Start with Windows</span>
            <input
              type="checkbox"
              checked={settings.startWithWindows}
              onChange={e => updateSettings({ startWithWindows: e.target.checked })}
              className="w-4 h-4 accent-blue-500 rounded cursor-pointer"
            />
          </div>

          <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-950/60 border border-white/5 text-xs">
            <span className="text-white font-medium">Minimize to System Tray</span>
            <input
              type="checkbox"
              checked={settings.minimizeToTray}
              onChange={e => updateSettings({ minimizeToTray: e.target.checked })}
              className="w-4 h-4 accent-blue-500 rounded cursor-pointer"
            />
          </div>

          <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-950/60 border border-white/5 text-xs">
            <span className="text-white font-medium">Hardware Acceleration</span>
            <input
              type="checkbox"
              checked={settings.hardwareAcceleration}
              onChange={e => updateSettings({ hardwareAcceleration: e.target.checked })}
              className="w-4 h-4 accent-blue-500 rounded cursor-pointer"
            />
          </div>
        </div>

        {/* Modules Toggle Manager */}
        <div className="glass-panel rounded-2xl p-6 space-y-4">
          <h3 className="text-base font-bold text-white mb-2">Module Activation</h3>
          <div className="space-y-2 max-h-72 overflow-y-auto custom-scrollbar pr-2">
            {modules.map(mod => (
              <div key={mod.id} className="flex items-center justify-between p-3 rounded-xl bg-slate-950/60 border border-white/5 text-xs">
                <span className="text-white font-medium">{mod.name}</span>
                <input
                  type="checkbox"
                  checked={mod.enabled}
                  onChange={() => toggleModule(mod.id)}
                  className="w-4 h-4 accent-blue-500 rounded cursor-pointer"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
