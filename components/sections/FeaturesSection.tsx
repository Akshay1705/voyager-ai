"use client";

import { motion } from "framer-motion";
import { Zap, Map, Sliders, Smartphone, Brain, Clock } from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "Gemini AI Engine",
    desc: "Powered by Google's Gemini — delivers contextual, thoughtful travel recommendations tailored to your style.",
    color: "from-aurora-teal/20 to-aurora-teal/5",
    iconColor: "text-aurora-teal",
    glow: "rgba(0,212,184,0.15)",
  },
  {
    icon: Zap,
    title: "Instant Generation",
    desc: "Get a full multi-day itinerary in seconds. No research tabs, no decision fatigue.",
    color: "from-aurora-blue/20 to-aurora-blue/5",
    iconColor: "text-aurora-blue",
    glow: "rgba(0,153,255,0.15)",
  },
  {
    icon: Sliders,
    title: "Personalized Results",
    desc: "Choose your budget, interests, and duration. The AI shapes every day around your preferences.",
    color: "from-aurora-violet/20 to-aurora-violet/5",
    iconColor: "text-purple-400",
    glow: "rgba(124,58,237,0.15)",
  },
  {
    icon: Map,
    title: "Day-by-Day Plans",
    desc: "Structured day-wise breakdowns covering activities, dining, and travel so you're never lost.",
    color: "from-amber-500/20 to-amber-500/5",
    iconColor: "text-amber-400",
    glow: "rgba(245,158,11,0.15)",
  },
  {
    icon: Clock,
    title: "Flexible Duration",
    desc: "Planning a quick weekend or a 2-week odyssey? Choose 1 to 14 days — we've got you covered.",
    color: "from-rose-500/20 to-rose-500/5",
    iconColor: "text-rose-400",
    glow: "rgba(244,63,94,0.15)",
  },
  {
    icon: Smartphone,
    title: "Mobile-First Design",
    desc: "Access your itinerary on any device — phone, tablet, or desktop — beautifully formatted everywhere.",
    color: "from-aurora-teal/20 to-aurora-blue/5",
    iconColor: "text-aurora-teal",
    glow: "rgba(0,212,184,0.12)",
  },
];

export default function FeaturesSection() {
  return (
    <section id="features" className="py-24 px-6 relative">
      {/* Section glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] max-w-[600px] max-h-[600px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse, rgba(0,212,184,0.04) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-xs text-aurora-teal uppercase tracking-[0.2em] mb-4 font-mono">
            Why Voyager AI
          </p>
          <h2
            className="text-4xl sm:text-5xl font-display font-semibold text-white/90 mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Everything you need to{" "}
            <span className="gradient-text italic">travel smarter</span>
          </h2>
          <p className="text-white/40 max-w-xl mx-auto text-base leading-relaxed">
            Built for modern travelers who want less planning and more
            experiencing.
          </p>
        </motion.div>

        {/* Feature grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <div className="glass-card glass-card-hover rounded-2xl p-6 h-full group cursor-default">
                {/* Icon */}
                <div
                  className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br ${f.color} mb-5 transition-transform duration-300 group-hover:scale-110`}
                  style={{ boxShadow: `0 0 24px ${f.glow}` }}
                >
                  <f.icon size={22} className={f.iconColor} strokeWidth={1.8} />
                </div>
                <h3 className="text-white/90 font-medium text-base mb-2">
                  {f.title}
                </h3>
                <p className="text-white/40 text-sm leading-relaxed">{f.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
