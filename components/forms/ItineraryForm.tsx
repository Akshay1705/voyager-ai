"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  Calendar,
  Wallet,
  Sparkles,
  Mountain,
  Landmark,
  Waves,
  ArrowRight,
  Loader2,
} from "lucide-react";
import type { Budget, Interest, FormState, InterestOption } from "@/types";

const INTEREST_OPTIONS: InterestOption[] = [
  {
    value: "adventure",
    label: "Adventure",
    icon: "Mountain",
    description: "Hiking, sports & thrills",
    color: "border-amber-500/30 hover:border-amber-400/60 data-[selected=true]:border-amber-400/80 data-[selected=true]:bg-amber-500/10",
  },
  {
    value: "culture",
    label: "Culture",
    icon: "Landmark",
    description: "History, art & heritage",
    color: "border-aurora-violet/30 hover:border-purple-400/60 data-[selected=true]:border-purple-400/80 data-[selected=true]:bg-purple-500/10",
  },
  {
    value: "relaxation",
    label: "Relaxation",
    icon: "Waves",
    description: "Beaches, spas & leisure",
    color: "border-aurora-blue/30 hover:border-aurora-blue/60 data-[selected=true]:border-aurora-blue/80 data-[selected=true]:bg-aurora-blue/10",
  },
];

const INTEREST_ICONS: Record<string, React.ElementType> = {
  Mountain,
  Landmark,
  Waves,
};

const INTEREST_ICON_COLORS: Record<Interest, string> = {
  adventure: "text-amber-400",
  culture: "text-purple-400",
  relaxation: "text-aurora-blue",
};

interface ItineraryFormProps {
  onSubmit: (form: FormState) => void;
  isLoading: boolean;
}

const DEFAULT_FORM: FormState = {
  destination: "",
  days: "3",
  budget: "medium",
  interests: null,
};

