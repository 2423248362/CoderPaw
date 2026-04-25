import { motion, AnimatePresence } from "framer-motion";

interface PetBubbleProps {
  visible: boolean;
  message: string;
}

export function PetBubble({ visible, message }: PetBubbleProps) {
  return (
    <AnimatePresence>
      {visible && message && (
        <motion.div
          initial={{ opacity: 0, y: 10, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -10, scale: 0.9 }}
          transition={{ type: "spring", stiffness: 400, damping: 25 }}
          className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 min-w-48 max-w-80"
        >
          <div className="relative bg-cb-surface border border-cb-border rounded-2xl px-4 py-3 shadow-card">
            <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-cb-surface border-r border-b border-cb-border rotate-45" />

            <p className="text-sm text-cb-text leading-relaxed">
              {message}
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
