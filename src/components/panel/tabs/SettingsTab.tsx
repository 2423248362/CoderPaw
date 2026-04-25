import { useState } from "react";
import { useSettingsStore } from "../../../store";
import type { ApiProvider } from "../../../types/settings";

export function SettingsTab() {
  const { settings, updateSettings, updateApiConfig, updatePerceptionSettings } =
    useSettingsStore();

  return (
    <div className="space-y-6">
      <h2 className="text-lg font-semibold text-cb-text">设置</h2>

      <section className="space-y-4">
        <h3 className="text-sm font-medium text-cb-text border-b border-cb-border pb-2">
          API 配置
        </h3>
        <ApiConfigSettings />
      </section>

      <section className="space-y-4">
        <h3 className="text-sm font-medium text-cb-text border-b border-cb-border pb-2">
          感知设置
        </h3>
        <PerceptionSettings />
      </section>

      <section className="space-y-4">
        <h3 className="text-sm font-medium text-cb-text border-b border-cb-border pb-2">
          外观
        </h3>
        <ThemeSettings />
      </section>
    </div>
  );
}

function ApiConfigSettings() {
  const { settings, updateApiConfig } = useSettingsStore();
  const { apiConfig } = settings;

  const [apiKey, setApiKey] = useState(apiConfig.apiKey || "");

  const handleProviderChange = (provider: ApiProvider) => {
    updateApiConfig({ provider });
  };

  const handleSaveApiKey = () => {
    updateApiConfig({ apiKey });
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="text-xs text-cb-text-muted block mb-1.5">AI 提供商</label>
        <div className="flex gap-2">
          {(["openai", "claude", "gemini"] as ApiProvider[]).map((p) => (
            <button
              key={p}
              onClick={() => handleProviderChange(p)}
              className={`text-xs px-3 py-1.5 rounded-lg border transition-colors ${
                apiConfig.provider === p
                  ? "border-cb-accent bg-cb-accent/10 text-cb-accent"
                  : "border-cb-border text-cb-text-muted hover:border-cb-border-hover"
              }`}
            >
              {p === "openai" ? "OpenAI" : p === "claude" ? "Claude" : "Gemini"}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="text-xs text-cb-text-muted block mb-1.5">API Key</label>
        <div className="flex gap-2">
          <input
            type="password"
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            placeholder="sk-..."
            className="input flex-1 text-xs"
          />
          <button onClick={handleSaveApiKey} className="btn btn-primary text-xs">
            保存
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="text-xs text-cb-text-muted block mb-1.5">模型</label>
          <input
            value={apiConfig.model || ""}
            onChange={(e) => updateApiConfig({ model: e.target.value })}
            placeholder={apiConfig.provider === "openai" ? "gpt-4o" : "claude-sonnet-4-20250514"}
            className="input text-xs"
          />
        </div>
        <div>
          <label className="text-xs text-cb-text-muted block mb-1.5">Temperature</label>
          <input
            type="number"
            step="0.1"
            min="0"
            max="2"
            value={apiConfig.temperature ?? 0.7}
            onChange={(e) => updateApiConfig({ temperature: parseFloat(e.target.value) })}
            className="input text-xs"
          />
        </div>
      </div>

      {!apiConfig.apiKey && (
        <div className="bg-cb-warning/10 border border-cb-warning/20 rounded-lg p-3">
          <p className="text-xs text-cb-warning">
            请配置 API Key 以启用 AI 功能
          </p>
        </div>
      )}
    </div>
  );
}

function PerceptionSettings() {
  const { settings, updatePerceptionSettings } = useSettingsStore();
  const { perceptionSettings } = settings;

  return (
    <div className="space-y-4">
      <label className="flex items-center gap-3 cursor-pointer">
        <input
          type="checkbox"
          checked={perceptionSettings.autoRecord}
          onChange={(e) => updatePerceptionSettings({ autoRecord: e.target.checked })}
          className="w-4 h-4 rounded border-cb-border accent-cb-accent"
        />
        <div>
          <div className="text-sm text-cb-text">自动记录感知</div>
          <div className="text-xs text-cb-text-muted">
            双击宠物感知时自动保存到记忆
          </div>
        </div>
      </label>

      <div>
        <label className="text-xs text-cb-text-muted block mb-1.5">
          记忆保留天数
        </label>
        <input
          type="number"
          min="7"
          max="365"
          value={perceptionSettings.memoryRetentionDays}
          onChange={(e) =>
            updatePerceptionSettings({ memoryRetentionDays: parseInt(e.target.value) })
          }
          className="input w-32 text-xs"
        />
      </div>

      <div>
        <label className="text-xs text-cb-text-muted block mb-1.5">
          最大记忆数量
        </label>
        <input
          type="number"
          min="100"
          max="10000"
          step="100"
          value={perceptionSettings.maxMemories}
          onChange={(e) =>
            updatePerceptionSettings({ maxMemories: parseInt(e.target.value) })
          }
          className="input w-32 text-xs"
        />
      </div>
    </div>
  );
}

function ThemeSettings() {
  const { settings, updateSettings } = useSettingsStore();
  const { theme } = settings;

  return (
    <div>
      <label className="text-xs text-cb-text-muted block mb-1.5">主题</label>
      <div className="flex gap-2">
        {(["dark", "light", "system"] as const).map((t) => (
          <button
            key={t}
            onClick={() => updateSettings({ theme: t })}
            className={`text-xs px-3 py-1.5 rounded-lg border transition-colors capitalize ${
              theme === t
                ? "border-cb-accent bg-cb-accent/10 text-cb-accent"
                : "border-cb-border text-cb-text-muted hover:border-cb-border-hover"
            }`}
          >
            {t === "dark" ? "深色" : t === "light" ? "浅色" : "跟随系统"}
          </button>
        ))}
      </div>
    </div>
  );
}
