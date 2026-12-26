import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Zap, Camera, Copy, Calculator, Sparkles } from 'lucide-react';

export function QuickToolsModule() {
  const { addToast } = useApp();
  const [clipboardItems, setClipboardItems] = useState<string[]>([
    'https://github.com/microsoft/terminal',
    'npm install @tauri-apps/cli',
    '#3b82f6 - Accent Color Hex'
  ]);
  const [calcInput, setCalcInput] = useState('1024 * 4');

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Header */}
      <div className="glass-panel p-6 rounded-2xl">
        <h2 className="text-xl font-bold text-white mb-1">Quick Tools</h2>
        <p className="text-xs text-slate-400">Screen color picker, clipboard history, screenshot utilities, and calculators</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Color Picker */}
        <div className="glass-panel rounded-2xl p-6 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-white">Color Picker</h4>
              <p className="text-[10px] text-slate-400">Capture any pixel on screen</p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-950/60 border border-white/5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-blue-500 shadow-md" />
              <span className="font-mono text-xs text-white">#3B82F6 (RGB: 59, 130, 246)</span>
            </div>
            <button
              onClick={() => addToast('Copied', '#3B82F6 copied to clipboard', 'success')}
              className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-xs text-slate-200 transition-colors border border-white/10"
            >
              Copy
            </button>
          </div>
        </div>

        {/* Clipboard History */}
        <div className="glass-panel rounded-2xl p-6 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
              <Copy className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-white">Clipboard History</h4>
              <p className="text-[10px] text-slate-400">Recent copied snippets</p>
            </div>
          </div>

          <div className="space-y-2">
            {clipboardItems.map((item, idx) => (
              <div key={idx} className="p-2.5 rounded-xl bg-slate-950/60 border border-white/5 flex items-center justify-between text-xs">
                <span className="text-slate-300 font-mono truncate max-w-[180px]">{item}</span>
                <button
                  onClick={() => addToast('Copied', 'Text copied', 'success')}
                  className="text-slate-400 hover:text-white"
                >
                  <Copy className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Calculator */}
        <div className="glass-panel rounded-2xl p-6 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
              <Calculator className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-white">Quick Calculator</h4>
              <p className="text-[10px] text-slate-400">Unit and memory calculations</p>
            </div>
          </div>

          <div className="space-y-3">
            <input
              type="text"
              value={calcInput}
              onChange={e => setCalcInput(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-slate-950/80 border border-white/10 text-white text-xs font-mono focus:outline-none shadow-inner"
            />
            <div className="p-3 rounded-xl bg-slate-950/60 border border-white/5 text-right">
              <span className="text-xs text-slate-400">Result: </span>
              <strong className="text-sm text-emerald-400 font-mono">4096 MB (4 GB)</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
