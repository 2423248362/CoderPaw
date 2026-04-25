export type PetEmotion =
  | "happy"
  | "calm"
  | "curious"
  | "worried"
  | "excited"
  | "sleeping";

export interface PetPosition {
  x: number;
  y: number;
}

export interface PetState {
  id: string;
  name: string;
  position: PetPosition;
  emotion: PetEmotion;
  isPerceiving: boolean;
  bubbleMessage: string | null;
  bubbleTimeout: ReturnType<typeof setTimeout> | null;
  experience: number;
  level: number;
  personality: "enthusiastic_geek";
  isDragging: boolean;
}

export interface PetEmotionConfig {
  animation: string;
  catchphrase: string;
  triggerConditions: string[];
}

export const EMOTION_MAP: Record<PetEmotion, PetEmotionConfig> = {
  happy: {
    animation: "bounce",
    catchphrase: "太棒了！今天的进度很顺利呀~",
    triggerConditions: ["task_completion_high", "suggestion_accepted"],
  },
  calm: {
    animation: "idle",
    catchphrase: "静静地看着你写代码...",
    triggerConditions: ["normal_work"],
  },
  curious: {
    animation: "head_tilt",
    catchphrase: "来，让我康康~",
    triggerConditions: ["user_click", "new_content_detected"],
  },
  worried: {
    animation: "sigh",
    catchphrase: "是不是卡住了？需要帮忙吗？",
    triggerConditions: ["unfinished_tasks", "suggestion_rejected"],
  },
  excited: {
    animation: "jump",
    catchphrase: "太棒了！！这可是硬骨头，你啃下来了！",
    triggerConditions: ["major_task_completed", "pet_level_up"],
  },
  sleeping: {
    animation: "breathe",
    catchphrase: "zzZ...",
    triggerConditions: ["do_not_disturb", "late_night"],
  },
};
