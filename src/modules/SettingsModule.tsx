import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ALL_SETTINGS_SCHEMA, SETTINGS_CATEGORIES, SettingOption } from '../config/settingsSchema';
import { UpdateCenter } from '../components/UpdateCenter';
import {
  Settings,
  Palette,
  Layout,
  LayoutDashboard,
  LayoutGrid,
  Command,
  Bell,
  RefreshCw,
  Zap,
  Gamepad2,
  FolderOpen,
  Music,
  Sliders,
  Shield,
  Eye,
  Save,
  Search,
  RotateCcw,
  Download,
  Upload,
  Check,
  Filter
} from 'lucide-react';

const categoryIconMap: Record<string, React.ReactNode> = {
  Palette: <Palette className="w-4 h-4" />,
  Layout: <Layout className="w-4 h-4" />,
  LayoutDashboard: <LayoutDashboard className="w-4 h-4" />,
  LayoutGrid: <LayoutGrid className="w-4 h-4" />,
  Command: <Command className="w-4 h-4" />,
  Bell: <Bell className="w-4 h-4" />,
  RefreshCw: <RefreshCw className="w-4 h-4" />,
  Zap: <Zap className="w-4 h-4" />,
  Gamepad2: <Gamepad2 className="w-4 h-4" />,
  FolderOpen: <FolderOpen className="w-4 h-4" />,
  Music: <Music className="w-4 h-4" />,
  Sliders: <Sliders className="w-4 h-4" />,
  Shield: <Shield className="w-4 h-4" />,
  Eye: <Eye className="w-4 h-4" />,
  Save: <Save className="w-4 h-4" />
};

