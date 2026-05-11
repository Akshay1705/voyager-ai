"use client";

import { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { RefreshCw } from "lucide-react";
import ItineraryForm from "@/components/forms/ItineraryForm";
import ItineraryOutput from "@/components/sections/ItineraryOutput";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import Toast from "@/components/ui/Toast";
import DownloadPDFButton from "@/components/ui/DownloadPDFButton";
import { useItinerary } from "@/hooks/useItinerary";
import type { FormState } from "@/types";

export default function GeneratorSection() {
  const { itinerary, isLoading, error, generate, reset } = useItinerary();
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  useEffect(() => {
    if (error) setToastMsg(error);
  }, [error]);
  const outputRef = useRef<HTMLDivElement>(null);

  const handleSubmit = async (form: FormState) => {
    await generate(form);
    setTimeout(() => {
      outputRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 300);
  };

  return (
    <section id="generator" className="py-24 px-6 relative">
      {/* Ambient glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
      >
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] max-w-[800px] max-h-[800px] rounded-full"
          style={{
            background:
              "radial-gradient(ellipse, rgba(0,153,255,0.05) 0%, transparent 70%)",
          }}
        />
      </div>

      <div className="max-w-3xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-10"
        >
          <p className="text-xs text-aurora-teal uppercase tracking-[0.2em] mb-4 font-mono">
            AI Generator
          </p>
          <h2
            className="text-4xl sm:text-5xl font-display font-semibold text-white/90 mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Build your{" "}
            <span className="gradient-text italic">perfect itinerary</span>
          </h2>
          <p className="text-white/40 text-base max-w-md mx-auto">
            Fill in the details below and let Gemini AI craft your personalised
            day-by-day travel plan.
          </p>
        </motion.div>

        {/* Form */}
        <ItineraryForm onSubmit={handleSubmit} isLoading={isLoading} />

        {/* Loading */}
        {isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-8"
          >
            <LoadingSpinner />
          </motion.div>
        )}

        {/* Output */}
        {itinerary && !isLoading && (
          <div ref={outputRef} className="mt-10">
            <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
              <h3 className="text-lg font-semibold text-white/80">
                Your Itinerary
              </h3>
              <div className="flex items-center gap-3">
                <DownloadPDFButton data={itinerary} />
                <button
                  onClick={reset}
                  className="btn-secondary flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm"
                >
                  <RefreshCw size={13} />
                  Generate New
                </button>
              </div>
            </div>
            <ItineraryOutput data={itinerary} />
          </div>
        )}
      </div>

      <Toast message={toastMsg} onDismiss={() => setToastMsg(null)} />
    </section>
  );
}