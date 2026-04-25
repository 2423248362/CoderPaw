import { useCallback, useRef } from "react";
import { usePetStore } from "../store";

export function usePetInteractions() {
  const {
    position,
    setPosition,
    setDragging,
    isDragging,
    setEmotion,
    setPerceiving,
    showBubble,
  } = usePetStore();

  const dragStartRef = useRef({ x: 0, y: 0 });
  const petStartRef = useRef({ x: 0, y: 0 });

  const handleMouseDown = useCallback(
    (e: React.MouseEvent) => {
      if (e.button !== 0) return;
      e.preventDefault();

      setDragging(true);
      dragStartRef.current = { x: e.clientX, y: e.clientY };
      petStartRef.current = { x: position.x, y: position.y };
    },
    [position, setDragging]
  );

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (!isDragging) return;

      const deltaX = e.clientX - dragStartRef.current.x;
      const deltaY = e.clientY - dragStartRef.current.y;

      setPosition({
        x: Math.max(0, petStartRef.current.x + deltaX),
        y: Math.max(0, petStartRef.current.y + deltaY),
      });
    },
    [isDragging, setPosition]
  );

  const handleMouseUp = useCallback(() => {
    if (isDragging) {
      setDragging(false);
    }
  }, [isDragging, setDragging]);

  const handleClick = useCallback(() => {
    setEmotion("curious");
    showBubble("你好呀！我是小P，点击我了解更多~");
  }, [setEmotion, showBubble]);

  const handleDoubleClick = useCallback(() => {
    setEmotion("curious");
    setPerceiving(true);
    showBubble("让我康康~");
  }, [setEmotion, setPerceiving, showBubble]);

  return {
    handleMouseDown,
    handleMouseMove,
    handleMouseUp,
    handleClick,
    handleDoubleClick,
  };
}
