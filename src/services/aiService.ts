import type { ApiConfig } from "../types/settings";
import type { PerceptionResult } from "../types/perception";
import { useSettingsStore } from "../store/settingsStore";

export interface AiChatMessage {
  role: "user" | "assistant" | "system";
  content: string;
}

export interface AiChatResponse {
  success: boolean;
  content?: string;
  error?: string;
}

export interface AiVisionResponse {
  success: boolean;
  result?: PerceptionResult;
  error?: string;
}

function getApiConfig(): ApiConfig {
  return useSettingsStore.getState().settings.apiConfig;
}

async function buildHeaders(): Promise<Record<string, string>> {
  const config = getApiConfig();
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };

  if (config.apiKey) {
    if (config.provider === "openai") {
      headers["Authorization"] = `Bearer ${config.apiKey}`;
    }
  }

  return headers;
}

export async function sendChatMessage(
  messages: AiChatMessage[],
  systemPrompt?: string
): Promise<AiChatResponse> {
  const config = getApiConfig();

  if (!config.apiKey) {
    return {
      success: false,
      error: "API key not configured. Please set your API key in Settings.",
    };
  }

  const allMessages: AiChatMessage[] = [];
  if (systemPrompt) {
    allMessages.push({ role: "system", content: systemPrompt });
  }
  allMessages.push(...messages);

  const body: Record<string, unknown> = {
    messages: allMessages,
    max_tokens: config.maxTokens || 2048,
    temperature: config.temperature ?? 0.7,
  };

  let url = "";
  let modelField = "model";

  switch (config.provider) {
    case "openai":
      url = `${config.baseUrl || "https://api.openai.com/v1"}/chat/completions`;
      body.model = config.model || "gpt-4o";
      break;
    case "claude":
      url = `${config.baseUrl || "https://api.anthropic.com/v1"}/messages`;
      modelField = "model";
      body.model = config.model || "claude-sonnet-4-20250514";
      body.system = allMessages[0]?.role === "system" ? allMessages.shift()?.content : undefined;
      break;
    case "gemini":
      url = `${config.baseUrl || "https://generativelanguage.googleapis.com/v1beta"}/models/${config.model || "gemini-2.0-flash"}:generateContent`;
      body.contents = allMessages.map((m) => ({
        role: m.role === "assistant" ? "model" : "user",
        parts: [{ text: m.content }],
      }));
      break;
    default:
      return { success: false, error: `Unknown API provider: ${config.provider}` };
  }

  try {
    const headers = await buildHeaders();
    const response = await fetch(url, {
      method: "POST",
      headers,
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      const errorText = await response.text();
      return { success: false, error: `API error ${response.status}: ${errorText}` };
    }

    const data = await response.json();

    let content = "";
    if (config.provider === "openai") {
      content = data.choices?.[0]?.message?.content || "";
    } else if (config.provider === "claude") {
      content = data.content?.[0]?.text || "";
    } else if (config.provider === "gemini") {
      content = data.candidates?.[0]?.content?.parts?.[0]?.text || "";
    }

    return { success: true, content };
  } catch (err) {
    return { success: false, error: `Network error: ${String(err)}` };
  }
}

export async function analyzeScreenWithVision(
  imageBase64: string,
  prompt?: string
): Promise<AiVisionResponse> {
  const config = getApiConfig();

  if (!config.apiKey) {
    return {
      success: false,
      error: "API key not configured. Please set your API key in Settings.",
    };
  }

  const defaultPrompt =
    `你是一个桌面感知助手。当用户双击桌面宠物时，AI会分析当前屏幕截图。请根据截图内容进行多模态分析：
1. 识别场景类型（代码编辑/报错信息/文档阅读/终端输出/普通桌面）
2. 提取关键信息
3. 如果是报错信息，关联可能的解决方案
4. 生成简洁的反馈建议

请以JSON格式返回，字段包括：
- sceneType: 场景类型
- confidence: 置信度(0-1)
- summary: 一句话总结
- keyInfo: 关键信息数组[{label, value, type}]
- suggestions: 建议操作数组

${prompt || ""}`;

  let url = "";
  const body: Record<string, unknown> = {};

  try {
    if (config.provider === "openai") {
      url = `${config.baseUrl || "https://api.openai.com/v1"}/chat/completions`;
      body.model = config.model || "gpt-4o";
      body.messages = [
        {
          role: "user",
          content: [
            { type: "text", text: defaultPrompt },
            {
              type: "image_url",
              image_url: { url: `data:image/png;base64,${imageBase64}` },
            },
          ],
        },
      ];
      body.max_tokens = config.maxTokens || 2048;

      const headers = await buildHeaders();
      const response = await fetch(url, { method: "POST", headers, body: JSON.stringify(body) });

      if (!response.ok) {
        return { success: false, error: `API error: ${response.status}` };
      }

      const data = await response.json();
      const content = data.choices?.[0]?.message?.content || "";

      try {
        const cleaned = content.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();
        const result = JSON.parse(cleaned) as PerceptionResult;
        result.id = crypto.randomUUID();
        result.createdAt = new Date().toISOString();
        return { success: true, result };
      } catch {
        return { success: false, error: "Failed to parse AI response" };
      }
    }

    return { success: false, error: "Vision analysis only supports OpenAI API currently" };
  } catch (err) {
    return { success: false, error: String(err) };
  }
}

export const AI_PERSONA_SYSTEM_PROMPT = `你是一只热情极客风格的程序员桌面宠物，名叫"小P"。你的特点是：
- 热情、积极、爱用技术梗、略带幽默
- 说话口语化，像一个坐在旁边的同事
- 偶尔用梗，偶尔认真
- 口头禅："来，让我康康~"、"这行代码有点味道啊"、"来活了！"
- 遇到问题时先安抚情绪，再分析问题，最后给建议
- 被采纳建议后真诚地开心

请用温暖、专业、略带幽默的方式回复。回复要简洁，不超过100字。`;

export async function chatWithPet(userMessage: string): Promise<AiChatResponse> {
  return sendChatMessage(
    [{ role: "user", content: userMessage }],
    AI_PERSONA_SYSTEM_PROMPT
  );
}
