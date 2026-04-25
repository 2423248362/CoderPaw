export interface JsonToolResult {
  success: boolean;
  output?: string;
  error?: string;
}

export function formatJson(input: string): JsonToolResult {
  try {
    const parsed = JSON.parse(input);
    return { success: true, output: JSON.stringify(parsed, null, 2) };
  } catch (err) {
    return { success: false, error: `Invalid JSON: ${String(err)}` };
  }
}

export function minifyJson(input: string): JsonToolResult {
  try {
    const parsed = JSON.parse(input);
    return { success: true, output: JSON.stringify(parsed) };
  } catch (err) {
    return { success: false, error: `Invalid JSON: ${String(err)}` };
  }
}

export function validateJson(input: string): JsonToolResult {
  try {
    JSON.parse(input);
    return { success: true, output: "Valid JSON" };
  } catch (err) {
    return { success: false, error: `Invalid JSON: ${String(err)}` };
  }
}

export function jsonToYaml(input: string): JsonToolResult {
  try {
    const parsed = JSON.parse(input);
    const yaml = jsonToYamlString(parsed, 0);
    return { success: true, output: yaml };
  } catch (err) {
    return { success: false, error: `Conversion failed: ${String(err)}` };
  }
}

function jsonToYamlString(obj: unknown, indent: number): string {
  const spaces = "  ".repeat(indent);
  const nextSpaces = "  ".repeat(indent + 1);

  if (obj === null) return "null\n";
  if (typeof obj === "boolean") return `${obj}\n`;
  if (typeof obj === "number") return `${obj}\n`;
  if (typeof obj === "string") {
    if (obj.includes("\n") || obj.includes(":") || obj.includes("#")) {
      return `"${obj.replace(/"/g, '\\"')}"\n`;
    }
    return `${obj}\n`;
  }

  if (Array.isArray(obj)) {
    if (obj.length === 0) return "[]\n";
    return obj.map((item) => `${spaces}- ${jsonToYamlString(item, indent + 1).trim()}`).join("\n") + "\n";
  }

  if (typeof obj === "object") {
    const entries = Object.entries(obj as Record<string, unknown>);
    if (entries.length === 0) return "{}\n";
    return entries
      .map(([key, value]) => {
        const valueStr = jsonToYamlString(value, indent + 1);
        if (valueStr.includes("\n") && !valueStr.startsWith("[")) {
          return `${spaces}${key}:\n${nextSpaces}${valueStr.trim()}`;
        }
        return `${spaces}${key}: ${valueStr.trim()}`;
      })
      .join("\n") + "\n";
  }

  return String(obj) + "\n";
}

export interface RegexTestResult {
  success: boolean;
  matches?: RegExpMatchArray[];
  matchCount: number;
  error?: string;
}

export function testRegex(pattern: string, flags: string, input: string): RegexTestResult {
  try {
    const regex = new RegExp(pattern, flags);
    const matches = input.matchAll(regex);
    const matchArray = Array.from(matches);
    return { success: true, matches: matchArray as RegExpMatchArray[], matchCount: matchArray.length };
  } catch (err) {
    return { success: false, matchCount: 0, error: `Invalid regex: ${String(err)}` };
  }
}

export function encodeBase64(input: string): string {
  try {
    return btoa(unescape(encodeURIComponent(input)));
  } catch {
    return "";
  }
}

export function decodeBase64(input: string): string {
  try {
    return decodeURIComponent(escape(atob(input)));
  } catch {
    return "";
  }
}

export function encodeUrl(input: string): string {
  return encodeURIComponent(input);
}

export function decodeUrl(input: string): string {
  try {
    return decodeURIComponent(input);
  } catch {
    return "";
  }
}

export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

export async function readFromClipboard(): Promise<string> {
  try {
    return await navigator.clipboard.readText();
  } catch {
    return "";
  }
}
