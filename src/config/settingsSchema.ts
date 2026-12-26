export interface SettingOption {
  id: string;
  category:
    | 'appearance'
    | 'interface'
    | 'dashboard'
    | 'widgets'
    | 'navigation'
    | 'notifications'
    | 'updates'
    | 'performance'
    | 'gaming'
    | 'file_explorer'
    | 'media'
    | 'automation'
    | 'security'
    | 'accessibility'
    | 'profiles';
  name: string;
  description: string;
  type: 'toggle' | 'select' | 'slider' | 'color' | 'number' | 'text';
  defaultValue: any;
  options?: { label: string; value: any }[];
  min?: number;
  max?: number;
  step?: number;
}

export interface SettingsCategoryMeta {
  id: SettingOption['category'];
  name: string;
  description: string;
  icon: string;
}

export const SETTINGS_CATEGORIES: SettingsCategoryMeta[] = [
  { id: 'appearance', name: 'Apariencia y temas', description: 'Colores, glassmorphism, tipografía y fondos dinámicos', icon: 'Palette' },
  { id: 'interface', name: 'Interfaz y distribución', description: 'Comportamiento de ventanas, densidad y animaciones', icon: 'Layout' },
  { id: 'dashboard', name: 'Dashboard', description: 'Paneles de monitorización y métricas de sistema', icon: 'LayoutDashboard' },
  { id: 'widgets', name: 'Widgets', description: 'Widgets de escritorio y paneles flotantes', icon: 'LayoutGrid' },
  { id: 'navigation', name: 'Navegación y accesos directos', description: 'Atajos de teclado globales y navegación', icon: 'Command' },
  { id: 'notifications', name: 'Notificaciones y sonidos', description: 'Alertas del sistema y horas de silencio', icon: 'Bell' },
  { id: 'updates', name: 'Actualizaciones', description: 'Canales de actualización y verificación de firmas', icon: 'RefreshCw' },
  { id: 'performance', name: 'Rendimiento de la aplicación', description: 'Planes de energía, caché y optimización de RAM', icon: 'Zap' },
  { id: 'gaming', name: 'Gaming y perfiles', description: 'Optimización de juegos, FPS y prioridad de GPU', icon: 'Gamepad2' },
  { id: 'file_explorer', name: 'Explorador de archivos', description: 'Vistas, miniaturas, papelera e indexación', icon: 'FolderOpen' },
  { id: 'media', name: 'Centro multimedia', description: 'Spotify, ecualizador y controles de reproducción', icon: 'Music' },
  { id: 'automation', name: 'Automatización', description: 'Reglas, disparadores y tareas programadas', icon: 'Sliders' },
  { id: 'security', name: 'Privacidad y seguridad', description: 'PIN, elevación de privilegios y cifrado local', icon: 'Shield' },
  { id: 'accessibility', name: 'Accesibilidad', description: 'Contraste, lectores de pantalla y reducción de movimiento', icon: 'Eye' },
  { id: 'profiles', name: 'Perfiles y respaldos', description: 'Gestión de perfiles e importación/exportación', icon: 'Save' }
];

