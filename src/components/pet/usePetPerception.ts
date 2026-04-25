import { useCallback, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { usePetStore, usePanelStore } from "../../store";
import { captureScreen, getActiveWindowInfo } from "../../services/perceptionService";
import { analyzeScreenWithVision, chatWithPet } from "../../services/aiService";
import { usePetStore as usePetStoreState } from "../../store";
import { getEmotionMessage } from "../../utils/petPersonality";
import { savePerceptionMemory } from "../../services/memoryService";

export function usePetPerception() {
  const { setEmotion, setPerceiving, showBubble, hideBubble, addExperience } = usePetStore();
  const { openPanel, setActiveTab } = usePanelStore();
  const isPerceivingRef = useRef(false);

  const triggerPerception = useCallback(async () => {
    if (isPerceivingRef.current) return;
    isPerceivingRef.current = true;
    setPerceiving(true);
    setEmotion("curious");
    showBubble("让我康康~", 2000);

    try {
      const captureResult = await captureScreen();
      if (!captureResult.success || !captureResult.data) {
        showBubble("截图失败了，呜呜...", 3000);
        setEmotion("worried");
        setPerceiving(false);
        isPerceivingRef.current = false;
        return;
      }

      showBubble("分析中...", 1500);

      const windowInfo = await getActiveWindowInfo();
      const contextHint = windowInfo
        ? `当前窗口: ${windowInfo.title} (${windowInfo.processName})`
        : "";

      const visionResult = await analyzeScreenWithVision(
        captureResult.data.base64,
        contextHint
      );

      if (!visionResult.success || !visionResult.result) {
        const chatResult = await chatWithPet(
          `用户双击了宠物，当前屏幕截图分析失败。请用友好的方式回应用户，告诉他 AI 感知暂时不可用。`
        );
        showBubble(chatResult.content || "感知功能暂时不可用...", 4000);
        setEmotion("worried");
        setPerceiving(false);
        isPerceivingRef.current = false;
        return;
      }

      const result = visionResult.result;

      const summary =
        result.summary ||
        `看到你在${result.sceneType === "error_message" ? "处理一个报错" : result.sceneType === "code_editing" ? "写代码" : "工作"}中`;

      showBubble(summary, 4000);

      if (result.suggestions && result.suggestions.length > 0) {
        setActiveTab("home");
        openPanel();
      }

      if (result.sceneType === "error_message") {
        setEmotion("worried");
      } else if (result.sceneType === "code_editing") {
        setEmotion("calm");
      } else {
        setEmotion("happy");
      }

      addExperience(5);

      isPerceivingRef.current = false;
      setTimeout(() => {
        setPerceiving(false);
      }, 2000);
    } catch (err) {
      console.error("Perception error:", err);
      showBubble("出错了，呜呜...", 3000);
      setEmotion("worried");
      setPerceiving(false);
      isPerceivingRef.current = false;
    }
  }, [setEmotion, setPerceiving, showBubble, openPanel, setActiveTab, addExperience]);

  return { triggerPerception };
}
