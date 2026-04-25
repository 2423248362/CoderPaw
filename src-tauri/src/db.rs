use rusqlite::{Connection, Result};
use std::fs;
use std::path::PathBuf;

static DB_PATH: std::sync::OnceLock<std::sync::Mutex<PathBuf>> = std::sync::OnceLock::new();

pub fn get_data_dir() -> PathBuf {
    dirs::data_local_dir()
        .unwrap_or_else(|| PathBuf::from("."))
        .join("CoderPet")
}

pub fn get_db_path() -> PathBuf {
    get_data_dir().join("coderpet.db")
}

pub fn init_database() -> Result<Connection, String> {
    let db_path = get_db_path();

    if let Some(parent) = db_path.parent() {
        fs::create_dir_all(parent).map_err(|e| format!("Failed to create data dir: {}", e))?;
    }

    let conn = Connection::open(&db_path)
        .map_err(|e| format!("Failed to open database: {}", e))?;

    run_migrations(&conn)?;

    DB_PATH
        .set(std::sync::Mutex::new(db_path.clone()))
        .ok();

    Ok(conn)
}

pub fn get_connection() -> Result<Connection, String> {
    let path = DB_PATH
        .get()
        .ok_or("Database not initialized")?
        .lock()
        .map_err(|e| format!("Lock error: {}", e))?;
    Connection::open(&*path).map_err(|e| format!("Open error: {}", e))
}

fn run_migrations(conn: &Connection) -> Result<(), String> {
    conn.execute_batch(
        r#"
        CREATE TABLE IF NOT EXISTS tasks (
            id TEXT PRIMARY KEY,
            title TEXT NOT NULL,
            description TEXT,
            status TEXT NOT NULL DEFAULT 'pending',
            priority TEXT NOT NULL DEFAULT 'medium',
            due_date TEXT,
            completed_at TEXT,
            created_at TEXT NOT NULL,
            updated_at TEXT NOT NULL,
            recurrence TEXT NOT NULL DEFAULT 'none',
            recurrence_end_date TEXT,
            parent_id TEXT,
            tags TEXT NOT NULL DEFAULT '[]',
            notes TEXT
        );

        CREATE TABLE IF NOT EXISTS memories (
            id TEXT PRIMARY KEY,
            dimension TEXT NOT NULL,
            content TEXT NOT NULL,
            summary TEXT NOT NULL,
            tags TEXT NOT NULL DEFAULT '[]',
            importance TEXT NOT NULL DEFAULT 'medium',
            is_pinned INTEGER NOT NULL DEFAULT 0,
            created_at TEXT NOT NULL,
            updated_at TEXT NOT NULL,
            last_accessed_at TEXT NOT NULL,
            access_count INTEGER NOT NULL DEFAULT 0,
            metadata TEXT NOT NULL DEFAULT '{}'
        );

        CREATE TABLE IF NOT EXISTS user_profile (
            id TEXT PRIMARY KEY,
            tech_stack TEXT NOT NULL DEFAULT '[]',
            career_direction TEXT NOT NULL DEFAULT '',
            learning_goals TEXT NOT NULL DEFAULT '',
            work_preferences TEXT NOT NULL DEFAULT '[]',
            interaction_style TEXT NOT NULL DEFAULT 'mixed',
            active_hours_start TEXT NOT NULL DEFAULT '09:00',
            active_hours_end TEXT NOT NULL DEFAULT '18:00',
            created_at TEXT NOT NULL,
            updated_at TEXT NOT NULL
        );

        CREATE TABLE IF NOT EXISTS code_snippets (
            id TEXT PRIMARY KEY,
            title TEXT NOT NULL,
            code TEXT NOT NULL,
            language TEXT NOT NULL DEFAULT 'plaintext',
            tags TEXT NOT NULL DEFAULT '[]',
            description TEXT,
            created_at TEXT NOT NULL,
            updated_at TEXT NOT NULL,
            access_count INTEGER NOT NULL DEFAULT 0
        );

        CREATE TABLE IF NOT EXISTS pet_state (
            id INTEGER PRIMARY KEY CHECK (id = 1),
            position_x REAL NOT NULL DEFAULT 100,
            position_y REAL NOT NULL DEFAULT 100,
            experience INTEGER NOT NULL DEFAULT 0,
            level INTEGER NOT NULL DEFAULT 1,
            name TEXT NOT NULL DEFAULT '小P',
            updated_at TEXT NOT NULL
        );

        CREATE TABLE IF NOT EXISTS settings (
            id INTEGER PRIMARY KEY CHECK (id = 1),
            config TEXT NOT NULL DEFAULT '{}',
            updated_at TEXT NOT NULL
        );

        CREATE INDEX IF NOT EXISTS idx_tasks_due_date ON tasks(due_date);
        CREATE INDEX IF NOT EXISTS idx_tasks_status ON tasks(status);
        CREATE INDEX IF NOT EXISTS idx_memories_dimension ON memories(dimension);
        CREATE INDEX IF NOT EXISTS idx_memories_created_at ON memories(created_at);
        "#,
    )
    .map_err(|e| format!("Migration failed: {}", e))?;

    conn.execute(
        "INSERT OR IGNORE INTO pet_state (id, position_x, position_y, experience, level, name, updated_at) VALUES (1, 100, 100, 0, 1, '小P', datetime('now'))",
        [],
    )
    .ok();

    conn.execute(
        "INSERT OR IGNORE INTO settings (id, config, updated_at) VALUES (1, '{}', datetime('now'))",
        [],
    )
    .ok();

    Ok(())
}
