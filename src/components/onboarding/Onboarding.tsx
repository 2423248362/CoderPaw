import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, ArrowRight, Check } from "lucide-react";
import { usePetStore, useSettingsStore, useMemoryStore } from "../../store";
import type { UserProfile } from "../../types/memory";

interface OnboardingProps {
  onComplete: () => void;
}

const STEPS = ["选择宠物", "技术栈", "学习目标", "API 配置"];

const TECH_OPTIONS = [
  "TypeScript", "Python", "Rust", "Go", "Java", "C++",
  "React", "Vue", "Angular", "Node.js", "Django", "FastAPI",
  "Docker", "Kubernetes", "Git", "SQL", "MongoDB", "Redis",
  "AI/ML", "DevOps", "Frontend", "Backend", "Mobile",
];

const PET_NAMES = ["小P", "Code酱", "Bug终结者"];

export function Onboarding({ onComplete }: OnboardingProps) {
  const [step, setStep] = useState(0);
  const [petName, setPetName] = useState("小P");
  const [selectedTechs, setSelectedTechs] = useState<string[]>([]);
  const [learningGoals, setLearningGoals] = useState("");
  const [apiKey, setApiKey] = useState("");
  const [apiProvider, setApiProvider] = useState<"openai" | "claude">("openai");

  const initializePet = usePetStore((s) => s.initializePet);
  const updateApiConfig = useSettingsStore((s) => s.updateApiConfig);
  const setUserProfile = useMemoryStore((s) => s.setUserProfile);

  const toggleTech = (tech: string) => {
    setSelectedTechs((prev) =>
      prev.includes(tech) ? prev.filter((t) => t !== tech) : [...prev, tech]
    );
  };

  const handleComplete = () => {
    initializePet(petName);

    if (apiKey) {
      updateApiConfig({
        provider: apiProvider,
        apiKey,
        model: apiProvider === "openai" ? "gpt-4o" : "claude-sonnet-4-20250514",
      });
    }

    const profile: UserProfile = {
      id: crypto.randomUUID(),
      techStack: selectedTechs,
      careerDirection: "",
      learningGoals,
      workPreferences: [],
      interactionStyle: "mixed",
      activeHours: { start: "09:00", end: "18:00" },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setUserProfile(profile);
    onComplete();
  };

  return (
    <div className="w-full h-full flex items-center justify-center gradient-bg">
      <div className="w-full max-w-lg mx-4">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cb-accent/10 border border-cb-accent/20 text-cb-accent text-xs mb-4">
            <Sparkles size={12} />
            首次启动引导
          </div>
          <h1 className="text-2xl font-bold text-cb-text mb-2">
            欢迎来到 CoderPet
          </h1>
          <p className="text-sm text-cb-text-muted">
            让我们花一分钟配置你的桌面宠物搭档
          </p>
        </div>

        <div className="flex items-center justify-center gap-2 mb-8">
          {STEPS.map((label, i) => (
            <div key={i} className="flex items-center gap-2">
              <div
                className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium transition-colors ${
                  i < step
                    ? "bg-cb-accent text-black"
                    : i === step
                    ? "bg-cb-accent/20 text-cb-accent border border-cb-accent"
                    : "bg-cb-elevated text-cb-text-dim"
                }`}
              >
                {i < step ? <Check size={12} /> : i + 1}
              </div>
              {i < STEPS.length - 1 && (
                <div
                  className={`w-8 h-0.5 ${
                    i < step ? "bg-cb-accent" : "bg-cb-elevated"
                  }`}
                />
              )}
            </div>
          ))}
        </div>

        <div className="card p-6">
          <AnimatePresence mode="wait">
            {step === 0 && (
              <motion.div
                key="step0"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <h2 className="text-lg font-semibold text-cb-text mb-4">
                  给你的宠物取个名字吧
                </h2>
                <div className="flex gap-3 mb-6">
                  {PET_NAMES.map((name) => (
                    <button
                      key={name}
                      onClick={() => setPetName(name)}
                      className={`flex-1 py-3 rounded-xl border transition-all text-sm ${
                        petName === name
                          ? "border-cb-accent bg-cb-accent/10 text-cb-accent"
                          : "border-cb-border text-cb-text-muted hover:border-cb-border-hover"
                      }`}
                    >
                      {name}
                    </button>
                  ))}
                </div>
                <div className="text-center py-6">
                  <div className="text-4xl mb-2">( ^_^ )</div>
                  <div className="text-sm text-cb-text-muted">{petName}</div>
                </div>
              </motion.div>
            )}

            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <h2 className="text-lg font-semibold text-cb-text mb-2">
                  你使用哪些技术栈？
                </h2>
                <p className="text-sm text-cb-text-muted mb-4">
                  选择你正在使用或学习的语言/框架/工具
                </p>
                <div className="flex flex-wrap gap-2 max-h-48 overflow-y-auto">
                  {TECH_OPTIONS.map((tech) => (
                    <button
                      key={tech}
                      onClick={() => toggleTech(tech)}
                      className={`text-xs px-3 py-1.5 rounded-lg border transition-all ${
                        selectedTechs.includes(tech)
                          ? "border-cb-accent bg-cb-accent/10 text-cb-accent"
                          : "border-cb-border text-cb-text-muted hover:border-cb-border-hover"
                      }`}
                    >
                      {tech}
                    </button>
                  ))}
                </div>
                <div className="mt-3 text-xs text-cb-text-dim">
                  已选择 {selectedTechs.length} 项
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <h2 className="text-lg font-semibold text-cb-text mb-2">
                  你的学习目标是什么？
                </h2>
                <p className="text-sm text-cb-text-muted mb-4">
                  描述你今年最想达成的一个目标
                </p>
                <textarea
                  value={learningGoals}
                  onChange={(e) => setLearningGoals(e.target.value)}
                  placeholder="例如：掌握 Rust 异步编程，能够独立开发高性能网络服务..."
                  className="input resize-none h-28"
                />
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <h2 className="text-lg font-semibold text-cb-text mb-2">
                  配置 AI 能力（可选）
                </h2>
                <p className="text-sm text-cb-text-muted mb-4">
                  填写你自己的 API Key 以解锁全部 AI 功能
                </p>

                <div className="flex gap-2 mb-4">
                  <button
                    onClick={() => setApiProvider("openai")}
                    className={`flex-1 py-2 rounded-lg border text-sm transition-all ${
                      apiProvider === "openai"
                        ? "border-cb-accent bg-cb-accent/10 text-cb-accent"
                        : "border-cb-border text-cb-text-muted"
                    }`}
                  >
                    OpenAI
                  </button>
                  <button
                    onClick={() => setApiProvider("claude")}
                    className={`flex-1 py-2 rounded-lg border text-sm transition-all ${
                      apiProvider === "claude"
                        ? "border-cb-accent bg-cb-accent/10 text-cb-accent"
                        : "border-cb-border text-cb-text-muted"
                    }`}
                  >
                    Claude
                  </button>
                </div>

                <div className="mb-4">
                  <label className="text-xs text-cb-text-muted block mb-1.5">API Key</label>
                  <input
                    type="password"
                    value={apiKey}
                    onChange={(e) => setApiKey(e.target.value)}
                    placeholder={apiProvider === "openai" ? "sk-..." : "sk-ant-..."}
                    className="input text-sm"
                  />
                </div>

                <div className="bg-cb-elevated rounded-lg p-3">
                  <p className="text-xs text-cb-text-muted">
                    API Key 仅存储在本地，不会上传到任何服务器。
                    没有 API Key 也能使用基础功能，但 AI 感知和分析功能将不可用。
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex justify-between mt-6 pt-4 border-t border-cb-border">
            {step > 0 ? (
              <button
                onClick={() => setStep((s) => s - 1)}
                className="btn btn-ghost text-sm"
              >
                上一步
              </button>
            ) : (
              <div />
            )}

            {step < STEPS.length - 1 ? (
              <button
                onClick={() => setStep((s) => s + 1)}
                className="btn btn-primary text-sm"
              >
                下一步 <ArrowRight size={14} />
              </button>
            ) : (
              <button onClick={handleComplete} className="btn btn-primary text-sm">
                <Sparkles size={14} /> 开始使用
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