export default function ItineraryForm({
  onSubmit,
  isLoading,
}: ItineraryFormProps) {
  const [form, setForm] = useState<FormState>(DEFAULT_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>(
    {}
  );

  const validate = (): boolean => {
    const newErrors: typeof errors = {};
    if (!form.destination.trim())
      newErrors.destination = "Please enter a destination.";
    if (!form.interests) newErrors.interests = "Please select an interest.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit(form);
  };

  return (
    <motion.form
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.7 }}
      onSubmit={handleSubmit}
      noValidate
      className="glass-card rounded-3xl p-6 sm:p-8"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-6">
        {/* Destination */}
        <div className="sm:col-span-2">
          <label className="block text-xs text-white/40 uppercase tracking-[0.15em] mb-2.5 font-mono">
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={11} className="text-aurora-teal" />
              Destination
            </span>
          </label>
          <div className="relative">
            <input
              type="text"
              placeholder="e.g. Goa, Tokyo, Paris…"
              value={form.destination}
              onChange={(e) => {
                setForm({ ...form, destination: e.target.value });
                if (errors.destination)
                  setErrors({ ...errors, destination: undefined });
              }}
              disabled={isLoading}
              className={`w-full bg-white/[0.04] border ${
                errors.destination
                  ? "border-rose-500/50"
                  : "border-white/[0.08]"
              } rounded-xl px-4 py-3.5 text-sm text-white/90 placeholder-white/20 outline-none focus:border-aurora-teal/50 focus:bg-white/[0.06] transition-all duration-200 disabled:opacity-50`}
            />
          </div>
          {errors.destination && (
            <p className="text-rose-400 text-xs mt-1.5">{errors.destination}</p>
          )}
        </div>

        {/* Duration */}
        <div>
          <label className="block text-xs text-white/40 uppercase tracking-[0.15em] mb-2.5 font-mono">
            <span className="inline-flex items-center gap-1.5">
              <Calendar size={11} className="text-aurora-teal" />
              Duration
            </span>
          </label>
          <select
            value={form.days}
            onChange={(e) => setForm({ ...form, days: e.target.value })}
            disabled={isLoading}
            className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-3.5 text-sm text-white/80 outline-none focus:border-aurora-teal/50 focus:bg-white/[0.06] transition-all duration-200 disabled:opacity-50 appearance-none cursor-pointer"
          >
            {Array.from({ length: 14 }, (_, i) => i + 1).map((d) => (
              <option key={d} value={String(d)} className="bg-ink-800">
                {d} {d === 1 ? "Day" : "Days"}
              </option>
            ))}
          </select>
        </div>

        {/* Budget */}
        <div>
          <label className="block text-xs text-white/40 uppercase tracking-[0.15em] mb-2.5 font-mono">
            <span className="inline-flex items-center gap-1.5">
              <Wallet size={11} className="text-aurora-teal" />
              Budget
            </span>
          </label>
          <select
            value={form.budget}
            onChange={(e) =>
              setForm({ ...form, budget: e.target.value as Budget })
            }
            disabled={isLoading}
            className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-3.5 text-sm text-white/80 outline-none focus:border-aurora-teal/50 focus:bg-white/[0.06] transition-all duration-200 disabled:opacity-50 appearance-none cursor-pointer"
          >
            <option value="low" className="bg-ink-800">
              💰 Low — Budget travel
            </option>
            <option value="medium" className="bg-ink-800">
              💳 Medium — Balanced
            </option>
            <option value="high" className="bg-ink-800">
              💎 High — Luxury
            </option>
          </select>
        </div>
      </div>

      {/* Interests */}
      <div className="mb-7">
        <label className="block text-xs text-white/40 uppercase tracking-[0.15em] mb-3 font-mono">
          <span className="inline-flex items-center gap-1.5">
            <Sparkles size={11} className="text-aurora-teal" />
            Travel Interest
          </span>
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {INTEREST_OPTIONS.map((opt) => {
            const Icon = INTEREST_ICONS[opt.icon];
            const isSelected = form.interests === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                data-selected={isSelected}
                onClick={() => {
                  setForm({ ...form, interests: opt.value });
                  if (errors.interests)
                    setErrors({ ...errors, interests: undefined });
                }}
                disabled={isLoading}
                className={`relative flex flex-col items-center gap-2.5 p-4 rounded-2xl border transition-all duration-200 text-center group disabled:opacity-50 ${opt.color} ${
                  isSelected ? "" : "bg-white/[0.02]"
                }`}
              >
                {/* Selected indicator */}
                {isSelected && (
                  <motion.div
                    layoutId="interest-indicator"
                    className="absolute inset-0 rounded-2xl"
                    style={{
                      background:
                        "radial-gradient(ellipse at center, rgba(255,255,255,0.04), transparent)",
                    }}
                  />
                )}
                <Icon
                  size={22}
                  strokeWidth={1.6}
                  className={`${INTEREST_ICON_COLORS[opt.value]} transition-transform duration-200 group-hover:scale-110 ${isSelected ? "scale-110" : ""}`}
                />
                <div>
                  <p
                    className={`text-sm font-medium transition-colors ${isSelected ? "text-white" : "text-white/60"}`}
                  >
                    {opt.label}
                  </p>
                  <p className="text-xs text-white/30 mt-0.5">
                    {opt.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
        {errors.interests && (
          <p className="text-rose-400 text-xs mt-2">{errors.interests}</p>
        )}
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={isLoading}
        className="btn-primary w-full py-4 rounded-2xl text-sm font-semibold flex items-center justify-center gap-2.5 relative z-10"
      >
        <span className="relative z-10 flex items-center gap-2">
          {isLoading ? (
            <>
              <Loader2 size={16} className="animate-spin" />
              Generating…
            </>
          ) : (
            <>
              Generate Itinerary
              <ArrowRight size={16} />
            </>
          )}
        </span>
      </button>
    </motion.form>
  );
}
