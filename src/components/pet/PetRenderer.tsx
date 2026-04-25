import { motion } from "framer-motion";
import type { PetEmotion } from "../../types/pet";
import { EMOTION_MAP } from "../../types/pet";

interface PetRendererProps {
  emotion: PetEmotion;
  isPerceiving?: boolean;
}

const EMOTION_COLORS: Record<PetEmotion, { primary: string; secondary: string; glow: string }> = {
  happy: { primary: "#4ade80", secondary: "#22c55e", glow: "rgba(74, 222, 128, 0.4)" },
  calm: { primary: "#60a5fa", secondary: "#3b82f6", glow: "rgba(96, 165, 250, 0.4)" },
  curious: { primary: "#fbbf24", secondary: "#f59e0b", glow: "rgba(251, 191, 36, 0.4)" },
  worried: { primary: "#f87171", secondary: "#ef4444", glow: "rgba(248, 113, 113, 0.4)" },
  excited: { primary: "#c084fc", secondary: "#a855f7", glow: "rgba(192, 132, 252, 0.4)" },
  sleeping: { primary: "#94a3b8", secondary: "#64748b", glow: "rgba(148, 163, 184, 0.2)" },
};

const ANIMATION_KEYFRAMES: Record<PetEmotion, string> = {
  happy: "bounce 0.6s ease-in-out infinite",
  calm: "float 3s ease-in-out infinite",
  curious: "tilt 1.2s ease-in-out infinite",
  worried: "sigh 2s ease-in-out infinite",
  excited: "jump 0.5s ease-in-out infinite",
  sleeping: "breathe 2.5s ease-in-out infinite",
};

export function PetRenderer({ emotion, isPerceiving }: PetRendererProps) {
  const colors = EMOTION_COLORS[emotion];
  const animation = ANIMATION_KEYFRAMES[emotion];

  return (
    <div className="relative" style={{ animation }}>
      <div
        className="relative w-24 h-24 rounded-[2rem] flex flex-col items-center justify-center overflow-hidden"
        style={{
          background: `linear-gradient(145deg, ${colors.primary}22, ${colors.secondary}11)`,
          border: `2px solid ${colors.primary}60`,
          boxShadow: isPerceiving
            ? `0 0 30px ${colors.glow}, 0 0 60px ${colors.glow}, 0 0 90px ${colors.glow}40`
            : `0 0 20px ${colors.glow}40, 0 8px 32px rgba(0,0,0,0.3)`,
        }}
      >
        <PetFace emotion={emotion} color={colors.primary} />
      </div>

      {isPerceiving && (
        <div
          className="absolute -top-1 -right-1 w-5 h-5 rounded-full border-2 border-black animate-ping"
          style={{ backgroundColor: colors.primary }}
        />
      )}
      {isPerceiving && (
        <div
          className="absolute -top-1 -right-1 w-5 h-5 rounded-full border-2 border-black"
          style={{ backgroundColor: colors.primary }}
        />
      )}

      <div
        className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-4 h-1.5 rounded-full blur-sm"
        style={{ backgroundColor: colors.primary, opacity: 0.3 }}
      />
    </div>
  );
}

function PetFace({ emotion, color }: { emotion: PetEmotion; color: string }) {
  if (emotion === "sleeping") {
    return (
      <svg width="72" height="72" viewBox="0 0 72 72" fill="none">
        <circle cx="26" cy="36" r="4" fill={color} opacity="0.3" />
        <circle cx="46" cy="36" r="4" fill={color} opacity="0.3" />
        <path d="M30 48 Q36 44 42 48" stroke={color} strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.6" />
        <text x="50" y="22" fontSize="10" fill={color} fontFamily="monospace" opacity="0.7">Z</text>
        <text x="58" y="16" fontSize="8" fill={color} fontFamily="monospace" opacity="0.5">z</text>
        <text x="64" y="12" fontSize="6" fill={color} fontFamily="monospace" opacity="0.3">z</text>
      </svg>
    );
  }

  if (emotion === "worried") {
    return (
      <svg width="72" height="72" viewBox="0 0 72 72" fill="none">
        <ellipse cx="24" cy="34" rx="6" ry="7" fill="white" />
        <ellipse cx="48" cy="34" rx="6" ry="7" fill="white" />
        <circle cx="24" cy="35" r="3" fill="#1a1a24" />
        <circle cx="48" cy="35" r="3" fill="#1a1a24" />
        <path d="M14 24 Q24 28 30 24" stroke={color} strokeWidth="2.5" strokeLinecap="round" fill="none" />
        <path d="M42 24 Q48 28 58 24" stroke={color} strokeWidth="2.5" strokeLinecap="round" fill="none" />
        <path d="M28 50 Q36 46 44 50" stroke={color} strokeWidth="2" strokeLinecap="round" fill="none" />
      </svg>
    );
  }

  if (emotion === "curious") {
    return (
      <svg width="72" height="72" viewBox="0 0 72 72" fill="none">
        <ellipse cx="22" cy="36" rx="7" ry="8" fill="white" />
        <ellipse cx="50" cy="36" rx="7" ry="8" fill="white" />
        <circle cx="24" cy="36" r="4" fill="#1a1a24" />
        <circle cx="52" cy="36" r="4" fill="#1a1a24" />
        <circle cx="25" cy="34" r="1.5" fill="white" />
        <circle cx="53" cy="34" r="1.5" fill="white" />
        <path d="M30 52 Q36 56 42 52" stroke={color} strokeWidth="2.5" strokeLinecap="round" fill="none" />
        <circle cx="62" cy="20" r="6" fill="none" stroke={color} strokeWidth="1.5" opacity="0.6" />
        <line x1="67" y1="25" x2="70" y2="28" stroke={color} strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
      </svg>
    );
  }

  if (emotion === "excited") {
    return (
      <svg width="72" height="72" viewBox="0 0 72 72" fill="none">
        <ellipse cx="22" cy="36" rx="7" ry="8" fill="white" />
        <ellipse cx="50" cy="36" rx="7" ry="8" fill="white" />
        <circle cx="24" cy="36" r="4" fill="#1a1a24" />
        <circle cx="52" cy="36" r="4" fill="#1a1a24" />
        <circle cx="26" cy="33" r="2" fill="white" />
        <circle cx="54" cy="33" r="2" fill="white" />
        <path d="M26 50 Q36 60 46 50" stroke={color} strokeWidth="3" strokeLinecap="round" fill="none" />
        {[15, 8, 3, 58, 65].map((x, i) => (
          <circle key={i} cx={x} cy={i === 2 ? 12 : i === 3 ? 18 : 24} r="2" fill={color} opacity={i === 2 ? 0.8 : 0.5} />
        ))}
      </svg>
    );
  }

  // default: happy / calm
  return (
    <svg width="72" height="72" viewBox="0 0 72 72" fill="none">
      <ellipse cx="22" cy="36" rx="7" ry="8" fill="white" />
      <ellipse cx="50" cy="36" rx="7" ry="8" fill="white" />
      <circle cx="24" cy="36" r="4" fill="#1a1a24" />
      <circle cx="52" cy="36" r="4" fill="#1a1a24" />
      <circle cx="26" cy="34" r="1.5" fill="white" />
      <circle cx="54" cy="34" r="1.5" fill="white" />
      <path d="M26 50 Q36 58 46 50" stroke={color} strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <ellipse cx="12" cy="44" rx="6" ry="4" fill={color} opacity="0.15" />
      <ellipse cx="60" cy="44" rx="6" ry="4" fill={color} opacity="0.15" />
    </svg>
  );
}
