"use client";

import { motion } from "framer-motion";
import {
  MapPin,
  Calendar,
  Wallet,
  Compass,
  CheckCircle2,
  ChevronRight,
} from "lucide-react";
import type { ItineraryResponse } from "@/types";
import { parseDay, capitalize } from "@/lib/utils";

interface ItineraryOutputProps {
  data: ItineraryResponse;
}

const DAY_COLORS = [
  { border: "border-aurora-teal/30", dot: "bg-aurora-teal", glow: "rgba(0,212,184,0.15)", num: "text-aurora-teal" },
  { border: "border-aurora-blue/30", dot: "bg-aurora-blue", glow: "rgba(0,153,255,0.15)", num: "text-aurora-blue" },
  { border: "border-purple-500/30", dot: "bg-purple-500", glow: "rgba(124,58,237,0.15)", num: "text-purple-400" },
  { border: "border-amber-500/30", dot: "bg-amber-500", glow: "rgba(245,158,11,0.15)", num: "text-amber-400" },
  { border: "border-rose-500/30", dot: "bg-rose-500", glow: "rgba(244,63,94,0.15)", num: "text-rose-400" },
];

const BUDGET_LABELS: Record<string, string> = {
  low: "💰 Low",
  medium: "💳 Medium",
  high: "💎 High",
};

const INTEREST_LABELS: Record<string, string> = {
  adventure: "🏔️ Adventure",
  culture: "🏛️ Culture",
  relaxation: "🌊 Relaxation",
};

export default function ItineraryOutput({ data }: ItineraryOutputProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
    >
      {/* Header card */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 mb-6 relative overflow-hidden">
        {/* Background glow */}
        <div
          className="absolute top-0 right-0 w-64 h-64 rounded-full pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse, rgba(0,212,184,0.08), transparent 70%)",
          }}
        />
        <div className="relative z-10">
          <div className="flex items-start justify-between gap-4 mb-5">
            <div>
              <p className="text-xs text-aurora-teal uppercase tracking-[0.15em] font-mono mb-2">
                Your AI Itinerary
              </p>
              <h3
                className="text-3xl sm:text-4xl font-display font-semibold text-white/90"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {data.destination}
              </h3>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-aurora-teal/20 to-aurora-blue/20 border border-aurora-teal/20 flex items-center justify-center shrink-0">
              <Compass size={22} className="text-aurora-teal" strokeWidth={1.5} />
            </div>
          </div>

          {/* Meta pills */}
          <div className="flex flex-wrap gap-2">
            {[
              {
                icon: Calendar,
                text: `${data.days} ${Number(data.days) === 1 ? "Day" : "Days"}`,
              },
              { icon: Wallet, text: BUDGET_LABELS[data.budget] || capitalize(data.budget) },
              {
                icon: MapPin,
                text: INTEREST_LABELS[data.interests] || capitalize(data.interests),
              },
            ].map(({ icon: Icon, text }) => (
              <span
                key={text}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full glass-card text-xs text-white/60 border border-white/[0.06]"
              >
                <Icon size={11} className="text-aurora-teal" />
                {text}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Day cards - timeline */}
      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-[27px] top-6 bottom-6 w-px bg-gradient-to-b from-aurora-teal/30 via-aurora-blue/20 to-transparent hidden sm:block" />

        <div className="flex flex-col gap-4">
          {data.itinerary.map((dayRaw, i) => {
            const { dayLabel, content } = parseDay(dayRaw);
            const color = DAY_COLORS[i % DAY_COLORS.length];

            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex gap-4 sm:gap-5"
              >
                {/* Timeline dot */}
                <div className="hidden sm:flex flex-col items-center shrink-0">
                  <div
                    className={`w-[14px] h-[14px] rounded-full ${color.dot} ring-4 ring-ink-950 shrink-0 mt-5`}
                    style={{ boxShadow: `0 0 12px ${color.glow}` }}
                  />
                </div>

                {/* Card */}
                <div
                  className={`flex-1 glass-card rounded-2xl p-5 sm:p-6 border ${color.border} glass-card-hover`}
                  style={{ boxShadow: `0 4px 24px rgba(0,0,0,0.4), 0 0 40px ${color.glow}` }}
                >
                  {/* Day label */}
                  <div className="flex items-center gap-2 mb-4">
                    <span
                      className={`font-mono text-xs font-semibold ${color.num} uppercase tracking-widest`}
                    >
                      {dayLabel}
                    </span>
                    <ChevronRight size={12} className="text-white/20" />
                    <div className="flex-1 h-px bg-white/[0.06]" />
                    <CheckCircle2 size={14} className="text-white/20" />
                  </div>

                  {/* Content */}
                  <div className="text-sm text-white/65 leading-relaxed whitespace-pre-wrap">
                    {content}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Footer note */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: data.itinerary.length * 0.1 + 0.3 }}
        className="text-center text-xs text-white/20 mt-6 font-mono"
      >
        ✦ Generated by Gemini AI · Voyager AI
      </motion.p>
    </motion.div>
  );
}
