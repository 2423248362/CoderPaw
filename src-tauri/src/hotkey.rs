use tauri::{AppHandle, Emitter, Manager};
use tauri_plugin_global_shortcut::{Code, GlobalShortcutExt, Modifiers, Shortcut};

pub fn register_shortcuts(app: &AppHandle) -> Result<(), String> {
    let shortcut = Shortcut::new(Some(Modifiers::ALT), Code::Space);

    app.global_shortcut()
        .on_shortcut(shortcut, |app, _shortcut, _event| {
            log::info!("Alt+Space shortcut triggered");
            if let Some(window) = app.get_webview_window("main") {
                let _ = window.emit("toggle-panel", ());
            }
        })
        .map_err(|e| format!("Failed to register shortcut: {}", e))?;

    log::info!("Global shortcuts registered");
    Ok(())
}
