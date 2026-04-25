import { useEffect } from "react";
import { motion } from "framer-motion";
import { usePetStore } from "../../store";
import { usePetInteractions } from "../../hooks";
import { usePetPerception } from "./usePetPerception";
import { PetRenderer } from "./PetRenderer";
import { PetBubble } from "./PetBubble";
import { getEmotionMessage } from "../../utils/petPersonality";

export function Pet() {
  const {
    position,
    emotion,
    isPerceiving,
    bubbleVisible,
    bubbleMessage,
    isDragging,
    setEmotion,
    showBubble,
  } = usePetStore();

  const { triggerPerception } = usePetPerception();

  const {
    handleMouseDown,
    handleMouseMove,
    handleMouseUp,
  } = usePetInteractions();

  useEffect(() => {
    if (isDragging) {
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleMouseUp);
      return () => {
        window.removeEventListener("mousemove", handleMouseMove);
        window.removeEventListener("mouseup", handleMouseUp);
      };
    }
  }, [isDragging, handleMouseMove, handleMouseUp]);

  const handleDoubleClick = () => {
    triggerPerception();
  };

  const handleClick = () => {
    if (isDragging) return;
    setEmotion("curious");
    const greeting = getEmotionMessage("greeting");
    showBubble(greeting, 3000);
  };

  return (
    <motion.div
      drag
      dragMomentum={false}
      onMouseDown={handleMouseDown}
      onClick={handleClick}
      onDoubleClick={handleDoubleClick}
      animate={{
        scale: isDragging ? 1.08 : 1,
      }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 25,
      }}
      style={{
        position: "fixed",
        left: position.x,
        top: position.y,
        cursor: isDragging ? "grabbing" : "pointer",
        zIndex: 9999,
        userSelect: "none",
      }}
      className="pet-wrapper select-none"
    >
      <PetRenderer emotion={emotion} isPerceiving={isPerceiving} />

      <motion.div
        className="absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] px-2 py-0.5 rounded-full font-medium"
        style={{
          backgroundColor: "rgba(212, 165, 116, 0.15)",
          color: "#D4A574",
          border: "1px solid rgba(212, 165, 116, 0.3)",
          opacity: isDragging ? 0 : 1,
          transition: "opacity 0.2s",
        }}
      >
        {isDragging ? "" : "Lv.1 小P"}
      </motion.div>

      <PetBubble visible={bubbleVisible} message={bubbleMessage || ""} />

      <div className="absolute -left-2 top-1/2 -translate-y-1/2 -translate-x-full pr-2 text-[10px] text-cb-text-dim opacity-0 hover:opacity-100 transition-opacity pointer-events-none">
        <div className="text-center">
          <div>单击: 打招呼</div>
          <div>双击: 感知</div>
          <div>拖拽: 移动</div>
        </div>
      </div>
    </motion.div>
  );
}