export function SettingsModule() {
  const {
    settingsValues,
    updateSettingValue,
    resetSettingValue,
    resetCategoryValues,
    resetAllSettingsValues,
    exportSettingsJson,
    importSettingsJson,
    addToast
  } = useApp();

  const [activeCategory, setActiveCategory] = useState<string>('appearance');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [importJsonText, setImportJsonText] = useState<string>('');
  const [showImportModal, setShowImportModal] = useState<boolean>(false);

  const filteredOptions = ALL_SETTINGS_SCHEMA.filter(opt => {
    const matchesCategory = searchQuery ? true : opt.category === activeCategory;
    const matchesSearch =
      opt.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      opt.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      opt.id.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleExport = () => {
    const jsonStr = exportSettingsJson();
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `pccc_settings_backup_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    addToast('Exportación exitosa', 'Se descargó el archivo de configuración JSON', 'success');
  };

  const handleImportSubmit = () => {
    const success = importSettingsJson(importJsonText);
    if (success) {
      setShowImportModal(false);
      setImportJsonText('');
    }
  };

  return (
    <div className="space-y-6 animate-fade-in pb-16">
      {/* Header & Global Actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 glass-panel p-6 rounded-2xl">
        <div>
          <h2 className="text-xl font-bold text-white mb-1">Centro Avanzado de Configuración (156 Opciones)</h2>
          <p className="text-xs text-slate-400">Personalización profunda, perfiles, respaldos y comportamiento del ecosistema Windows</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={handleExport}
            className="px-4 py-2.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 border border-white/10 text-white font-medium text-xs transition-colors flex items-center gap-2 shadow-lg"
          >
            <Download className="w-4 h-4 text-blue-400" />
            <span>Exportar JSON</span>
          </button>
          <button
            onClick={() => setShowImportModal(true)}
            className="px-4 py-2.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 border border-white/10 text-white font-medium text-xs transition-colors flex items-center gap-2 shadow-lg"
          >
            <Upload className="w-4 h-4 text-purple-400" />
            <span>Importar</span>
          </button>
          <button
            onClick={resetAllSettingsValues}
            className="px-4 py-2.5 rounded-xl bg-rose-950/40 hover:bg-rose-900/60 border border-rose-500/30 text-rose-300 font-medium text-xs transition-colors flex items-center gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Restaurar Todo</span>
          </button>
        </div>
      </div>

      <UpdateCenter />

      {/* Search Bar */}
      <div className="relative">
        <Search className="w-4 h-4 text-slate-400 absolute left-4 top-3.5" />
        <input
          type="text"
          placeholder="Buscar entre las 156 opciones de configuración (ej. tema, fps, animaciones, caché)..."
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
          className="w-full pl-11 pr-4 py-3 rounded-2xl glass-panel text-white text-xs placeholder-slate-500 focus:outline-none focus:border-blue-500 shadow-inner"
        />
      </div>

      {/* Main Layout: Categories Sidebar + Options List */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Categories Sidebar */}
        <div className="glass-panel rounded-2xl p-3 space-y-1 h-fit sticky top-6">
          <div className="text-[10px] font-semibold text-slate-500 px-3 uppercase tracking-wider mb-2">Categorías ({SETTINGS_CATEGORIES.length})</div>
          {SETTINGS_CATEGORIES.map(cat => {
            const isSelected = activeCategory === cat.id && !searchQuery;
            return (
              <button
                key={cat.id}
                onClick={() => {
                  setActiveCategory(cat.id);
                  setSearchQuery('');
                }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-medium transition-all text-left ${
                  isSelected
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <span className={isSelected ? 'text-white' : 'text-slate-400'}>
                  {categoryIconMap[cat.icon] || <Settings className="w-4 h-4" />}
                </span>
                <span className="flex-1 truncate">{cat.name}</span>
                <span className="text-[10px] font-mono opacity-70">
                  {ALL_SETTINGS_SCHEMA.filter(o => o.category === cat.id).length}
                </span>
              </button>
            );
          })}
        </div>

        {/* Options List */}
        <div className="lg:col-span-3 space-y-4">
          <div className="flex items-center justify-between glass-panel px-6 py-4 rounded-2xl">
            <div>
              <h3 className="font-bold text-sm text-white">
                {searchQuery ? `Resultados de búsqueda (${filteredOptions.length})` : SETTINGS_CATEGORIES.find(c => c.id === activeCategory)?.name}
              </h3>
              <p className="text-xs text-slate-400">
                {searchQuery ? `Filtrando por "${searchQuery}"` : SETTINGS_CATEGORIES.find(c => c.id === activeCategory)?.description}
              </p>
            </div>
            {!searchQuery && (
              <button
                onClick={() => resetCategoryValues(activeCategory)}
                className="px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-xs text-slate-300 transition-colors border border-white/10 flex items-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Restaurar Categoría</span>
              </button>
            )}
          </div>

          <div className="space-y-3">
            {filteredOptions.map(opt => {
              const currentValue = settingsValues[opt.id] !== undefined ? settingsValues[opt.id] : opt.defaultValue;
              return (
                <div key={opt.id} className="glass-panel rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-bold text-sm text-white">{opt.name}</h4>
                      <span className="text-[9px] font-mono bg-white/5 text-slate-400 px-2 py-0.5 rounded border border-white/10">
                        {opt.id}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed">{opt.description}</p>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    {/* Control Type Rendering */}
                    {opt.type === 'toggle' && (
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={Boolean(currentValue)}
                          onChange={e => updateSettingValue(opt.id, e.target.checked)}
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600 border border-white/10"></div>
                      </label>
                    )}

                    {opt.type === 'select' && (
                      <select
                        value={currentValue}
                        onChange={e => updateSettingValue(opt.id, e.target.value)}
                        className="px-3.5 py-2 rounded-xl bg-slate-950/80 border border-white/10 text-white text-xs focus:outline-none shadow-inner"
                      >
                        {opt.options?.map(o => (
                          <option key={String(o.value)} value={o.value}>{o.label}</option>
                        ))}
                      </select>
                    )}

                    {opt.type === 'slider' && (
                      <div className="flex items-center gap-3 w-40">
                        <input
                          type="range"
                          min={opt.min ?? 0}
                          max={opt.max ?? 100}
                          step={opt.step ?? 1}
                          value={currentValue}
                          onChange={e => updateSettingValue(opt.id, Number(e.target.value))}
                          className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
                        />
                        <span className="text-xs font-mono text-slate-300 w-10 text-right">{currentValue}</span>
                      </div>
                    )}

                    {opt.type === 'color' && (
                      <div className="flex items-center gap-2">
                        <input
                          type="color"
                          value={currentValue}
                          onChange={e => updateSettingValue(opt.id, e.target.value)}
                          className="w-8 h-8 rounded-lg bg-transparent cursor-pointer border border-white/20"
                        />
                        <span className="text-xs font-mono text-slate-300">{currentValue}</span>
                      </div>
                    )}

                    {opt.type === 'number' && (
                      <input
                        type="number"
                        min={opt.min}
                        max={opt.max}
                        step={opt.step}
                        value={currentValue}
                        onChange={e => updateSettingValue(opt.id, Number(e.target.value))}
                        className="w-24 px-3 py-2 rounded-xl bg-slate-950/80 border border-white/10 text-white text-xs font-mono focus:outline-none shadow-inner"
                      />
                    )}

                    {opt.type === 'text' && (
                      <input
                        type="text"
                        value={currentValue}
                        onChange={e => updateSettingValue(opt.id, e.target.value)}
                        className="w-44 px-3 py-2 rounded-xl bg-slate-950/80 border border-white/10 text-white text-xs font-mono focus:outline-none shadow-inner"
                      />
                    )}

                    <button
                      onClick={() => resetSettingValue(opt.id)}
                      className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
                      title="Restaurar valor predeterminado"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}

            {filteredOptions.length === 0 && (
              <div className="glass-panel p-12 text-center rounded-2xl text-slate-400 text-sm">
                No se encontraron opciones de configuración para "{searchQuery}"
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Import JSON Modal */}
      {showImportModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in">
          <div className="glass-panel w-full max-w-xl p-6 rounded-2xl space-y-4">
            <h3 className="text-lg font-bold text-white">Importar Configuración (JSON)</h3>
            <p className="text-xs text-slate-400">Pega el contenido JSON de un archivo de respaldo exportado previamente.</p>
            <textarea
              rows={8}
              placeholder="Pega aquí el código JSON..."
              value={importJsonText}
              onChange={e => setImportJsonText(e.target.value)}
              className="w-full p-3 rounded-xl bg-slate-950/80 border border-white/10 text-white font-mono text-xs focus:outline-none shadow-inner custom-scrollbar"
            />
            <div className="flex justify-end gap-3 pt-2">
              <button
                onClick={() => setShowImportModal(false)}
                className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 text-xs font-medium"
              >
                Cancelar
              </button>
              <button
                onClick={handleImportSubmit}
                className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-medium shadow-lg shadow-blue-500/25"
              >
                Aplicar e Importar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
