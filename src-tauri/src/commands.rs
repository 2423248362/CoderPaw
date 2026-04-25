use serde::{Deserialize, Serialize};

#[derive(Debug, Serialize, Deserialize)]
pub struct PetPosition {
    pub x: f64,
    pub y: f64,
}

#[tauri::command]
pub fn greet(name: &str) -> String {
    format!("Hello, {}! Welcome to CoderPet!", name)
}

#[tauri::command]
pub fn capture_screen() -> Result<String, String> {
    let capture = crate::perception::capture_screen()?;
    serde_json::to_string(&capture).map_err(|e| format!("JSON error: {}", e))
}

#[tauri::command]
pub fn get_active_window() -> Result<String, String> {
    let window = crate::perception::get_active_window()?;
    serde_json::to_string(&window).map_err(|e| format!("JSON error: {}", e))
}

#[tauri::command]
pub fn save_pet_position(x: f64, y: f64) -> Result<(), String> {
    let conn = crate::db::get_connection()?;
    conn.execute(
        "UPDATE pet_state SET position_x = ?, position_y = ?, updated_at = datetime('now') WHERE id = 1",
        rusqlite::params![x, y],
    )
    .map_err(|e| format!("Update failed: {}", e))?;
    log::info!("Pet position saved: ({}, {})", x, y);
    Ok(())
}

#[tauri::command]
pub fn load_pet_position() -> Result<PetPosition, String> {
    let conn = crate::db::get_connection()?;
    let result = conn.query_row(
        "SELECT position_x, position_y FROM pet_state WHERE id = 1",
        [],
        |row| Ok(PetPosition { x: row.get(0)?, y: row.get(1)? }),
    )
    .map_err(|e| format!("Query failed: {}", e))?;
    Ok(result)
}

#[tauri::command]
pub fn get_db_path() -> String {
    crate::db::get_db_path().to_string_lossy().to_string()
}
