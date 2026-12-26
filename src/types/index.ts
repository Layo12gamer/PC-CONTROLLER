export type ModuleId =
  | 'dashboard'
  | 'performance'
  | 'process-manager'
  | 'gaming'
  | 'file-explorer'
  | 'music-center'
  | 'widgets'
  | 'personalization'
  | 'quick-tools'
  | 'automation'
  | 'workshop'
  | 'settings';

export interface ModuleConfig {
  id: ModuleId;
  name: string;
  description: string;
  icon: string;
  enabled: boolean;
  category: 'system' | 'productivity' | 'customization' | 'advanced';
}

export interface SystemStats {
  cpu: {
    usage: number;
    temp: number;
    frequency: string;
    cores: number;
  };
  ram: {
    total: number; // GB
    used: number;
    percentage: number;
  };
  gpu: {
    name: string;
    usage: number;
    temp: number;
    vramUsed: number;
    vramTotal: number;
  };
  storage: {
    total: number; // GB
    used: number;
    drives: { letter: string; name: string; total: number; free: number; type: 'SSD' | 'HDD' | 'NVMe' }[];
  };
  network: {
    download: number; // Mbps
    upload: number;
    ping: number;
  };
}

export interface ProcessItem {
  id: string;
  name: string;
  pid: number;
  cpu: number;
  memory: number; // MB
  disk: number; // MB/s
  network: number; // KB/s
  status: 'running' | 'sleeping' | 'suspended';
  category: 'system' | 'app' | 'game' | 'background';
  isProtected?: boolean;
}

export interface GameProfile {
  id: string;
  name: string;
  executable: string;
  coverUrl: string;
  status: 'ready' | 'running' | 'optimized';
  powerMode: 'ultimate' | 'balanced' | 'eco';
  gpuPriority: 'high' | 'normal';
  bgAppsSuspended: boolean;
  fpsLimit: number;
  resolutionScale: number;
}

export interface FileItem {
  id: string;
  name: string;
  path: string;
  type: 'file' | 'folder';
  size: number; // bytes
  modified: string;
  extension?: string;
  category: 'document' | 'image' | 'video' | 'audio' | 'archive' | 'code' | 'other';
  isFavorite?: boolean;
}

export interface Track {
  id: string;
  title: string;
  artist: string;
  album: string;
  duration: number; // seconds
  coverUrl: string;
  isLiked: boolean;
}

export interface WidgetItem {
  id: string;
  type: 'clock' | 'weather' | 'hardware' | 'spotify' | 'notes' | 'quick-launch' | 'calendar';
  title: string;
  x: number;
  y: number;
  w: number;
  h: number;
  minimized?: boolean;
  settings?: Record<string, any>;
}

export interface ThemeConfig {
  mode: 'dark' | 'light' | 'amoled' | 'cyberpunk';
  accentColor: string;
  glassOpacity: number;
  blurStrength: number;
  borderRadius: string;
  fontFamily: string;
  wallpaperUrl: string;
  wallpaperType: 'solid' | 'gradient' | 'image' | 'animated';
}

export interface AutomationRule {
  id: string;
  name: string;
  trigger: {
    type: 'game_launch' | 'ram_high' | 'cpu_temp' | 'schedule' | 'startup';
    value: string | number;
  };
  action: {
    type: 'game_mode' | 'clean_ram' | 'kill_process' | 'notification' | 'power_plan';
    value: string;
  };
  enabled: boolean;
  lastTriggered?: string;
}

export interface ExtensionItem {
  id: string;
  name: string;
  version: string;
  author: string;
  description: string;
  icon: string;
  installed: boolean;
  enabled: boolean;
  permissions: string[];
  category: 'widget' | 'theme' | 'tool' | 'module';
  rating: number;
  downloads: number;
}

export interface AppSettings {
  language: string;
  startWithWindows: boolean;
  minimizeToTray: boolean;
  checkUpdatesOnStartup: boolean;
  hardwareAcceleration: boolean;
  debugMode: boolean;
  nativeBridgeMode: 'tauri' | 'web-simulation';
}
