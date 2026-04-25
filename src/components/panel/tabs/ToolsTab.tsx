import { useState } from "react";
import {
  Braces,
  Regex,
  Binary,
  Copy,
  FileCode,
} from "lucide-react";
import {
  formatJson,
  minifyJson,
  validateJson,
  jsonToYaml,
  testRegex,
  encodeBase64,
  decodeBase64,
  encodeUrl,
  decodeUrl,
  copyToClipboard,
} from "../../../services/toolService";
import { ToolCard } from "../ToolCard";
import { SnippetManager } from "../../tools/SnippetManager";

export function ToolsTab() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-cb-text mb-1">开发者工具</h2>
        <p className="text-sm text-cb-text-muted">
          常用开发工具集
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <ToolCard
          title="JSON 格式化"
          description="格式化、压缩、校验 JSON"
          icon={Braces}
          component={<JsonToolPanel />}
        />
        <ToolCard
          title="正则表达式"
          description="实时测试正则表达式"
          icon={Regex}
          component={<RegexToolPanel />}
        />
        <ToolCard
          title="Base64 编解码"
          description="Base64 / URL 编解码"
          icon={Binary}
          component={<Base64ToolPanel />}
        />
        <ToolCard
          title="代码片段"
          description="收藏和管理常用代码"
          icon={FileCode}
          component={<SnippetToolPanel />}
        />
      </div>
    </div>
  );
}

function JsonToolPanel() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");

  const handleFormat = () => setOutput(formatJson(input).output || "");
  const handleMinify = () => setOutput(minifyJson(input).output || "");
  const handleValidate = () => {
    const result = validateJson(input);
    setOutput(result.success ? "Valid JSON" : result.error || "");
  };
  const handleYaml = () => setOutput(jsonToYaml(input).output || "");

  const handleCopy = () => copyToClipboard(output);

  return (
    <div className="space-y-3 mt-3">
      <textarea
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="输入 JSON..."
        className="input h-24 resize-none font-mono text-xs"
      />
      <div className="flex flex-wrap gap-2">
        <button onClick={handleFormat} className="btn btn-secondary text-xs">格式化</button>
        <button onClick={handleMinify} className="btn btn-secondary text-xs">压缩</button>
        <button onClick={handleValidate} className="btn btn-secondary text-xs">校验</button>
        <button onClick={handleYaml} className="btn btn-secondary text-xs">JSON→YAML</button>
      </div>
      {output && (
        <div className="relative">
          <pre className="bg-cb-elevated rounded-lg p-3 text-xs font-mono text-cb-text overflow-x-auto max-h-40">
            {output}
          </pre>
          <button
            onClick={handleCopy}
            className="absolute top-2 right-2 p-1 rounded hover:bg-white/10"
          >
            <Copy size={12} />
          </button>
        </div>
      )}
    </div>
  );
}

function RegexToolPanel() {
  const [pattern, setPattern] = useState("");
  const [flags, setFlags] = useState("g");
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");

  const handleTest = () => {
    const result = testRegex(pattern, flags, input);
    if (result.success) {
      setOutput(`匹配 ${result.matchCount} 处\n\n${result.matches?.map((m, i) => `Match ${i + 1}: "${m[0]}" @ index ${m.index}`).join("\n") || ""}`);
    } else {
      setOutput(result.error || "Invalid regex");
    }
  };

  return (
    <div className="space-y-3 mt-3">
      <div className="flex gap-2">
        <input
          value={pattern}
          onChange={(e) => setPattern(e.target.value)}
          placeholder="正则表达式..."
          className="input flex-1 text-xs font-mono"
        />
        <input
          value={flags}
          onChange={(e) => setFlags(e.target.value)}
          placeholder="g"
          className="input w-16 text-xs font-mono"
        />
      </div>
      <textarea
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="测试文本..."
        className="input h-20 resize-none text-xs font-mono"
      />
      <button onClick={handleTest} className="btn btn-secondary text-xs">测试</button>
      {output && (
        <pre className="bg-cb-elevated rounded-lg p-3 text-xs font-mono text-cb-text whitespace-pre-wrap">
          {output}
        </pre>
      )}
    </div>
  );
}

function Base64ToolPanel() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [mode, setMode] = useState<"base64" | "url">("base64");

  const handleEncode = () => {
    const result = mode === "base64" ? encodeBase64(input) : encodeUrl(input);
    setOutput(result);
  };

  const handleDecode = () => {
    const result = mode === "base64" ? decodeBase64(input) : decodeUrl(input);
    setOutput(result);
  };

  const handleCopy = () => copyToClipboard(output);

  return (
    <div className="space-y-3 mt-3">
      <div className="flex gap-2 mb-2">
        <button
          onClick={() => setMode("base64")}
          className={`text-xs px-2 py-1 rounded ${mode === "base64" ? "bg-cb-accent/10 text-cb-accent" : "text-cb-text-muted"}`}
        >
          Base64
        </button>
        <button
          onClick={() => setMode("url")}
          className={`text-xs px-2 py-1 rounded ${mode === "url" ? "bg-cb-accent/10 text-cb-accent" : "text-cb-text-muted"}`}
        >
          URL
        </button>
      </div>
      <textarea
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="输入文本..."
        className="input h-20 resize-none text-xs font-mono"
      />
      <div className="flex gap-2">
        <button onClick={handleEncode} className="btn btn-secondary text-xs">编码</button>
        <button onClick={handleDecode} className="btn btn-secondary text-xs">解码</button>
        <button onClick={handleCopy} className="btn btn-ghost text-xs ml-auto"><Copy size={12} /></button>
      </div>
      {output && (
        <pre className="bg-cb-elevated rounded-lg p-3 text-xs font-mono text-cb-text break-all">
          {output}
        </pre>
      )}
    </div>
  );
}

function SnippetToolPanel() {
  return <SnippetManager />;
}