export const ALL_SETTINGS_SCHEMA: SettingOption[] = [
  // 1. Apariencia y temas (18)
  { id: 'theme_mode', category: 'appearance', name: 'Modo de Tema', description: 'Esquema general de color oscuro o claro.', type: 'select', defaultValue: 'dark', options: [{ label: 'Oscuro Profundo', value: 'dark' }, { label: 'AMOLED', value: 'amoled' }, { label: 'Cyberpunk', value: 'cyberpunk' }, { label: 'Claro', value: 'light' }] },
  { id: 'accent_color', category: 'appearance', name: 'Color de Acento Principal', description: 'Tono principal para botones y elementos activos.', type: 'color', defaultValue: '#3b82f6' },
  { id: 'secondary_accent', category: 'appearance', name: 'Color de Acento Secundario', description: 'Color complementario para gradientes.', type: 'color', defaultValue: '#8b5cf6' },
  { id: 'surface_opacity', category: 'appearance', name: 'Opacidad de Superficies', description: 'Nivel de transparencia en paneles de cristal.', type: 'slider', defaultValue: 0.75, min: 0.4, max: 0.95, step: 0.05 },
  { id: 'blur_intensity', category: 'appearance', name: 'Intensidad de Desenfoque', description: 'Radio de efecto blur en el fondo.', type: 'slider', defaultValue: 24, min: 8, max: 48, step: 4 },
  { id: 'border_glow', category: 'appearance', name: 'Brillo de Bordes', description: 'Intensidad del reflejo sutil en los bordes.', type: 'toggle', defaultValue: true },
  { id: 'border_radius', category: 'appearance', name: 'Radio de Esquinas', description: 'Redondez general de tarjetas y contenedores.', type: 'select', defaultValue: '0.75rem', options: [{ label: 'Redondeado (0.75rem)', value: '0.75rem' }, { label: 'Suave (0.5rem)', value: '0.5rem' }, { label: 'Pronunciado (1rem)', value: '1rem' }, { label: 'Recto (0rem)', value: '0rem' }] },
  { id: 'font_family', category: 'appearance', name: 'Tipografía del Sistema', description: 'Familia de fuente principal en la interfaz.', type: 'select', defaultValue: 'Inter, sans-serif', options: [{ label: 'Inter', value: 'Inter, sans-serif' }, { label: 'JetBrains Mono', value: 'JetBrains Mono, monospace' }, { label: 'SF Pro Display', value: '-apple-system, sans-serif' }] },
  { id: 'font_scale', category: 'appearance', name: 'Escala de Tipografía', description: 'Multiplicador de tamaño de texto.', type: 'slider', defaultValue: 1.0, min: 0.85, max: 1.2, step: 0.05 },
  { id: 'wallpaper_url', category: 'appearance', name: 'Fondo de Pantalla Activo', description: 'URL de imagen para el fondo del workspace.', type: 'text', defaultValue: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1920&auto=format&fit=crop&q=80' },
  { id: 'wallpaper_animation', category: 'appearance', name: 'Animación de Fondo', description: 'Efectos dinámicos en el fondo de escritorio.', type: 'toggle', defaultValue: true },
  { id: 'header_style', category: 'appearance', name: 'Estilo de Encabezado', description: 'Diseño de la barra superior.', type: 'select', defaultValue: 'glass', options: [{ label: 'Vidrio Translúcido', value: 'glass' }, { label: 'Sólido', value: 'solid' }, { label: 'Minimalista', value: 'minimal' }] },
  { id: 'sidebar_style', category: 'appearance', name: 'Estilo de Barra Lateral', description: 'Disposición y anchura del menú de navegación.', type: 'select', defaultValue: 'expanded', options: [{ label: 'Expandido', value: 'expanded' }, { label: 'Compacto', value: 'compact' }, { label: 'Flotante', value: 'floating' }] },
  { id: 'card_shadow', category: 'appearance', name: 'Sombra de Tarjetas', description: 'Profundidad tridimensional en contenedores.', type: 'select', defaultValue: 'deep', options: [{ label: 'Profunda', value: 'deep' }, { label: 'Suave', value: 'soft' }, { label: 'Plana', value: 'flat' }] },
  { id: 'glass_refraction', category: 'appearance', name: 'Refracción de Cristal', description: 'Efecto óptico de luz en bordes superiores.', type: 'toggle', defaultValue: true },
  { id: 'high_contrast_borders', category: 'appearance', name: 'Bordes de Alto Contraste', description: 'Resalta los límites de los paneles.', type: 'toggle', defaultValue: false },
  { id: 'particle_effects', category: 'appearance', name: 'Efectos de Partículas', description: 'Partículas sutiles de fondo en el dashboard.', type: 'toggle', defaultValue: false },
  { id: 'glow_intensity', category: 'appearance', name: 'Intensidad de Resplandor', description: 'Nivel de luz ambiental emitida por elementos activos.', type: 'slider', defaultValue: 0.5, min: 0.0, max: 1.0, step: 0.1 },

  // 2. Interfaz y distribución (16)
  { id: 'compact_mode', category: 'interface', name: 'Modo Compacto', description: 'Reduce el espaciado interno para mostrar más información.', type: 'toggle', defaultValue: false },
  { id: 'show_system_tray', category: 'interface', name: 'Icono en Bandeja del Sistema', description: 'Mantiene la app en la bandeja junto al reloj.', type: 'toggle', defaultValue: true },
  { id: 'minimize_to_tray_close', category: 'interface', name: 'Minimizar al Cerrar', description: 'Cerrar la ventana la envía a la bandeja en segundo plano.', type: 'toggle', defaultValue: true },
  { id: 'animations_enabled', category: 'interface', name: 'Animaciones de Interfaz', description: 'Activa transiciones fluidas en la aplicación.', type: 'toggle', defaultValue: true },
  { id: 'transition_speed', category: 'interface', name: 'Velocidad de Transiciones', description: 'Duración de las animaciones en milisegundos.', type: 'number', defaultValue: 300, min: 100, max: 800, step: 50 },
  { id: 'window_translucency', category: 'interface', name: 'Translucidez Nativa (Tauri)', description: 'Permite transparencia real de ventana en Windows.', type: 'toggle', defaultValue: true },
  { id: 'start_maximized', category: 'interface', name: 'Iniciar Maximizado', description: 'La app abre en pantalla completa al arrancar.', type: 'toggle', defaultValue: false },
  { id: 'remember_window_pos', category: 'interface', name: 'Recordar Posición de Ventana', description: 'Restaura la última ubicación en el monitor.', type: 'toggle', defaultValue: true },
  { id: 'show_breadcrumbs', category: 'interface', name: 'Mostrar Rutas de Navegación', description: 'Migas de pan en módulos profundos.', type: 'toggle', defaultValue: true },
  { id: 'tooltip_delay', category: 'interface', name: 'Retardo de Tooltips', description: 'Milisegundos antes de mostrar descripciones flotantes.', type: 'number', defaultValue: 400, min: 100, max: 1000, step: 100 },
  { id: 'context_menu_style', category: 'interface', name: 'Estilo de Menú Contextual', description: 'Apariencia de menús al hacer clic derecho.', type: 'select', defaultValue: 'fluent', options: [{ label: 'Fluent Windows 11', value: 'fluent' }, { label: 'Minimalista', value: 'minimal' }, { label: 'Glass', value: 'glass' }] },
  { id: 'rounded_corners_style', category: 'interface', name: 'Esquinas de Ventana', description: 'Curvatura en las esquinas de la ventana principal.', type: 'select', defaultValue: 'rounded', options: [{ label: 'Redondeadas Windows 11', value: 'rounded' }, { label: 'Rectas', value: 'sharp' }] },
  { id: 'scrollbar_style', category: 'interface', name: 'Estilo de Barras de Desplazamiento', description: 'Grosor y visibilidad del scroll.', type: 'select', defaultValue: 'thin', options: [{ label: 'Delgado translúcido', value: 'thin' }, { label: 'Clásico', value: 'classic' }, { label: 'Oculto automático', value: 'auto' }] },
  { id: 'status_bar_visibility', category: 'interface', name: 'Barra de Estado Inferior', description: 'Muestra latencia de puente y estado de memoria.', type: 'toggle', defaultValue: true },
  { id: 'dock_alignment', category: 'interface', name: 'Alineación de Controles', description: 'Disposición de botones principales.', type: 'select', defaultValue: 'left', options: [{ label: 'Izquierda', value: 'left' }, { label: 'Centro', value: 'center' }] },
  { id: 'developer_mode', category: 'interface', name: 'Modo Desarrollador', description: 'Habilita registros de consola y depuración avanzada.', type: 'toggle', defaultValue: false },

  // 3. Dashboard (12)
  { id: 'default_dashboard_tab', category: 'dashboard', name: 'Pestaña de Inicio Predeterminada', description: 'Módulo que se abre al iniciar la aplicación.', type: 'select', defaultValue: 'dashboard', options: [{ label: 'Dashboard', value: 'dashboard' }, { label: 'Performance', value: 'performance' }, { label: 'Gaming', value: 'gaming' }] },
  { id: 'cpu_widget_style', category: 'dashboard', name: 'Estilo de Widget CPU', description: 'Formato visual para las estadísticas de procesador.', type: 'select', defaultValue: 'radial', options: [{ label: 'Radial / Anillo', value: 'radial' }, { label: 'Gráfico de líneas', value: 'line' }, { label: 'Barra compacta', value: 'bar' }] },
  { id: 'ram_widget_style', category: 'dashboard', name: 'Estilo de Widget RAM', description: 'Formato visual para el consumo de memoria.', type: 'select', defaultValue: 'radial', options: [{ label: 'Radial / Anillo', value: 'radial' }, { label: 'Gráfico', value: 'line' }, { label: 'Barra', value: 'bar' }] },
  { id: 'gpu_widget_style', category: 'dashboard', name: 'Estilo de Widget GPU', description: 'Formato visual para tarjeta gráfica.', type: 'select', defaultValue: 'radial', options: [{ label: 'Radial / Anillo', value: 'radial' }, { label: 'Gráfico', value: 'line' }, { label: 'Barra', value: 'bar' }] },
  { id: 'storage_widget_style', category: 'dashboard', name: 'Estilo de Widget Almacenamiento', description: 'Visualización de discos y particiones.', type: 'select', defaultValue: 'radial', options: [{ label: 'Radial / Anillo', value: 'radial' }, { label: 'Barras de unidades', value: 'bars' }] },
  { id: 'network_widget_style', category: 'dashboard', name: 'Estilo de Widget Red', description: 'Monitorización de velocidad de red.', type: 'select', defaultValue: 'line', options: [{ label: 'Gráfico de flujo', value: 'line' }, { label: 'Valores numéricos', value: 'numeric' }] },
  { id: 'stats_refresh_interval', category: 'dashboard', name: 'Frecuencia de Actualización (ms)', description: 'Intervalo de sondeo de hardware.', type: 'number', defaultValue: 3000, min: 1000, max: 10000, step: 500 },
  { id: 'show_quick_actions', category: 'dashboard', name: 'Mostrar Acciones Rápidas', description: 'Botones de acceso directo en la parte superior.', type: 'toggle', defaultValue: true },
  { id: 'show_health_status', category: 'dashboard', name: 'Estado de Salud del PC', description: 'Resumen de seguridad y estabilidad en el inicio.', type: 'toggle', defaultValue: true },
  { id: 'show_active_games_banner', category: 'dashboard', name: 'Banner de Juegos Activos', description: 'Aviso flotante cuando se detecta un juego ejecutándose.', type: 'toggle', defaultValue: true },
  { id: 'auto_refresh_stats', category: 'dashboard', name: 'Auto-refrescar Estadísticas', description: 'Pausa el sondeo cuando la ventana está minimizada.', type: 'toggle', defaultValue: true },
  { id: 'cpu_temp_alert_threshold', category: 'dashboard', name: 'Umbral de Alerta Térmica CPU (°C)', description: 'Temperatura para disparar aviso de temperatura alta.', type: 'number', defaultValue: 85, min: 60, max: 100, step: 5 },

  // 4. Widgets (12)
  { id: 'widgets_snap_grid', category: 'widgets', name: 'Ajustar a Cuadrícula', description: 'Alinea los widgets automáticamente al moverlos.', type: 'toggle', defaultValue: true },
  { id: 'widgets_grid_size', category: 'widgets', name: 'Tamaño de Cuadrícula (px)', description: 'Resolución de separación para el ajuste.', type: 'number', defaultValue: 20, min: 10, max: 50, step: 5 },
  { id: 'floating_widgets_enabled', category: 'widgets', name: 'Widgets Flotantes en Escritorio', description: 'Permite mostrar widgets fuera de la app principal.', type: 'toggle', defaultValue: true },
  { id: 'widgets_opacity', category: 'widgets', name: 'Opacidad de Widgets', description: 'Transparencia de los paneles flotantes.', type: 'slider', defaultValue: 0.85, min: 0.4, max: 1.0, step: 0.05 },
  { id: 'widgets_blur', category: 'widgets', name: 'Desenfoque de Widgets', description: 'Efecto cristal en widgets de escritorio.', type: 'slider', defaultValue: 20, min: 0, max: 40, step: 4 },
  { id: 'lock_widget_positions', category: 'widgets', name: 'Bloquear Posición de Widgets', description: 'Evita movimientos accidentales al hacer clic.', type: 'toggle', defaultValue: false },
  { id: 'auto_hide_widgets_gaming', category: 'widgets', name: 'Ocultar Widgets al Jugar', description: 'Pausa o esconde los widgets flotantes en pantalla completa.', type: 'toggle', defaultValue: true },
  { id: 'show_clock_widget', category: 'widgets', name: 'Widget de Reloj y Clima', description: 'Habilita el widget horario.', type: 'toggle', defaultValue: true },
  { id: 'show_weather_widget', category: 'widgets', name: 'Widget de Clima Local', description: 'Muestra temperatura exterior en widgets.', type: 'toggle', defaultValue: true },
  { id: 'show_spotify_widget', category: 'widgets', name: 'Widget Mini de Spotify', description: 'Reproductor flotante rápido.', type: 'toggle', defaultValue: true },
  { id: 'show_notes_widget', category: 'widgets', name: 'Widget de Notas Rápidas', description: 'Bloc de notas adhesivas en escritorio.', type: 'toggle', defaultValue: true },
  { id: 'widgets_border_style', category: 'widgets', name: 'Borde de Widgets', description: 'Estilo de contorno para widgets.', type: 'select', defaultValue: 'subtle', options: [{ label: 'Sutil', value: 'subtle' }, { label: 'Brillante', value: 'glow' }, { label: 'Sin borde', value: 'none' }] },

  // 5. Navegación y accesos directos (10)
  { id: 'shortcut_command_palette', category: 'navigation', name: 'Atajo Paleta de Comandos', description: 'Combinación para abrir el buscador global.', type: 'text', defaultValue: 'Ctrl+K' },
  { id: 'shortcut_screenshot', category: 'navigation', name: 'Atajo Captura Rápida', description: 'Combinación para capturar pantalla.', type: 'text', defaultValue: 'Alt+Shift+S' },
  { id: 'shortcut_color_picker', category: 'navigation', name: 'Atajo Selector de Color', description: 'Combinación para activar el cuentagotas.', type: 'text', defaultValue: 'Alt+C' },
  { id: 'shortcut_quick_launch', category: 'navigation', name: 'Atajo Lanzador', description: 'Combinación para abrir herramientas.', type: 'text', defaultValue: 'Ctrl+Space' },
  { id: 'sidebar_collapse_behavior', category: 'navigation', name: 'Comportamiento de Plegado', description: 'Modo al contraer la barra lateral.', type: 'select', defaultValue: 'icons', options: [{ label: 'Solo iconos', value: 'icons' }, { label: 'Ocultar completamente', value: 'hidden' }] },
  { id: 'remember_last_module', category: 'navigation', name: 'Recordar Último Módulo', description: 'Abre el último módulo visitado al reiniciar.', type: 'toggle', defaultValue: true },
  { id: 'show_module_icons', category: 'navigation', name: 'Mostrar Iconos en Navegación', description: 'Iconografía en la lista de módulos.', type: 'toggle', defaultValue: true },
  { id: 'keyboard_navigation', category: 'navigation', name: 'Navegación por Teclado', description: 'Permite usar Tab y flechas en toda la app.', type: 'toggle', defaultValue: true },
  { id: 'breadcrumb_navigation', category: 'navigation', name: 'Rutas Clickables', description: 'Navega rápidamente por niveles de carpetas.', type: 'toggle', defaultValue: true },
  { id: 'quick_switch_animation', category: 'navigation', name: 'Animación de Cambio Rápido', description: 'Efecto visual al alternar módulos.', type: 'toggle', defaultValue: true },

  // 6. Notificaciones y sonidos (8)
  { id: 'sound_enabled', category: 'notifications', name: 'Efectos de Sonido', description: 'Reproduce sutiles clics y avisos de sistema.', type: 'toggle', defaultValue: false },
  { id: 'notification_position', category: 'notifications', name: 'Posición de Notificaciones', description: 'Esquina de aparición de toasts.', type: 'select', defaultValue: 'bottom-right', options: [{ label: 'Inferior Derecha', value: 'bottom-right' }, { label: 'Superior Derecha', value: 'top-right' }, { label: 'Inferior Izquierda', value: 'bottom-left' }] },
  { id: 'notification_duration', category: 'notifications', name: 'Duración de Notificaciones (s)', description: 'Tiempo en pantalla de los avisos.', type: 'number', defaultValue: 4, min: 2, max: 10, step: 1 },
  { id: 'show_hardware_alerts', category: 'notifications', name: 'Alertas de Hardware', description: 'Notifica sobre temperaturas o picos de RAM.', type: 'toggle', defaultValue: true },
  { id: 'show_game_launch_alerts', category: 'notifications', name: 'Avisos de Modo Gaming', description: 'Informa cuando se optimiza un juego.', type: 'toggle', defaultValue: true },
  { id: 'show_update_alerts', category: 'notifications', name: 'Avisos de Actualización', description: 'Notifica la disponibilidad de nuevas versiones.', type: 'toggle', defaultValue: true },
  { id: 'quiet_hours_start', category: 'notifications', name: 'Inicio Horas de Silencio', description: 'Hora de desactivar sonidos y avisos no críticos.', type: 'text', defaultValue: '22:00' },
  { id: 'quiet_hours_end', category: 'notifications', name: 'Fin Horas de Silencio', description: 'Hora de reanudación normal.', type: 'text', defaultValue: '08:00' },

  // 7. Actualizaciones (8)
  { id: 'check_updates_startup', category: 'updates', name: 'Verificar Actualizaciones al Iniciar', description: 'Busca nuevas versiones en GitHub al arrancar.', type: 'toggle', defaultValue: true },
  { id: 'auto_download_updates', category: 'updates', name: 'Descarga Automática de Paquetes', description: 'Descarga actualizaciones en segundo plano.', type: 'toggle', defaultValue: false },
  { id: 'verify_signatures', category: 'updates', name: 'Verificación de Firmas Digitales', description: 'Garantiza la autenticidad de los binarios Tauri.', type: 'toggle', defaultValue: true },
  { id: 'update_channel', category: 'updates', name: 'Canal de Actualización', description: 'Selecciona la estabilidad de las versiones.', type: 'select', defaultValue: 'stable', options: [{ label: 'Estable (Stable)', value: 'stable' }, { label: 'Beta / Prelanzamiento', value: 'beta' }] },
  { id: 'notify_security_patches', category: 'updates', name: 'Avisos de Parches de Seguridad', description: 'Prioridad máxima para actualizaciones críticas.', type: 'toggle', defaultValue: true },
  { id: 'allow_telemetry_errors', category: 'updates', name: 'Reporte Anónimo de Errores', description: 'Ayuda a mejorar la estabilidad enviando crash logs.', type: 'toggle', defaultValue: false },
  { id: 'background_check_interval', category: 'updates', name: 'Intervalo de Verificación (horas)', description: 'Cada cuántas horas buscar actualizaciones.', type: 'number', defaultValue: 24, min: 6, max: 72, step: 6 },
  { id: 'update_download_speed_limit', category: 'updates', name: 'Límite de Ancho de Banda (MB/s)', description: 'Restricción de descarga para actualizaciones.', type: 'number', defaultValue: 10, min: 1, max: 100, step: 5 },

  // 8. Rendimiento de la aplicación (10)
  { id: 'default_power_plan', category: 'performance', name: 'Plan de Energía Predeterminado', description: 'Esquema aplicado al iniciar la app.', type: 'select', defaultValue: 'ultimate', options: [{ label: 'Ultimate Performance', value: 'ultimate' }, { label: 'Balanceado', value: 'balanced' }, { label: 'Ahorro (Eco)', value: 'eco' }] },
  { id: 'bg_app_suspension', category: 'performance', name: 'Suspensión de Apps en Segundo Plano', description: 'Congela procesos inactivos para liberar CPU.', type: 'toggle', defaultValue: true },
  { id: 'gpu_priority_scheduling', category: 'performance', name: 'Programación de GPU Acelerada', description: 'Prioriza renderizado en juegos.', type: 'toggle', defaultValue: true },
  { id: 'ram_auto_cleanup_threshold', category: 'performance', name: 'Umbral Auto-limpieza RAM (%)', description: 'Libera memoria cuando se supera este porcentaje.', type: 'number', defaultValue: 85, min: 70, max: 95, step: 5 },
  { id: 'cpu_thread_affinity', category: 'performance', name: 'Afinidad de Hilos de CPU', description: 'Optimización de núcleos lógicos.', type: 'select', defaultValue: 'all', options: [{ label: 'Todos los núcleos', value: 'all' }, { label: 'Solo Performance Cores', value: 'p-cores' }] },
  { id: 'disk_cache_size', category: 'performance', name: 'Tamaño de Caché de Disco (MB)', description: 'Espacio reservado para operaciones rápidas.', type: 'number', defaultValue: 512, min: 128, max: 2048, step: 128 },
  { id: 'memory_compression', category: 'performance', name: 'Compresión de Memoria', description: 'Reduce huella de RAM en procesos residentes.', type: 'toggle', defaultValue: true },
  { id: 'app_hardware_acceleration', category: 'performance', name: 'Aceleración por Hardware en Interfaz', description: 'Usa la GPU para renderizar la UI webview.', type: 'toggle', defaultValue: true },
  { id: 'low_power_battery_mode', category: 'performance', name: 'Modo Bajo Consumo con Batería', description: 'Reduce frecuencia de sondeo en portátiles.', type: 'toggle', defaultValue: true },
  { id: 'telemetry_level', category: 'performance', name: 'Nivel de Diagnóstico Interno', description: 'Cantidad de registros guardados en búfer.', type: 'select', defaultValue: 'standard', options: [{ label: 'Estándar', value: 'standard' }, { label: 'Detallado (Verbose)', value: 'verbose' }, { label: 'Mínimo', value: 'minimal' }] },

  // 9. Gaming y perfiles (10)
  { id: 'auto_detect_games', category: 'gaming', name: 'Detección Automática de Juegos', description: 'Escanea Steam, Epic Games y carpetas comunes.', type: 'toggle', defaultValue: true },
  { id: 'game_mode_auto_activate', category: 'gaming', name: 'Activar Modo Gaming Automático', description: 'Aplica perfil de alto rendimiento al arrancar un juego.', type: 'toggle', defaultValue: true },
  { id: 'fps_overlay_enabled', category: 'gaming', name: 'Contador de FPS en Pantalla', description: 'Overlay ligero en juegos.', type: 'toggle', defaultValue: false },
  { id: 'default_fps_limit', category: 'gaming', name: 'Límite de FPS Predeterminado', description: 'Tasa máxima de cuadros por segundo.', type: 'select', defaultValue: '144', options: [{ label: '60 FPS', value: '60' }, { label: '120 FPS', value: '120' }, { label: '144 FPS', value: '144' }, { label: 'Ilimitado', value: 'unlimited' }] },
  { id: 'resolution_scale_default', category: 'gaming', name: 'Escala de Resolución Predeterminada', description: 'Porcentaje de renderizado inicial.', type: 'number', defaultValue: 100, min: 50, max: 100, step: 5 },
  { id: 'screen_tearing_prevention', category: 'gaming', name: 'Prevención de Desgarro (VSync Global)', description: 'Sincronización vertical forzada.', type: 'select', defaultValue: 'adaptive', options: [{ label: 'Adaptativo', value: 'adaptive' }, { label: 'Activado', value: 'on' }, { label: 'Desactivado', value: 'off' }] },
  { id: 'priority_background_pause', category: 'gaming', name: 'Pausa de Descargas en Segundo Plano', description: 'Pausa actualizaciones de Steam/Epic al entrar a un juego.', type: 'toggle', defaultValue: true },
  { id: 'nvidia_reflex_mode', category: 'gaming', name: 'NVIDIA Reflex Low Latency', description: 'Reduce la latencia de entrada en juegos compatibles.', type: 'select', defaultValue: 'enabled', options: [{ label: 'Activado + Boost', value: 'boost' }, { label: 'Activado', value: 'enabled' }, { label: 'Desactivado', value: 'disabled' }] },
  { id: 'game_audio_boost', category: 'gaming', name: 'Realce de Audio en Juegos', description: 'Claridad en pasos y efectos direccionales.', type: 'toggle', defaultValue: false },
  { id: 'auto_backup_game_saves', category: 'gaming', name: 'Respaldo Automático de Partidas', description: 'Copia partidas guardadas a la nube o carpeta segura.', type: 'toggle', defaultValue: true },

  // 10. Explorador de archivos (10)
  { id: 'show_hidden_files', category: 'file_explorer', name: 'Mostrar Archivos Ocultos de Windows', description: 'Visualiza carpetas de sistema y archivos protegidos.', type: 'toggle', defaultValue: false },
  { id: 'default_view_mode', category: 'file_explorer', name: 'Vista Predeterminada', description: 'Formato de visualización de elementos.', type: 'select', defaultValue: 'grid', options: [{ label: 'Cuadrícula (Grid)', value: 'grid' }, { label: 'Lista detallada', value: 'list' }] },
  { id: 'thumbnail_generation', category: 'file_explorer', name: 'Generación de Miniaturas', description: 'Previsualización de imágenes y vídeos.', type: 'toggle', defaultValue: true },
  { id: 'default_sort_order', category: 'file_explorer', name: 'Orden Predeterminado', description: 'Criterio de clasificación inicial.', type: 'select', defaultValue: 'name', options: [{ label: 'Por Nombre', value: 'name' }, { label: 'Por Fecha de Modificación', value: 'date' }, { label: 'Por Tamaño', value: 'size' }] },
  { id: 'auto_organize_downloads', category: 'file_explorer', name: 'Organización Automática de Descargas', description: 'Agrupa archivos nuevos por categoría.', type: 'toggle', defaultValue: false },
  { id: 'trash_bin_retention_days', category: 'file_explorer', name: 'Retención de Papelera (días)', description: 'Tiempo antes de borrado definitivo.', type: 'number', defaultValue: 30, min: 7, max: 90, step: 7 },
  { id: 'duplicate_scan_sensitivity', category: 'file_explorer', name: 'Sensibilidad de Búsqueda de Duplicados', description: 'Método de comparación de archivos.', type: 'select', defaultValue: 'hash', options: [{ label: 'Hash MD5 exacto', value: 'hash' }, { label: 'Nombre y tamaño', value: 'name_size' }] },
  { id: 'preview_pane_enabled', category: 'file_explorer', name: 'Panel de Previsualización Lateral', description: 'Muestra metadatos y visor rápido.', type: 'toggle', defaultValue: true },
  { id: 'remember_folder_history', category: 'file_explorer', name: 'Recordar Historial de Carpetas', description: 'Mantiene rutas recientes al reiniciar.', type: 'toggle', defaultValue: true },
  { id: 'quick_search_indexing', category: 'file_explorer', name: 'Indexación Rápida de Archivos', description: 'Búsqueda instantánea en discos seleccionados.', type: 'toggle', defaultValue: true },

  // 11. Centro multimedia (8)
  { id: 'spotify_auto_connect', category: 'media', name: 'Autoconexión con Spotify', description: 'Vincula la sesión al abrir el Music Center.', type: 'toggle', defaultValue: true },
  { id: 'default_music_volume', category: 'media', name: 'Volumen Predeterminado (%)', description: 'Nivel de audio al iniciar la aplicación.', type: 'slider', defaultValue: 80, min: 0, max: 100, step: 5 },
  { id: 'audio_crossfade_seconds', category: 'media', name: 'Fundido de Canciones (Crossfade)', description: 'Segundos de transición entre pistas.', type: 'number', defaultValue: 3, min: 0, max: 12, step: 1 },
  { id: 'hardware_media_keys', category: 'media', name: 'Teclas Multimedia Globales', description: 'Usa Play/Pause/Skip del teclado en todo Windows.', type: 'toggle', defaultValue: true },
  { id: 'lyrics_display_mode', category: 'media', name: 'Modo de Visualización de Letras', description: 'Sincronización de letras en tiempo real.', type: 'select', defaultValue: 'card', options: [{ label: 'Tarjeta flotante', value: 'card' }, { label: 'Pantalla completa', value: 'fullscreen' }, { label: 'Desactivado', value: 'off' }] },
  { id: 'audio_equalizer_preset', category: 'media', name: 'Ecualizador Predeterminado', description: 'Perfil de frecuencias de audio.', type: 'select', defaultValue: 'flat', options: [{ label: 'Plano (Flat)', value: 'flat' }, { label: 'Realce de Graves (Bass Boost)', value: 'bass' }, { label: 'Electrónica / Gaming', value: 'electronic' }, { label: 'Voz / Podcast', value: 'voice' }] },
  { id: 'background_visualization', category: 'media', name: 'Visualizador de Audio en Fondo', description: 'Ondas reactivas al ritmo de la música.', type: 'toggle', defaultValue: true },
  { id: 'high_quality_streaming', category: 'media', name: 'Streaming de Alta Calidad (Ogg 320kbps)', description: 'Calidad máxima de audio en Spotify.', type: 'toggle', defaultValue: true },

  // 12. Automatización (8)
  { id: 'automation_engine_enabled', category: 'automation', name: 'Motor de Automatización Activo', description: 'Ejecuta reglas en segundo plano.', type: 'toggle', defaultValue: true },
  { id: 'execute_rules_startup', category: 'automation', name: 'Ejecutar Reglas al Arrancar', description: 'Aplica automatizaciones de inicio.', type: 'toggle', defaultValue: true },
  { id: 'notify_rule_trigger', category: 'automation', name: 'Notificar al Disparar Regla', description: 'Muestra aviso cuando una automatización actúa.', type: 'toggle', defaultValue: true },
  { id: 'log_automation_history', category: 'automation', name: 'Guardar Historial de Automatizaciones', description: 'Registra eventos en el log de auditoría.', type: 'toggle', defaultValue: true },
  { id: 'max_concurrent_rules', category: 'automation', name: 'Máximo de Reglas Concurrentes', description: 'Límite de tareas simultáneas.', type: 'number', defaultValue: 5, min: 1, max: 20, step: 1 },
  { id: 'sleep_prevention_trigger', category: 'automation', name: 'Evitar Suspensión Automática', description: 'Impide que el PC repose durante render o juegos.', type: 'toggle', defaultValue: true },
  { id: 'battery_saver_trigger', category: 'automation', name: 'Disparador de Ahorro por Batería', description: 'Activa modo eco al bajar del 20% en portátil.', type: 'toggle', defaultValue: true },
  { id: 'idle_timeout_action', category: 'automation', name: 'Acción por Inactividad Prolongada', description: 'Qué hacer tras 60 minutos sin uso.', type: 'select', defaultValue: 'none', options: [{ label: 'Ninguna', value: 'none' }, { label: 'Liberar memoria RAM', value: 'clean_ram' }, { label: 'Reducir brillo y suspender widgets', value: 'eco_widgets' }] },

  // 13. Privacidad y seguridad (8)
  { id: 'pin_protection_enabled', category: 'security', name: 'Protección por PIN de Acceso', description: 'Solicita código al abrir configuración avanzada.', type: 'toggle', defaultValue: false },
  { id: 'require_admin_elevation', category: 'security', name: 'Elevación de Permisos Just-in-Time', description: 'Pide privilegios UAC solo al modificar servicios críticos.', type: 'toggle', defaultValue: true },
  { id: 'secure_clipboard_clearing', category: 'security', name: 'Limpieza Segura de Portapapeles', description: 'Elimina datos sensibles del portapapeles tras 1 hora.', type: 'toggle', defaultValue: false },
  { id: 'audit_log_retention_days', category: 'security', name: 'Retención de Logs de Auditoría (días)', description: 'Tiempo de almacenamiento de registros.', type: 'number', defaultValue: 14, min: 3, max: 60, step: 7 },
  { id: 'firewall_monitoring', category: 'security', name: 'Monitorización de Firewall en Vivo', description: 'Alerta sobre puertos o conexiones extrañas.', type: 'toggle', defaultValue: true },
  { id: 'background_service_sandbox', category: 'security', name: 'Aislamiento de Extensiones (Sandbox)', description: 'Impide que plugins accedan al kernel sin permiso.', type: 'toggle', defaultValue: true },
  { id: 'block_suspicious_telemetry', category: 'security', name: 'Bloqueo de Telemetría No Deseada', description: 'Filtra rastreadores en segundo plano de Windows.', type: 'toggle', defaultValue: true },
  { id: 'encrypted_local_storage', category: 'security', name: 'Cifrado Local de Base de Datos SQLite', description: 'Protege las preferencias guardadas en disco.', type: 'toggle', defaultValue: true },

  // 14. Accesibilidad (10)
  { id: 'high_contrast_mode', category: 'accessibility', name: 'Modo de Alto Contraste', description: 'Aumenta la visibilidad de textos y bordes.', type: 'toggle', defaultValue: false },
  { id: 'screen_reader_optimization', category: 'accessibility', name: 'Optimización para Lectores de Pantalla', description: 'Etiquetas ARIA enriquecidas en controles.', type: 'toggle', defaultValue: true },
  { id: 'reduced_motion', category: 'accessibility', name: 'Reducir Movimiento (Motion Reduction)', description: 'Desactiva animaciones flotantes y aceleraciones.', type: 'toggle', defaultValue: false },
  { id: 'large_focus_rings', category: 'accessibility', name: 'Anillos de Foco Grandes', description: 'Destaca con claridad el elemento seleccionado por teclado.', type: 'toggle', defaultValue: true },
  { id: 'audio_cues_enabled', category: 'accessibility', name: 'Avisos Sonoros de Accesibilidad', description: 'Pitidos cortos al completar acciones.', type: 'toggle', defaultValue: false },
  { id: 'font_weight_boost', category: 'accessibility', name: 'Realce de Grosor de Fuente', description: 'Usa fuentes semi-negritas para mayor legibilidad.', type: 'toggle', defaultValue: false },
  { id: 'color_blind_correction', category: 'accessibility', name: 'Corrección para Daltonismo', description: 'Ajusta paleta de colores en gráficos y estados.', type: 'select', defaultValue: 'none', options: [{ label: 'Ninguna', value: 'none' }, { label: 'Protanopia', value: 'protanopia' }, { label: 'Deuteranopia', value: 'deuteranopia' }, { label: 'Tritanopia', value: 'tritanopia' }] },
  { id: 'cursor_size_multiplier', category: 'accessibility', name: 'Multiplicador de Tamaño de Cursor', description: 'Amplía el puntero dentro de la app.', type: 'select', defaultValue: '1x', options: [{ label: 'Normal (1x)', value: '1x' }, { label: 'Grande (1.5x)', value: '1.5x' }, { label: 'Extra Grande (2x)', value: '2x' }] },
  { id: 'tooltip_persistence', category: 'accessibility', name: 'Persistencia de Tooltips', description: 'Mantiene descripciones hasta mover el ratón.', type: 'toggle', defaultValue: false },
  { id: 'keyboard_focus_highlight', category: 'accessibility', name: 'Resaltado de Foco Activo', description: 'Borde brillante en el elemento interactivo actual.', type: 'toggle', defaultValue: true },

  // 15. Perfiles, importación y copias de configuración (8)
  { id: 'active_profile_id', category: 'profiles', name: 'Perfil Activo Actual', description: 'Identificador del conjunto de ajustes aplicado.', type: 'select', defaultValue: 'default', options: [{ label: 'Predeterminado (Default)', value: 'default' }, { label: 'Gaming Extremo', value: 'gaming' }, { label: 'Productividad Silenciosa', value: 'productivity' }] },
  { id: 'auto_save_profile_changes', category: 'profiles', name: 'Guardado Automático en Perfil', description: 'Actualiza el perfil al cambiar cualquier ajuste.', type: 'toggle', defaultValue: true },
  { id: 'cloud_sync_profiles', category: 'profiles', name: 'Sincronización en la Nube de Perfiles', description: 'Guarda copias de seguridad en GitHub / Cloud.', type: 'toggle', defaultValue: false },
  { id: 'export_format_json', category: 'profiles', name: 'Formato de Exportación', description: 'Estructura para ficheros de configuración.', type: 'select', defaultValue: 'json', options: [{ label: 'JSON Estándar', value: 'json' }, { label: 'YAML Comprimido', value: 'yaml' }] },
  { id: 'import_validation_strict', category: 'profiles', name: 'Validación Estricta al Importar', description: 'Rechaza ficheros con esquemas corruptos o desconocidos.', type: 'toggle', defaultValue: true },
  { id: 'backup_frequency_days', category: 'profiles', name: 'Frecuencia de Respaldo Local (días)', description: 'Copia automática de seguridad de ajustes.', type: 'number', defaultValue: 7, min: 1, max: 30, step: 1 },
  { id: 'max_recent_backups', category: 'profiles', name: 'Máximo de Copias de Respaldo', description: 'Número de ficheros de respaldo retenidos.', type: 'number', defaultValue: 5, min: 1, max: 20, step: 1 },
  { id: 'profile_encryption', category: 'profiles', name: 'Cifrado de Ficheros de Perfil', description: 'Protege las exportaciones con contraseña opcional.', type: 'toggle', defaultValue: false }
];
