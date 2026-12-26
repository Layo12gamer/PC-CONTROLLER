import React from 'react';
import { useApp } from '../context/AppContext';
import { Palette, Sparkles, Check } from 'lucide-react';

export function PersonalizationModule() {
  const { theme, updateTheme } = useApp();

  const wallpapers = [
    { name: 'Neon Cyberpunk', url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1920&auto=format&fit=crop&q=80' },
    { name: 'Abstract Deep Space', url: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=1920&auto=format&fit=crop&q=80' },
    { name: 'Minimalist Dark', url: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=1920&auto=format&fit=crop&q=80' }
  ];

  const colors = [
    { name: 'Neon Blue', value: '#3b82f6' },
    { name: 'Emerald', value: '#10b981' },
    { name: 'Violet', value: '#8b5cf6' },
    { name: 'Fuchsia', value: '#ec4899' },
    { name: 'Amber', value: '#f59e0b' }
  ];

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Header */}
      <div className="glass-panel p-6 rounded-2xl">
        <h2 className="text-xl font-bold text-white mb-1">Personalization & Themes</h2>
        <p className="text-xs text-slate-400">Selective glassmorphism, fluid motion, accent colors, and dynamic desktop wallpapers</p>
      </div>

      {/* Colors & Glassmorphism */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-panel rounded-2xl p-6 space-y-6">
          <h3 className="text-base font-bold text-white">Accent Color</h3>
          <div className="flex flex-wrap gap-3">
            {colors.map(c => (
              <button
                key={c.value}
                onClick={() => updateTheme({ accentColor: c.value })}
                className={`w-12 h-12 rounded-2xl transition-transform flex items-center justify-center shadow-lg ${
                  theme.accentColor === c.value ? 'scale-110 ring-4 ring-white/30' : 'hover:scale-105 opacity-85'
                }`}
                style={{ backgroundColor: c.value }}
              >
                {theme.accentColor === c.value && <Check className="w-5 h-5 text-white" />}
              </button>
            ))}
          </div>

          <div className="space-y-3 pt-4 border-t border-white/5">
            <h4 className="font-bold text-sm text-white">Surface Opacity (Glassmorphism)</h4>
            <input
              type="range"
              min="0.4"
              max="0.95"
              step="0.05"
              value={theme.glassOpacity}
              onChange={e => updateTheme({ glassOpacity: Number(e.target.value) })}
              className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
            />
            <div className="flex justify-between text-xs text-slate-500 font-mono">
              <span>Transparent (40%)</span>
              <span>Solid (95%)</span>
            </div>
          </div>
        </div>

        {/* Wallpapers */}
        <div className="glass-panel rounded-2xl p-6 space-y-4">
          <h3 className="text-base font-bold text-white">Dynamic Desktop Wallpapers</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {wallpapers.map(w => (
              <div
                key={w.url}
                onClick={() => updateTheme({ wallpaperUrl: w.url })}
                className={`cursor-pointer rounded-xl overflow-hidden border-2 transition-all ${
                  theme.wallpaperUrl === w.url ? 'border-blue-500 scale-105 shadow-xl' : 'border-white/5 opacity-70 hover:opacity-100'
                }`}
              >
                <img src={w.url} alt={w.name} className="w-full h-28 object-cover" />
                <div className="p-2 bg-slate-950 text-center">
                  <span className="text-[11px] font-semibold text-white">{w.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
