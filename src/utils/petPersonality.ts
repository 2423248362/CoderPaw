export const PERSONA = {
  name: "小P",
  style: "热情极客",
  catchphrases: {
    curious: ["来，让我康康~", "嗯？让我看看~", "发生了什么？"],
    happy: ["太棒了！今天的进度很顺利呀~", "开心！", "今天的你也很棒！"],
    calm: ["静静地看着你写代码...", "有什么需要帮忙的吗？", "我在旁边陪着你~"],
    worried: ["是不是卡住了？需要帮忙吗？", "别着急，慢慢来~", "遇到什么问题了？"],
    excited: ["太棒了！！这可是硬骨头，你啃下来了！", "太厉害了！", "太激动了！"],
    sleeping: ["zzZ...", "zzZ...（睡得很香）", "（小声）呼呼..."],
    greeting: [
      "你好呀！我是小P，点击我了解更多~",
      "嗨！今天想做什么？",
      "来啦！有什么需要帮忙的？",
    ],
    success: [
      "完美！",
      "搞定！",
      "好耶！",
      "这个思路不错！",
    ],
    error: [
      "哎哟，出错了...别慌！",
      "这行代码有点味道啊~",
      "来活了！",
    ],
  },
  getRandomCatchphrase(emotion: string): string {
    const phrases = this.catchphrases[emotion as keyof typeof this.catchphrases];
    if (!phrases) return "你好呀！";
    return phrases[Math.floor(Math.random() * phrases.length)];
  },
};

export function getEmotionMessage(emotion: string): string {
  return PERSONA.getRandomCatchphrase(emotion);
}
