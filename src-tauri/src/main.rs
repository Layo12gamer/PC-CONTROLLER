#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

use std::{
    fs::{self, File},
    io::{Cursor, Write},
    path::{Component, Path, PathBuf},
};

use percent_encoding::percent_decode_str;
use serde::{Deserialize, Serialize};
use sha2::{Digest, Sha256};
use tauri::{
    http::Response,
    menu::{Menu, MenuItem, PredefinedMenuItem},
    tray::TrayIconBuilder,
    Emitter, Manager, WindowEvent,
};

const UPDATE_MANIFEST_URL: &str = "https://github.com/Layo12gamer/PC-CONTROLLER/releases/latest/download/frontend-update.json";
const MAX_ARCHIVE_BYTES: usize = 150 * 1024 * 1024;
const MAX_EXTRACTED_BYTES: u64 = 300 * 1024 * 1024;
const MAX_ARCHIVE_FILES: usize = 10_000;

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
struct FrontendUpdate {
    version: String,
    archive_url: String,
    sha256: String,
    commit: String,
    notes: String,
}

fn update_root(app: &tauri::AppHandle) -> Result<PathBuf, String> {
    app.path().app_data_dir().map(|path| path.join("frontend")).map_err(|e| e.to_string())
}

fn safe_relative_path(value: &str) -> Result<PathBuf, String> {
    let decoded = percent_decode_str(value).decode_utf8().map_err(|_| "Ruta no válida".to_string())?;
    let mut safe = PathBuf::new();
    for component in Path::new(decoded.trim_start_matches('/')).components() {
        match component {
            Component::Normal(part) => safe.push(part),
            Component::CurDir => {}
            _ => return Err("Ruta bloqueada".into()),
        }
    }
    if safe.as_os_str().is_empty() { safe.push("index.html"); }
    Ok(safe)
}

fn serve_frontend(app: &tauri::AppHandle, request_path: &str) -> Response<Vec<u8>> {
    let not_found = || Response::builder().status(404).body(Vec::new()).unwrap();
    let relative = match safe_relative_path(request_path) { Ok(path) => path, Err(_) => return not_found() };
    let current = match update_root(app) { Ok(path) => path.join("current").join(&relative), Err(_) => return not_found() };
    let fallback = match app.path().resource_dir() {
        Ok(path) => path.join("frontend-fallback").join(&relative),
        Err(_) => return not_found(),
    };
    let selected = if current.is_file() { current } else { fallback };
    match fs::read(&selected) {
        Ok(bytes) => Response::builder()
            .status(200)
            .header("Content-Type", mime_guess::from_path(&selected).first_or_octet_stream().to_string())
            .header("Cache-Control", "no-cache")
            .body(bytes).unwrap(),
        Err(_) => not_found(),
    }
}

#[tauri::command]
async fn check_frontend_update(app: tauri::AppHandle) -> Result<Option<FrontendUpdate>, String> {
    let response = reqwest::Client::new().get(UPDATE_MANIFEST_URL)
        .timeout(std::time::Duration::from_secs(20)).send().await
        .map_err(|e| format!("No se pudo consultar GitHub: {e}"))?;
    if !response.status().is_success() { return Err(format!("GitHub respondió HTTP {}", response.status())); }
    let update: FrontendUpdate = response.json().await.map_err(|e| format!("Manifiesto inválido: {e}"))?;
    let installed_path = update_root(&app)?.join("installed-version.txt");
    let installed = fs::read_to_string(installed_path).unwrap_or_else(|_| app.package_info().version.to_string());
    let current = semver::Version::parse(installed.trim()).map_err(|_| "Versión instalada inválida".to_string())?;
    let latest = semver::Version::parse(&update.version).map_err(|_| "Versión publicada inválida".to_string())?;
    Ok(if latest > current { Some(update) } else { None })
}

