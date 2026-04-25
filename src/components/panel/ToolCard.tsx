import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface ToolCardProps {
  title: string;
  description: string;
  icon: typeof import("lucide-react").Braces;
  component: ReactNode;
}

export function ToolCard({ title, description, icon: Icon, component }: ToolCardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="card p-4 cursor-pointer"
    >
      <div className="flex items-center gap-3 mb-2">
        <div className="w-8 h-8 rounded-lg bg-cb-accent/10 flex items-center justify-center">
          <Icon size={16} className="text-cb-accent" />
        </div>
        <div>
          <div className="text-sm font-medium text-cb-text">{title}</div>
          <div className="text-xs text-cb-text-muted">{description}</div>
        </div>
      </div>
      {component}
    </motion.div>
  );
}
