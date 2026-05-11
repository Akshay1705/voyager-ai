"use client";

import { motion, AnimatePresence } from "framer-motion";
import { AlertCircle, X } from "lucide-react";

interface ToastProps {
  message: string | null;
  onDismiss: () => void;
}

export default function Toast({ message, onDismiss }: ToastProps) {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.95 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-[90vw] max-w-md"
        >
          <div className="glass-card rounded-2xl px-5 py-4 flex items-start gap-3 border border-rose-500/20 bg-rose-500/5">
            <AlertCircle
              size={18}
              className="text-rose-400 shrink-0 mt-0.5"
            />
            <p className="text-sm text-rose-300 leading-relaxed flex-1">
              {message}
            </p>
            <button
              onClick={onDismiss}
              className="text-white/30 hover:text-white/70 transition-colors shrink-0"
              aria-label="Dismiss"
            >
              <X size={16} />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
