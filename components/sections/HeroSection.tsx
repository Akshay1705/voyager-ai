"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles, MapPin, Globe } from "lucide-react";

const floatingBadges = [
  { icon: MapPin, text: "Goa", delay: 0, x: "10%", y: "30%" },
  { icon: Globe, text: "Tokyo", delay: 0.3, x: "82%", y: "25%" },
  { icon: Sparkles, text: "AI Powered", delay: 0.6, x: "75%", y: "70%" },
];

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-24">
      {/* Background aurora */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
      >
        {/* Main gradient blobs */}
        <motion.div
          className="absolute top-[-20%] left-[10%] w-[70vw] h-[70vw] max-w-[700px] max-h-[700px] rounded-full"
          style={{
            background:
              "radial-gradient(ellipse, rgba(0,212,184,0.12) 0%, transparent 70%)",
          }}
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.6, 1, 0.6],
          }}
          transition={{ duration: 8, ease: "easeInOut", repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-[-10%] right-[5%] w-[60vw] h-[60vw] max-w-[600px] max-h-[600px] rounded-full"
          style={{
            background:
              "radial-gradient(ellipse, rgba(0,153,255,0.10) 0%, transparent 70%)",
          }}
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.5, 0.9, 0.5],
          }}
          transition={{
            duration: 10,
            ease: "easeInOut",
            repeat: Infinity,
            delay: 2,
          }}
        />
        <motion.div
          className="absolute top-[40%] left-[-10%] w-[50vw] h-[50vw] max-w-[500px] max-h-[500px] rounded-full"
          style={{
            background:
              "radial-gradient(ellipse, rgba(124,58,237,0.08) 0%, transparent 70%)",
          }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.4, 0.8, 0.4],
          }}
          transition={{
            duration: 12,
            ease: "easeInOut",
            repeat: Infinity,
            delay: 4,
          }}
        />

        {/* Grid lines */}
        <div
          className="absolute inset-0 opacity-[0.09] pointer-events-none"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)
            `,
            backgroundSize: "80px 80px",
          }}
        />
      </div>

      {/* Floating badges */}
      {floatingBadges.map(({ icon: Icon, text, delay, x, y }) => (
        <motion.div
          key={text}
          className="absolute hidden lg:flex items-center gap-2 glass-card px-3 py-2 rounded-xl text-xs text-white/60 pointer-events-none"
          style={{ left: x, top: y }}
          initial={{ opacity: 0, y: 20 }}
          animate={{
            opacity: [0, 1, 1, 1],
            y: [20, 0, -8, 0],
          }}
          transition={{
            opacity: { duration: 0.6, delay: delay + 1.5 },
            y: {
              duration: 6,
              ease: "easeInOut",
              repeat: Infinity,
              delay: delay + 1.5,
            },
          }}
        >
          <Icon size={12} className="text-aurora-teal" />
          {text}
        </motion.div>
      ))}

      {/* Hero content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-aurora-teal/20 text-xs text-aurora-teal mb-8"
        >
          <Sparkles size={12} />
          <span>Powered by Gemini AI</span>
          <span className="w-1.5 h-1.5 rounded-full bg-aurora-teal animate-pulse-glow" />
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35, ease: "easeOut" }}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-display font-semibold leading-[1.05] tracking-tight mb-6"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Plan Smarter{" "}
          <span className="gradient-text italic">Journeys</span>
          <br />
          <span className="text-white/40 text-4xl sm:text-5xl md:text-6xl">
            with AI
          </span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55 }}
          className="text-base sm:text-lg text-white/50 max-w-xl mx-auto leading-relaxed mb-10 font-body"
        >
          Generate personalized travel itineraries instantly using AI-powered
          planning. Your next adventure, crafted in seconds.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.75 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#generator"
            className="btn-primary px-8 py-3.5 rounded-2xl text-sm font-medium relative z-10 flex items-center gap-2 w-full sm:w-auto justify-center"
          >
            <span className="relative z-10">Generate Itinerary</span>
            <ArrowRight size={16} className="relative z-10" />
          </a>
          <a
            href="#features"
            className="btn-secondary px-8 py-3.5 rounded-2xl text-sm font-medium flex items-center gap-2 w-full sm:w-auto justify-center"
          >
            Explore Features
          </a>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.1 }}
          className="mt-20 flex items-center justify-center gap-8 sm:gap-12 text-center"
        >
          {[
            { value: "50+", label: "Destinations" },
            { value: "3s", label: "Avg. generation" },
            { value: "∞", label: "Possibilities" },
          ].map(({ value, label }) => (
            <div key={label}>
              <p className="text-2xl font-display font-semibold gradient-text">
                {value}
              </p>
              <p className="text-xs text-white/30 mt-1 tracking-wide">{label}</p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-ink-950 to-transparent pointer-events-none" />
    </section>
  );
}
