"use client";

import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";

export default function LoadingSpinner() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center justify-center gap-6 py-16"
    >
      {/* Orbital rings */}
      <div className="relative w-20 h-20 flex items-center justify-center">
        {/* Outer ring */}
        <motion.div
          className="absolute w-20 h-20 rounded-full border border-aurora-teal/20"
          animate={{ rotate: 360 }}
          transition={{ duration: 4, ease: "linear", repeat: Infinity }}
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-aurora-teal shadow-[0_0_8px_rgba(0,212,184,0.8)]" />
        </motion.div>

        {/* Middle ring */}
        <motion.div
          className="absolute w-12 h-12 rounded-full border border-aurora-blue/20"
          animate={{ rotate: -360 }}
          transition={{ duration: 3, ease: "linear", repeat: Infinity }}
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-aurora-blue shadow-[0_0_6px_rgba(0,153,255,0.8)]" />
        </motion.div>

        {/* Core */}
        <motion.div
          className="w-6 h-6 rounded-full bg-gradient-to-br from-aurora-teal to-aurora-blue"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 2, ease: "easeInOut", repeat: Infinity }}
          style={{ boxShadow: "0 0 20px rgba(0,212,184,0.4)" }}
        />
      </div>

      <div className="text-center">
        <p className="text-white/80 font-medium tracking-wide text-sm mb-1">
          Generating your AI itinerary...
        </p>
        <p className="text-white/30 text-xs">
          Powered by Gemini AI — this may take a moment
        </p>
      </div>

      {/* Shimmer bar */}
      <div className="w-48 h-1 rounded-full overflow-hidden bg-white/5">
        <motion.div
          className="h-full bg-gradient-to-r from-aurora-teal via-aurora-blue to-aurora-teal"
          animate={{ x: ["-100%", "200%"] }}
          transition={{ duration: 1.8, ease: "easeInOut", repeat: Infinity }}
          style={{ width: "50%" }}
        />
      </div>
    </motion.div>
  );
}
