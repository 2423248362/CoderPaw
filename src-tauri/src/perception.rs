use base64::{engine::general_purpose::STANDARD, Engine};
use image::ImageEncoder;
use serde::{Deserialize, Serialize};

#[derive(Debug, Serialize, Deserialize)]
pub struct ActiveWindow {
    pub title: String,
    pub process_name: String,
}

#[derive(Debug, Serialize, Deserialize)]
pub struct ScreenCapture {
    pub base64: String,
    pub width: u32,
    pub height: u32,
    pub timestamp: String,
}

pub fn capture_screen() -> Result<ScreenCapture, String> {
    let screens = screenshots::Screen::all().map_err(|e| format!("Failed to get screens: {}", e))?;

    if screens.is_empty() {
        return Err("No screens found".to_string());
    }

    let screen = &screens[0];
    let capture = screen
        .capture()
        .map_err(|e| format!("Failed to capture screen: {}", e))?;

    let width = capture.width();
    let height = capture.height();
    let raw = capture.as_raw();

    let mut png_bytes: Vec<u8> = Vec::new();
    {
        let encoder = image::codecs::png::PngEncoder::new(&mut png_bytes);
        encoder
            .write_image(raw, width, height, image::ExtendedColorType::Rgba8)
            .map_err(|e| format!("Failed to encode PNG: {}", e))?;
    }

    let base64_str = STANDARD.encode(&png_bytes);

    log::info!("Screen captured: {}x{}", width, height);

    Ok(ScreenCapture {
        base64: base64_str,
        width,
        height,
        timestamp: chrono::Utc::now().to_rfc3339(),
    })
}

#[cfg(windows)]
pub fn get_active_window() -> Result<ActiveWindow, String> {
    use windows::core::PWSTR;
    use windows::Win32::Foundation::HWND;
    use windows::Win32::System::Threading::{OpenProcess, QueryFullProcessImageNameW, PROCESS_QUERY_LIMITED_INFORMATION};
    use windows::Win32::UI::WindowsAndMessaging::{GetForegroundWindow, GetWindowTextW, GetWindowThreadProcessId};

    unsafe {
        let hwnd: HWND = GetForegroundWindow();
        if hwnd.0 as usize == 0 {
            return Err("No foreground window".to_string());
        }

        let mut process_id: u32 = 0;
        GetWindowThreadProcessId(hwnd, Some(&mut process_id));

        let mut title: [u16; 512] = [0; 512];
        let len = GetWindowTextW(hwnd, &mut title);
        let title_str = String::from_utf16_lossy(&title[..len as usize]);

        let process_name = if process_id > 0 {
            if let Ok(handle) = OpenProcess(PROCESS_QUERY_LIMITED_INFORMATION, false, process_id) {
                let mut name_buf: [u16; 260] = [0; 260];
                let mut size = 260u32;
                let pwstr = PWSTR(name_buf.as_mut_ptr());
                if QueryFullProcessImageNameW(handle, Default::default(), pwstr, &mut size).is_ok() {
                    String::from_utf16_lossy(&name_buf[..size as usize])
                        .rsplit('\\')
                        .next()
                        .unwrap_or("Unknown")
                        .to_string()
                } else {
                    "Unknown".to_string()
                }
            } else {
                "Unknown".to_string()
            }
        } else {
            "Unknown".to_string()
        };

        Ok(ActiveWindow {
            title: title_str,
            process_name,
        })
    }
}

#[cfg(not(windows))]
pub fn get_active_window() -> Result<ActiveWindow, String> {
    Ok(ActiveWindow {
        title: "Unknown".to_string(),
        process_name: "Unknown".to_string(),
    })
}
