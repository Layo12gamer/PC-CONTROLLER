import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  ModuleId,
  ModuleConfig,
  SystemStats,
  ProcessItem,
  GameProfile,
  FileItem,
  Track,
  WidgetItem,
  ThemeConfig,
  AutomationRule,
  ExtensionItem,
  AppSettings
} from '../types';
import { ALL_SETTINGS_SCHEMA, SettingOption } from '../config/settingsSchema';

interface Toast {
  id: string;
  title: string;
  message: string;
  type: 'success' | 'warning' | 'info' | 'error';
}

interface AppContextType {
  activeModule: ModuleId;
  setActiveModule: (id: ModuleId) => void;
  modules: ModuleConfig[];
  toggleModule: (id: ModuleId) => void;
  stats: SystemStats;
  processes: ProcessItem[];
  killProcess: (id: string) => void;
  suspendProcess: (id: string) => void;
  gameProfiles: GameProfile[];
  toggleGameMode: (gameId: string) => void;
  updateGameProfile: (gameId: string, updates: Partial<GameProfile>) => void;
  files: FileItem[];
  currentFolderPath: string;
  setCurrentFolderPath: (path: string) => void;
  addFile: (file: FileItem) => void;
  deleteFile: (id: string) => void;
  toggleFavoriteFile: (id: string) => void;
  currentTrack: Track;
  isPlaying: boolean;
  volume: number;
  togglePlay: () => void;
  nextTrack: () => void;
  prevTrack: () => void;
  setVolume: (v: number) => void;
  seekTrack: (time: number) => void;
  currentTime: number;
  queue: Track[];
  isSpotifyConnected: boolean;
  connectSpotify: () => void;
  disconnectSpotify: () => void;
  widgets: WidgetItem[];
  updateWidgetPosition: (id: string, x: number, y: number) => void;
  toggleWidgetMinimize: (id: string) => void;
  addWidget: (type: WidgetItem['type'], title: string) => void;
  removeWidget: (id: string) => void;
  theme: ThemeConfig;
  updateTheme: (updates: Partial<ThemeConfig>) => void;
  automationRules: AutomationRule[];
  toggleAutomationRule: (id: string) => void;
  addAutomationRule: (rule: AutomationRule) => void;
  deleteAutomationRule: (id: string) => void;
  extensions: ExtensionItem[];
  toggleExtension: (id: string) => void;
  installExtension: (id: string) => void;
  uninstallExtension: (id: string) => void;
  settings: AppSettings;
  updateSettings: (updates: Partial<AppSettings>) => void;
  // Comprehensive 156+ Settings System
  settingsValues: Record<string, any>;
  updateSettingValue: (id: string, value: any) => void;
  resetSettingValue: (id: string) => void;
  resetCategoryValues: (category: string) => void;
  resetAllSettingsValues: () => void;
  exportSettingsJson: () => string;
  importSettingsJson: (jsonStr: string) => boolean;
  toasts: Toast[];
  addToast: (title: string, message: string, type?: Toast['type']) => void;
  removeToast: (id: string) => void;
  isFloatingMusicOpen: boolean;
  setFloatingMusicOpen: (open: boolean) => void;
  isCommandPaletteOpen: boolean;
  setCommandPaletteOpen: (open: boolean) => void;
}