#[tauri::command]
async fn install_frontend_update(app: tauri::AppHandle, update: FrontendUpdate) -> Result<(), String> {
    let url = reqwest::Url::parse(&update.archive_url).map_err(|_| "URL del paquete inválida".to_string())?;
    if url.scheme() != "https" || url.host_str() != Some("github.com") {
        return Err("El paquete debe descargarse desde GitHub mediante HTTPS".into());
    }
    let response = reqwest::Client::new().get(url).timeout(std::time::Duration::from_secs(120))
        .send().await.map_err(|e| format!("No se pudo descargar: {e}"))?;
    if !response.status().is_success() { return Err(format!("Descarga fallida: HTTP {}", response.status())); }
    let bytes = response.bytes().await.map_err(|e| e.to_string())?;
    if bytes.len() > MAX_ARCHIVE_BYTES { return Err("Paquete demasiado grande".into()); }
    let actual_hash = hex::encode(Sha256::digest(&bytes));
    if !actual_hash.eq_ignore_ascii_case(&update.sha256) { return Err("La verificación SHA-256 no coincide".into()); }

    let root = update_root(&app)?;
    fs::create_dir_all(&root).map_err(|e| e.to_string())?;
    let staging = root.join("staging");
    let current = root.join("current");
    let previous = root.join("previous");
    if staging.exists() { fs::remove_dir_all(&staging).map_err(|e| e.to_string())?; }
    fs::create_dir_all(&staging).map_err(|e| e.to_string())?;
    let mut archive = zip::ZipArchive::new(Cursor::new(bytes)).map_err(|e| format!("ZIP inválido: {e}"))?;
    if archive.len() > MAX_ARCHIVE_FILES { return Err("Demasiados archivos en el ZIP".into()); }
    let mut extracted = 0_u64;
    for index in 0..archive.len() {
        let mut entry = archive.by_index(index).map_err(|e| e.to_string())?;
        if entry.is_dir() { continue; }
        let relative = entry.enclosed_name().ok_or_else(|| "Ruta insegura dentro del ZIP".to_string())?.to_path_buf();
        if entry.unix_mode().is_some_and(|mode| mode & 0o170000 == 0o120000) {
            return Err("No se permiten enlaces simbólicos en el ZIP".into());
        }
        extracted = extracted.saturating_add(entry.size());
        if extracted > MAX_EXTRACTED_BYTES { return Err("Contenido descomprimido demasiado grande".into()); }
        let destination = staging.join(relative);
        if let Some(parent) = destination.parent() { fs::create_dir_all(parent).map_err(|e| e.to_string())?; }
        let mut output = File::create(destination).map_err(|e| e.to_string())?;
        std::io::copy(&mut entry, &mut output).map_err(|e| e.to_string())?;
        output.flush().map_err(|e| e.to_string())?;
    }
    if !staging.join("index.html").is_file() {
        let _ = fs::remove_dir_all(&staging);
        return Err("El paquete no contiene index.html".into());
    }
    if previous.exists() { fs::remove_dir_all(&previous).map_err(|e| e.to_string())?; }
    if current.exists() { fs::rename(&current, &previous).map_err(|e| e.to_string())?; }
    if let Err(error) = fs::rename(&staging, &current) {
        if previous.exists() && !current.exists() { let _ = fs::rename(&previous, &current); }
        return Err(format!("No se pudo activar la actualización: {error}"));
    }
    fs::write(root.join("installed-version.txt"), update.version).map_err(|e| e.to_string())?;
    Ok(())
}

fn show_main_window(app: &tauri::AppHandle, target: Option<&str>) {
    if let Some(window) = app.get_webview_window("main") {
        if let Some(module) = target { let _ = app.emit("tray:navigate", module); }
        let _ = window.show();
        let _ = window.set_focus();
    }
}

fn main() {
    tauri::Builder::default()
        .register_uri_scheme_protocol("pccontrol", |context, request| {
            serve_frontend(context.app_handle(), request.uri().path())
        })
        .setup(|app| {
            let root = app.path().app_data_dir()?.join("frontend");
            fs::create_dir_all(&root)?;
            let current = root.join("current");
            let previous = root.join("previous");
            if !current.join("index.html").is_file() && previous.join("index.html").is_file() {
                if current.exists() { fs::remove_dir_all(&current)?; }
                fs::rename(previous, current)?;
            }

            let open = MenuItem::with_id(app, "open", "Abrir PC Control Center", true, None::<&str>)?;
            let performance = MenuItem::with_id(app, "performance", "Rendimiento", true, None::<&str>)?;
            let resources = MenuItem::with_id(app, "resources", "Procesos y recursos", true, None::<&str>)?;
            let settings = MenuItem::with_id(app, "settings", "Configuración", true, None::<&str>)?;
            let separator = PredefinedMenuItem::separator(app)?;
            let quit = MenuItem::with_id(app, "quit", "Salir", true, None::<&str>)?;
            let menu = Menu::with_items(app, &[&open, &performance, &resources, &settings, &separator, &quit])?;

            let _tray = TrayIconBuilder::new()
                .icon(app.default_window_icon().expect("default app icon").clone())
                .tooltip("PC Control Center")
                .menu(&menu)
                .show_menu_on_left_click(true)
                .on_menu_event(|app, event| match event.id.as_ref() {
                    "open" => show_main_window(app, Some("dashboard")),
                    "performance" => show_main_window(app, Some("performance")),
                    "resources" => show_main_window(app, Some("process-manager")),
                    "settings" => show_main_window(app, Some("settings")),
                    "quit" => app.exit(0),
                    _ => {}
                })
                .build(app)?;

            Ok(())
        })
        .on_window_event(|window, event| {
            if let WindowEvent::CloseRequested { api, .. } = event {
                api.prevent_close();
                let _ = window.hide();
            }
        })
        .invoke_handler(tauri::generate_handler![check_frontend_update, install_frontend_update])
        .run(tauri::generate_context!())
        .expect("failed to run PC Control Center");
}
