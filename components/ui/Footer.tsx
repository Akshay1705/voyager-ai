"use client";

import { Compass, Github, ExternalLink } from "lucide-react";

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/Akshay1705",
    icon: (
      <Github size={15} />
    ),
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/akshay-parekh1705/",
    icon: (
      <svg
        width="15"
        height="15"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: "Portfolio",
    href: "https://akshay-dev.vercel.app",
    icon: (
      <ExternalLink size={15} />
    ),
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.05] py-12 px-6 mt-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-aurora-teal to-aurora-blue flex items-center justify-center">
              <Compass size={14} className="text-ink-950" strokeWidth={2.5} />
            </div>
            <span
              className="font-display text-lg font-semibold text-white/80"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Voyager<span className="gradient-text">AI</span>
            </span>
          </div>

          {/* Nav links */}
          <div className="flex items-center gap-6 text-xs text-white/30">
            <a href="#generator" className="hover:text-white/60 transition-colors">
              Generator
            </a>
            <a href="#features" className="hover:text-white/60 transition-colors">
              Features
            </a>
            <a href="#how-it-works" className="hover:text-white/60 transition-colors">
              How It Works
            </a>
          </div>

          {/* Social icons */}
          <div className="flex items-center gap-3">
            {socialLinks.map(({ label, href, icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                title={label}
                className="w-8 h-8 rounded-lg glass-card flex items-center justify-center text-white/30 hover:text-white/70 transition-colors"
              >
                {icon}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/[0.04] text-center">
          <p className="text-xs text-white/20 font-mono">
            © {new Date().getFullYear()} Voyager AI · Built by{" "}
            <a
              href="https://akshay-dev.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-aurora-teal transition-colors"
            >
              Akshay Parekh
            </a>
            {" "}· Next.js + Gemini AI
          </p>
        </div>
      </div>
    </footer>
  );
}