const defaultModules: ModuleConfig[] = [
  { id: 'dashboard', name: 'Dashboard', description: 'Vista general del sistema y accesos rápidos', icon: 'LayoutDashboard', enabled: true, category: 'system' },
  { id: 'performance', name: 'Performance', description: 'Monitorización avanzada de hardware y energía', icon: 'Activity', enabled: true, category: 'system' },
  { id: 'process-manager', name: 'Process Manager', description: 'Administración inteligente de procesos y apps', icon: 'Cpu', enabled: true, category: 'system' },
  { id: 'gaming', name: 'Gaming', description: 'Perfiles de juego y optimización de FPS', icon: 'Gamepad2', enabled: true, category: 'productivity' },
  { id: 'file-explorer', name: 'File Explorer', description: 'Explorador avanzado con pestañas y herramientas', icon: 'FolderOpen', enabled: true, category: 'productivity' },
  { id: 'music-center', name: 'Music Center', description: 'Reproductor integrado con Spotify y widget flotante', icon: 'Music', enabled: true, category: 'productivity' },
  { id: 'widgets', name: 'Widgets', description: 'Widgets flotantes para el escritorio y paneles', icon: 'LayoutGrid', enabled: true, category: 'customization' },
  { id: 'personalization', name: 'Personalization', description: 'Temas, glassmorphism, accent colors y fondos', icon: 'Palette', enabled: true, category: 'customization' },
  { id: 'quick-tools', name: 'Quick Tools', description: 'Herramientas rápidas, portapapeles y captura', icon: 'Zap', enabled: true, category: 'productivity' },
  { id: 'automation', name: 'Automation', description: 'Reglas automáticas y disparadores del sistema', icon: 'Sliders', enabled: true, category: 'advanced' },
  { id: 'workshop', name: 'Workshop', description: 'Mercado de extensiones y SDK para desarrolladores', icon: 'Wrench', enabled: true, category: 'advanced' },
  { id: 'settings', name: 'Settings', description: 'Configuración general del ecosistema y puente nativo', icon: 'Settings', enabled: true, category: 'system' },
];

const initialStats: SystemStats = {
  cpu: { usage: 24, temp: 48, frequency: '4.2 GHz', cores: 16 },
  ram: { total: 32, used: 11.8, percentage: 36 },
  gpu: { name: 'NVIDIA GeForce RTX 4070 Ti', usage: 18, temp: 42, vramUsed: 3.2, vramTotal: 12 },
  storage: {
    total: 2048,
    used: 840,
    drives: [
      { letter: 'C:', name: 'NVMe SSD (Sistema)', total: 1024, free: 420, type: 'NVMe' },
      { letter: 'D:', name: 'SSD Juegos', total: 1024, free: 788, type: 'SSD' }
    ]
  },
  network: { download: 84.5, upload: 22.1, ping: 12 }
};

const initialProcesses: ProcessItem[] = [
  { id: '1', name: 'chrome.exe', pid: 4892, cpu: 4.5, memory: 1240, disk: 0.2, network: 1.2, status: 'running', category: 'app' },
  { id: '2', name: 'spotify.exe', pid: 7210, cpu: 1.2, memory: 450, disk: 0.0, network: 0.5, status: 'running', category: 'app' },
  { id: '3', name: 'discord.exe', pid: 3104, cpu: 2.1, memory: 680, disk: 0.1, network: 0.8, status: 'running', category: 'app' },
  { id: '4', name: 'explorer.exe', pid: 1420, cpu: 0.8, memory: 280, disk: 0.0, network: 0.0, status: 'running', category: 'system', isProtected: true },
  { id: '5', name: 'Cyberpunk2077.exe', pid: 9912, cpu: 0.0, memory: 0, disk: 0.0, network: 0.0, status: 'suspended', category: 'game' },
  { id: '6', name: 'steam.exe', pid: 2240, cpu: 1.5, memory: 520, disk: 0.4, network: 2.4, status: 'running', category: 'app' },
  { id: '7', name: 'windowsterminal.exe', pid: 5620, cpu: 0.4, memory: 190, disk: 0.0, network: 0.0, status: 'running', category: 'system' },
];

