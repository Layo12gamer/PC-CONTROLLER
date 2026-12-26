import React from 'react';
import { useApp } from '../context/AppContext';
import { Sliders, Plus, CheckCircle2, Trash2 } from 'lucide-react';

export function AutomationModule() {
  const { automationRules, toggleAutomationRule, deleteAutomationRule } = useApp();

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Header */}
      <div className="glass-panel p-6 rounded-2xl">
        <h2 className="text-xl font-bold text-white mb-1">Automation & Rules Engine</h2>
        <p className="text-xs text-slate-400">Create automatic triggers to optimize your PC when launching games or exceeding RAM thresholds</p>
      </div>

      <div className="glass-panel rounded-2xl p-6 space-y-4">
        <h3 className="text-base font-bold text-white mb-4">Active Rules</h3>
        <div className="space-y-3">
          {automationRules.map(rule => (
            <div key={rule.id} className="flex items-center justify-between p-4 rounded-xl bg-slate-950/60 border border-white/5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                  <Sliders className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-white">{rule.name}</h4>
                  <p className="text-xs text-slate-400">Trigger: <span className="text-blue-400 font-mono">{rule.trigger.type}</span> ({String(rule.trigger.value)})</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <input
                  type="checkbox"
                  checked={rule.enabled}
                  onChange={() => toggleAutomationRule(rule.id)}
                  className="w-4 h-4 accent-blue-500 rounded cursor-pointer"
                />
                <button
                  onClick={() => deleteAutomationRule(rule.id)}
                  className="p-2 rounded-xl bg-rose-950/60 hover:bg-rose-900 text-rose-300 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
