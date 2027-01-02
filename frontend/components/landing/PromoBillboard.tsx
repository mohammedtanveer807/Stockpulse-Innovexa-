"use client";

import React from "react";
import { motion } from "framer-motion";

const NAMES = [
  "MOHAMMED TANVEER",
  "MOHAMED THOUQEER",
  "FAIZAN KHAN F",
  "GURUMURTHY Y",
];

const MARQUEE_TEXT =
  "MOHAMMED TANVEER - MOHAMED THOUQEER, FAIZAN KHAN F, GURUMURTHY Y  •  INNOVATION  •  TECHNOLOGY  •  LEADERSHIP  •  ";

export function PromoBillboard() {
  return (
    <section
      aria-label="INNOVEXA Promotional Billboard"
      className="relative w-full overflow-hidden bg-[#05070B] text-white border-y border-white/10"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            "linear-gradient(rgba(59,130,246,0.18) 1px, transparent 1px), linear-gradient(90deg, rgba(226,232,240,0.08) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />
      <div className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[900px] h-[360px] rounded-full bg-blue-600/20 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 w-[420px] h-[260px] rounded-full bg-sky-400/10 blur-[100px]" />

      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-16 pb-12 sm:pt-20 sm:pb-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-blue-400/30 bg-white/5 backdrop-blur-sm text-[11px] sm:text-xs font-semibold uppercase tracking-[0.26em] text-slate-200 mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_12px_rgba(59,130,246,0.95)]" />
          INNOVEXA &bull; STOCKPULSE
        </motion.div>

        <div className="space-y-1 sm:space-y-2" style={{ perspective: "1200px" }}>
          {NAMES.map((name, idx) => (
            <motion.h2
              key={name}
              initial={{ opacity: 0, y: 28, rotateX: 16 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.65,
                delay: idx * 0.09,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="promo-shimmer font-black uppercase tracking-[-0.03em] leading-[0.95] select-none break-words"
              style={{
                fontSize: "clamp(2.1rem, 7.2vw, 6.4rem)",
                textShadow: "0 18px 42px rgba(0, 0, 0, 0.65)",
              }}
            >
              {name}
            </motion.h2>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="mt-10 flex flex-col items-center gap-4"
        >
          <div className="h-[1px] w-28 sm:w-44 bg-gradient-to-r from-transparent via-blue-400 to-transparent" />
          <p className="text-lg sm:text-2xl lg:text-3xl font-light tracking-[0.08em] text-slate-200">
            &ldquo;Building Ideas. Creating Impact.&rdquo;
          </p>
        </motion.div>
      </div>

      <div className="relative z-10 w-full border-t border-white/10 bg-[#080C14]/90 py-4 overflow-hidden">
        <div className="promo-marquee flex whitespace-nowrap w-max">
          <span className="text-xs sm:text-sm md:text-base font-bold uppercase tracking-[0.22em] text-slate-200 pr-4">
            {MARQUEE_TEXT}
          </span>
          <span className="text-xs sm:text-sm md:text-base font-bold uppercase tracking-[0.22em] text-blue-400 pr-4">
            {MARQUEE_TEXT}
          </span>
        </div>
      </div>

      <style jsx>{`
        .promo-shimmer {
          background: linear-gradient(
            110deg,
            #ffffff 0%,
            #e2e8f0 32%,
            #60a5fa 46%,
            #ffffff 54%,
            #cbd5e1 68%,
            #ffffff 100%
          );
          background-size: 240% 100%;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation: shimmerSweep 6.5s linear infinite;
        }
        .promo-marquee {
          animation: marqueeScroll 28s linear infinite;
          will-change: transform;
        }
        .promo-marquee:hover {
          animation-play-state: paused;
        }
        @keyframes shimmerSweep {
          0% {
            background-position: 120% 0;
          }
          100% {
            background-position: -120% 0;
          }
        }
        @keyframes marqueeScroll {
          0% {
            transform: translate3d(0, 0, 0);
          }
          100% {
            transform: translate3d(-50%, 0, 0);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .promo-shimmer,
          .promo-marquee {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}