const initialGames: GameProfile[] = [
  { id: 'g1', name: 'Cyberpunk 2077', executable: 'Cyberpunk2077.exe', coverUrl: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=600&auto=format&fit=crop&q=80', status: 'ready', powerMode: 'ultimate', gpuPriority: 'high', bgAppsSuspended: true, fpsLimit: 144, resolutionScale: 100 },
  { id: 'g2', name: 'Elden Ring', executable: 'eldenring.exe', coverUrl: 'https://images.unsplash.com/photo-1612287233202-b51b36619dfc?w=600&auto=format&fit=crop&q=80', status: 'ready', powerMode: 'ultimate', gpuPriority: 'high', bgAppsSuspended: true, fpsLimit: 60, resolutionScale: 100 },
  { id: 'g3', name: 'Forza Horizon 5', executable: 'ForzaHorizon5.exe', coverUrl: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=600&auto=format&fit=crop&q=80', status: 'optimized', powerMode: 'ultimate', gpuPriority: 'high', bgAppsSuspended: true, fpsLimit: 120, resolutionScale: 100 }
];

const initialFiles: FileItem[] = [
  { id: 'f1', name: 'Documentos', path: 'C:/Users/User/Documents', type: 'folder', size: 0, modified: '2026-12-25 10:30', category: 'document', isFavorite: true },
  { id: 'f2', name: 'Proyectos', path: 'C:/Projects', type: 'folder', size: 0, modified: '2026-12-24 18:15', category: 'code', isFavorite: true },
  { id: 'f3', name: 'Capturas de Pantalla', path: 'C:/Pictures/Screenshots', type: 'folder', size: 0, modified: '2026-12-25 14:00', category: 'image', isFavorite: false },
  { id: 'f4', name: 'setup_win11_v2.iso', path: 'C:/Downloads/setup_win11_v2.iso', type: 'file', size: 5400000000, modified: '2026-12-22 09:00', extension: 'iso', category: 'archive' },
  { id: 'f5', name: 'reporte_anual_2026.pdf', path: 'C:/Documents/reporte_anual_2026.pdf', type: 'file', size: 14500000, modified: '2026-12-20 16:45', extension: 'pdf', category: 'document', isFavorite: true },
  { id: 'f6', name: 'wallpaper_4k_cyber.png', path: 'C:/Pictures/wallpaper_4k_cyber.png', type: 'file', size: 8400000, modified: '2026-12-19 11:20', extension: 'png', category: 'image' },
];

const initialTracks: Track[] = [
  { id: 't1', title: 'Midnight City', artist: 'M83', album: 'Hurry Up, We\'re Dreaming', duration: 244, coverUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400&auto=format&fit=crop&q=80', isLiked: true },
  { id: 't2', title: 'Starboy', artist: 'The Weeknd', album: 'Starboy', duration: 230, coverUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&auto=format&fit=crop&q=80', isLiked: true },
  { id: 't3', title: 'Resonance', artist: 'HOME', album: 'Odyssey', duration: 212, coverUrl: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400&auto=format&fit=crop&q=80', isLiked: false },
  { id: 't4', title: 'Instant Crush', artist: 'Daft Punk', album: 'Random Access Memories', duration: 337, coverUrl: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=400&auto=format&fit=crop&q=80', isLiked: true }
];

const initialWidgets: WidgetItem[] = [
  { id: 'w1', type: 'hardware', title: 'Monitoreo de Hardware', x: 20, y: 20, w: 300, h: 220 },
  { id: 'w2', type: 'spotify', title: 'Spotify Mini', x: 340, y: 20, w: 300, h: 180 },
  { id: 'w3', type: 'clock', title: 'Reloj y Clima', x: 660, y: 20, w: 260, h: 180 }
];

const initialTheme: ThemeConfig = {
  mode: 'dark',
  accentColor: '#3b82f6',
  glassOpacity: 0.75,
  blurStrength: 24,
  borderRadius: '0.75rem',
  fontFamily: 'Inter, sans-serif',
  wallpaperUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1920&auto=format&fit=crop&q=80',
  wallpaperType: 'animated'
};

const initialRules: AutomationRule[] = [
  { id: 'ar1', name: 'Activar Modo Gaming automático', trigger: { type: 'game_launch', value: 'Cyberpunk2077.exe' }, action: { type: 'game_mode', value: 'ultimate' }, enabled: true },
  { id: 'ar2', name: 'Liberar RAM si supera el 85%', trigger: { type: 'ram_high', value: 85 }, action: { type: 'clean_ram', value: 'auto' }, enabled: true },
  { id: 'ar3', name: 'Aviso de temperatura CPU elevada', trigger: { type: 'cpu_temp', value: 80 }, action: { type: 'notification', value: 'Advertencia térmica' }, enabled: true }
];

const initialExtensions: ExtensionItem[] = [
  { id: 'ext1', name: 'Cyberpunk Theme Pack', version: '1.2.0', author: 'NeonStudio', description: 'Temas neón avanzados y efectos visuales de alta gama.', icon: 'Palette', installed: true, enabled: true, permissions: ['theme'], category: 'theme', rating: 4.9, downloads: 14200 },
  { id: 'ext2', name: 'FPS Boost Advanced', version: '2.0.1', author: 'OptiDev', description: 'Algoritmo avanzado de priorización de núcleos para juegos exigentes.', icon: 'Zap', installed: true, enabled: true, permissions: ['system_performance'], category: 'tool', rating: 4.8, downloads: 28900 },
  { id: 'ext3', name: 'Discord Rich Presence Pro', version: '1.0.4', author: 'ChatMaster', description: 'Muestra tus estadísticas de hardware y música actual en tu perfil de Discord.', icon: 'Music', installed: false, enabled: false, permissions: ['network'], category: 'widget', rating: 4.6, downloads: 8400 }
];

const initialSettings: AppSettings = {
  language: 'es',
  startWithWindows: true,
  minimizeToTray: true,
  checkUpdatesOnStartup: true,
  hardwareAcceleration: true,
  debugMode: false,
  nativeBridgeMode: 'web-simulation'
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [activeModule, setActiveModule] = useState<ModuleId>('dashboard');
  const [modules, setModules] = useState<ModuleConfig[]>(() => {
    const saved = localStorage.getItem('pccc_modules');
    return saved ? JSON.parse(saved) : defaultModules;
  });

  const [stats, setStats] = useState<SystemStats>(initialStats);
  const [processes, setProcesses] = useState<ProcessItem[]>(initialProcesses);
  const [gameProfiles, setGameProfiles] = useState<GameProfile[]>(initialGames);
  const [files, setFiles] = useState<FileItem[]>(initialFiles);
  const [currentFolderPath, setCurrentFolderPath] = useState<string>('C:/Users/User/Documents');

  // Music Player State
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(80);
  const [currentTime, setCurrentTime] = useState(45);
  const [queue, setQueue] = useState<Track[]>(initialTracks);
  const [isSpotifyConnected, setIsSpotifyConnected] = useState(false);
  const [isFloatingMusicOpen, setFloatingMusicOpen] = useState(false);
  const [isCommandPaletteOpen, setCommandPaletteOpen] = useState(false);

  const [widgets, setWidgets] = useState<WidgetItem[]>(() => {
    const saved = localStorage.getItem('pccc_widgets');
    return saved ? JSON.parse(saved) : initialWidgets;
  });

  const [theme, setTheme] = useState<ThemeConfig>(() => {
    const saved = localStorage.getItem('pccc_theme');
    return saved ? JSON.parse(saved) : initialTheme;
  });

  const [automationRules, setAutomationRules] = useState<AutomationRule[]>(initialRules);
  const [extensions, setExtensions] = useState<ExtensionItem[]>(initialExtensions);
  const [settings, setSettings] = useState<AppSettings>(initialSettings);
  const [toasts, setToasts] = useState<Toast[]>([]);

  // Comprehensive 156+ Settings System Initialization
  const [settingsValues, setSettingsValues] = useState<Record<string, any>>(() => {
    const saved = localStorage.getItem('pccc_settings_156');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // fallback
      }
    }
    const defaults: Record<string, any> = {};
    ALL_SETTINGS_SCHEMA.forEach(opt => {
      defaults[opt.id] = opt.defaultValue;
    });
    return defaults;
  });

  useEffect(() => {
    localStorage.setItem('pccc_settings_156', JSON.stringify(settingsValues));
  }, [settingsValues]);

  const updateSettingValue = (id: string, value: any) => {
    setSettingsValues(prev => {
      const next = { ...prev, [id]: value };
      // Sync specific key properties to theme or settings if needed
      if (id === 'accent_color') {
        setTheme(t => ({ ...t, accentColor: value }));
      }
      if (id === 'surface_opacity') {
        setTheme(t => ({ ...t, glassOpacity: value }));
      }
      if (id === 'blur_intensity') {
        setTheme(t => ({ ...t, blurStrength: value }));
      }
      if (id === 'wallpaper_url') {
        setTheme(t => ({ ...t, wallpaperUrl: value }));
      }
      return next;
    });
    addToast('Preferencia actualizada', `Se guardó el cambio en la opción #${id}`, 'success');
  };

  const resetSettingValue = (id: string) => {
    const opt = ALL_SETTINGS_SCHEMA.find(o => o.id === id);
    if (!opt) return;
    setSettingsValues(prev => ({ ...prev, [id]: opt.defaultValue }));
    addToast('Restaurado', `Opción ${opt.name} restablecida a su valor predeterminado`, 'info');
  };

  const resetCategoryValues = (category: string) => {
    setSettingsValues(prev => {
      const next = { ...prev };
      ALL_SETTINGS_SCHEMA.filter(o => o.category === category).forEach(opt => {
        next[opt.id] = opt.defaultValue;
      });
      return next;
    });
    addToast('Categoría restaurada', `Se restablecieron los valores de ${category}`, 'info');
  };

  const resetAllSettingsValues = () => {
    const defaults: Record<string, any> = {};
    ALL_SETTINGS_SCHEMA.forEach(opt => {
      defaults[opt.id] = opt.defaultValue;
    });
    setSettingsValues(defaults);
    addToast('Restauración completa', 'Se restablecieron las 156 opciones a sus valores originales', 'success');
  };

  const exportSettingsJson = () => {
    return JSON.stringify({
      version: '2.5',
      timestamp: new Date().toISOString(),
      settings: settingsValues
    }, null, 2);
  };

  const importSettingsJson = (jsonStr: string) => {
    try {
      const parsed = JSON.parse(jsonStr);
      if (parsed && parsed.settings && typeof parsed.settings === 'object') {
        setSettingsValues(prev => ({ ...prev, ...parsed.settings }));
        addToast('Importación exitosa', 'Se cargaron las preferencias correctamente', 'success');
        return true;
      }
      throw new Error('Formato inválido');
    } catch (e) {
      addToast('Error al importar', 'El archivo no contiene un esquema válido de PC Control Center', 'error');
      return false;
    }
  };

  // Simulated live hardware stats update
  useEffect(() => {
    const interval = setInterval(() => {
      setStats(prev => ({
        ...prev,
        cpu: {
          ...prev.cpu,
          usage: Math.floor(15 + Math.random() * 35),
          temp: Math.floor(42 + Math.random() * 8)
        },
        ram: {
          ...prev.ram,
          used: Number((10 + Math.random() * 2).toFixed(1)),
          percentage: Math.floor(32 + Math.random() * 6)
        },
        gpu: {
          ...prev.gpu,
          usage: Math.floor(10 + Math.random() * 25),
          temp: Math.floor(38 + Math.random() * 7)
        },
        network: {
          ...prev.network,
          download: Number((50 + Math.random() * 60).toFixed(1)),
          upload: Number((10 + Math.random() * 20).toFixed(1))
        }
      }));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Save settings & configs to localStorage
  useEffect(() => {
    localStorage.setItem('pccc_modules', JSON.stringify(modules));
  }, [modules]);

  useEffect(() => {
    localStorage.setItem('pccc_widgets', JSON.stringify(widgets));
  }, [widgets]);

  useEffect(() => {
    localStorage.setItem('pccc_theme', JSON.stringify(theme));
  }, [theme]);

  const addToast = (title: string, message: string, type: Toast['type'] = 'success') => {
    const id = Math.random().toString(36).substr(2, 9);
    setToasts(prev => [...prev, { id, title, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const toggleModule = (id: ModuleId) => {
    setModules(prev => prev.map(m => m.id === id ? { ...m, enabled: !m.enabled } : m));
    addToast('Módulo actualizado', `Se cambió el estado del módulo.`, 'info');
  };

  const killProcess = (id: string) => {
    const proc = processes.find(p => p.id === id);
    if (proc?.isProtected) {
      addToast('Protegido', 'No se puede terminar un proceso protegido del sistema.', 'error');
      return;
    }
    setProcesses(prev => prev.filter(p => p.id !== id));
    addToast('Proceso finalizado', `Se terminó ${proc?.name || id} correctamente.`, 'success');
  };

  const suspendProcess = (id: string) => {
    setProcesses(prev => prev.map(p => p.id === id ? { ...p, status: p.status === 'suspended' ? 'running' : 'suspended' } : p));
    addToast('Estado actualizado', 'Se modificó el estado de suspensión del proceso.', 'info');
  };

  const toggleGameMode = (gameId: string) => {
    setGameProfiles(prev => prev.map(g => {
      if (g.id === gameId) {
        const newStatus = g.status === 'running' ? 'ready' : 'running';
        addToast('Modo Gaming', `Juego ${g.name} ${newStatus === 'running' ? 'optimizado y ejecutándose' : 'finalizado'}.`, 'success');
        return { ...g, status: newStatus };
      }
      return g;
    }));
  };

  const updateGameProfile = (gameId: string, updates: Partial<GameProfile>) => {
    setGameProfiles(prev => prev.map(g => g.id === gameId ? { ...g, ...updates } : g));
    addToast('Perfil guardado', 'Se actualizaron los ajustes del juego.', 'success');
  };

  const addFile = (file: FileItem) => {
    setFiles(prev => [file, ...prev]);
    addToast('Archivo creado', `Se creó ${file.name}`, 'success');
  };

  const deleteFile = (id: string) => {
    setFiles(prev => prev.filter(f => f.id !== id));
    addToast('Archivo eliminado', 'Se movió el elemento a la papelera.', 'info');
  };

  const toggleFavoriteFile = (id: string) => {
    setFiles(prev => prev.map(f => f.id === id ? { ...f, isFavorite: !f.isFavorite } : f));
  };

  const currentTrack = queue[currentTrackIndex] || initialTracks[0];

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const nextTrack = () => {
    setCurrentTrackIndex((currentTrackIndex + 1) % queue.length);
    setIsPlaying(true);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((currentTrackIndex - 1 + queue.length) % queue.length);
    setIsPlaying(true);
  };

  const seekTrack = (time: number) => {
    setCurrentTime(time);
  };

  const connectSpotify = () => {
    setIsSpotifyConnected(true);
    addToast('Spotify Conectado', 'Vinculación exitosa con la cuenta de Spotify.', 'success');
  };

  const disconnectSpotify = () => {
    setIsSpotifyConnected(false);
    addToast('Spotify Desconectado', 'Se cerró la sesión de Spotify.', 'info');
  };

  const updateWidgetPosition = (id: string, x: number, y: number) => {
    setWidgets(prev => prev.map(w => w.id === id ? { ...w, x, y } : w));
  };

  const toggleWidgetMinimize = (id: string) => {
    setWidgets(prev => prev.map(w => w.id === id ? { ...w, minimized: !w.minimized } : w));
  };

  const addWidget = (type: WidgetItem['type'], title: string) => {
    const newW: WidgetItem = {
      id: 'w_' + Math.random().toString(36).substr(2, 6),
      type,
      title,
      x: 100 + Math.random() * 50,
      y: 100 + Math.random() * 50,
      w: 280,
      h: 200
    };
    setWidgets(prev => [...prev, newW]);
    addToast('Widget añadido', `Se agregó ${title} al escritorio.`, 'success');
  };

  const removeWidget = (id: string) => {
    setWidgets(prev => prev.filter(w => w.id !== id));
    addToast('Widget eliminado', 'Se removió el widget del panel.', 'info');
  };

  const updateTheme = (updates: Partial<ThemeConfig>) => {
    setTheme(prev => ({ ...prev, ...updates }));
    addToast('Personalización', 'Se actualizaron los ajustes visuales.', 'success');
  };

  const toggleAutomationRule = (id: string) => {
    setAutomationRules(prev => prev.map(r => r.id === id ? { ...r, enabled: !r.enabled } : r));
    addToast('Automatización', 'Se actualizó la regla.', 'info');
  };

  const addAutomationRule = (rule: AutomationRule) => {
    setAutomationRules(prev => [...prev, rule]);
    addToast('Regla creada', 'Nueva automatización registrada.', 'success');
  };

  const deleteAutomationRule = (id: string) => {
    setAutomationRules(prev => prev.filter(r => r.id !== id));
    addToast('Regla eliminada', 'Se borró la automatización.', 'info');
  };

  const toggleExtension = (id: string) => {
    setExtensions(prev => prev.map(e => e.id === id ? { ...e, enabled: !e.enabled } : e));
    addToast('Extensión', 'Se cambió el estado de la extensión.', 'info');
  };

  const installExtension = (id: string) => {
    setExtensions(prev => prev.map(e => e.id === id ? { ...e, installed: true, enabled: true } : e));
    addToast('Instalación exitosa', 'La extensión ya está disponible.', 'success');
  };

  const uninstallExtension = (id: string) => {
    setExtensions(prev => prev.map(e => e.id === id ? { ...e, installed: false, enabled: false } : e));
    addToast('Desinstalación', 'Se removió la extensión.', 'info');
  };

  const updateSettings = (updates: Partial<AppSettings>) => {
    setSettings(prev => ({ ...prev, ...updates }));
    addToast('Configuración', 'Cambios guardados correctamente.', 'success');
  };

  return (
    <AppContext.Provider
      value={{
        activeModule,
        setActiveModule,
        modules,
        toggleModule,
        stats,
        processes,
        killProcess,
        suspendProcess,
        gameProfiles,
        toggleGameMode,
        updateGameProfile,
        files,
        currentFolderPath,
        setCurrentFolderPath,
        addFile,
        deleteFile,
        toggleFavoriteFile,
        currentTrack,
        isPlaying,
        volume,
        togglePlay,
        nextTrack,
        prevTrack,
        setVolume,
        seekTrack,
        currentTime,
        queue,
        isSpotifyConnected,
        connectSpotify,
        disconnectSpotify,
        widgets,
        updateWidgetPosition,
        toggleWidgetMinimize,
        addWidget,
        removeWidget,
        theme,
        updateTheme,
        automationRules,
        toggleAutomationRule,
        addAutomationRule,
        deleteAutomationRule,
        extensions,
        toggleExtension,
        installExtension,
        uninstallExtension,
        settings,
        updateSettings,
        settingsValues,
        updateSettingValue,
        resetSettingValue,
        resetCategoryValues,
        resetAllSettingsValues,
        exportSettingsJson,
        importSettingsJson,
        toasts,
        addToast,
        removeToast,
        isFloatingMusicOpen,
        setFloatingMusicOpen,
        isCommandPaletteOpen,
        setCommandPaletteOpen
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
