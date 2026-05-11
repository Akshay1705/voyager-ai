"use client";

import { motion } from "framer-motion";
import { Search, Cpu, Map } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Enter Your Details",
    desc: "Tell us your destination, trip duration, budget, and what kind of experiences excite you.",
    color: "text-aurora-teal",
    borderColor: "border-aurora-teal/30",
    glowColor: "rgba(0,212,184,0.2)",
  },
  {
    number: "02",
    icon: Cpu,
    title: "AI Crafts Your Plan",
    desc: "Gemini AI analyzes thousands of possibilities and builds a coherent, day-by-day itinerary tailored for you.",
    color: "text-aurora-blue",
    borderColor: "border-aurora-blue/30",
    glowColor: "rgba(0,153,255,0.2)",
  },
  {
    number: "03",
    icon: Map,
    title: "Explore & Go",
    desc: "Get your beautifully formatted itinerary instantly. Save, share, or just follow along on your trip.",
    color: "text-purple-400",
    borderColor: "border-purple-400/30",
    glowColor: "rgba(124,58,237,0.2)",
  },
];

export default function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-xs text-aurora-teal uppercase tracking-[0.2em] mb-4 font-mono">
            The Process
          </p>
          <h2
            className="text-4xl sm:text-5xl font-display font-semibold text-white/90 mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            From idea to{" "}
            <span className="gradient-text italic">itinerary in 3 steps</span>
          </h2>
        </motion.div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
          {/* Connector line (desktop) */}
          <div
            className="hidden md:block absolute top-12 left-[calc(16.66%+16px)] right-[calc(16.66%+16px)] h-px pointer-events-none"
            style={{
              background:
                "linear-gradient(90deg, rgba(0,212,184,0.4), rgba(0,153,255,0.4), rgba(124,58,237,0.4))",
            }}
          />

          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="relative flex flex-col items-center text-center"
            >
              {/* Icon circle */}
              <div
                className={`relative z-10 w-24 h-24 rounded-full glass-card border ${step.borderColor} flex items-center justify-center mb-6`}
                style={{ boxShadow: `0 0 32px ${step.glowColor}` }}
              >
                <step.icon size={28} className={step.color} strokeWidth={1.5} />

                {/* Step number */}
                <div
                  className={`absolute -top-1 -right-1 w-7 h-7 rounded-full glass-card border ${step.borderColor} flex items-center justify-center text-[10px] font-mono ${step.color} font-semibold`}
                >
                  {step.number}
                </div>
              </div>

              <h3 className="text-white/90 font-semibold text-lg mb-3">
                {step.title}
              </h3>
              <p className="text-white/40 text-sm leading-relaxed max-w-xs">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
