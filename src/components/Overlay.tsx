"use client";

import React from "react";
import { motion, MotionValue, useTransform } from "framer-motion";

interface OverlayProps {
  scrollYProgress: MotionValue<number>;
}

export default function Overlay({ scrollYProgress }: OverlayProps) {
  const opacity1 = useTransform(scrollYProgress, [0, 0.08, 0.18, 0.22], [1, 1, 0, 0]);
  const y1 = useTransform(scrollYProgress, [0, 0.22], [0, -80]);
  const opacity2 = useTransform(scrollYProgress, [0.22, 0.28, 0.44, 0.52], [0, 1, 1, 0]);
  const y2 = useTransform(scrollYProgress, [0.22, 0.52], [80, -80]);
  const opacity3 = useTransform(scrollYProgress, [0.52, 0.58, 0.74, 0.82], [0, 1, 1, 0]);
  const y3 = useTransform(scrollYProgress, [0.52, 0.82], [80, -80]);

  return (
    <div className="absolute inset-0 pointer-events-none z-10 w-full h-full">
      <div className="sticky top-0 w-full h-screen flex flex-col justify-center items-center px-6 md:px-16 overflow-hidden">

        {/* ── Section 1: Hero ── */}
        <motion.div
          style={{ opacity: opacity1, y: y1 }}
          className="absolute inset-0 flex flex-col justify-center items-center text-center p-6"
        >
          {/* Eyebrow */}
          <span className="text-xs font-semibold tracking-[0.35em] text-[#a78bfa] uppercase mb-4">
            Portfolio
          </span>

          {/* Name - only SUNIL */}
          <h1 className="text-6xl md:text-[10rem] font-bold tracking-tight text-white leading-none mb-3">
            SUNIL
          </h1>

          {/* Job role — elegant white letters only, no box, premium typography */}
          <p className="text-xl md:text-3xl font-bold tracking-[0.3em] text-white uppercase mb-8">
            AI/ML Engineer
          </p>

          {/* Specialty highlights with electric blue / purple glow */}
          <div className="flex flex-wrap justify-center gap-3 max-w-2xl mb-10 pointer-events-auto">
            <span className="px-4 py-1.5 rounded-full text-xs md:text-sm font-semibold tracking-wider bg-[#3b82f6]/10 border border-[#3b82f6]/30 text-[#60a5fa] shadow-[0_0_15px_rgba(59,130,246,0.15)] transition-all duration-300 hover:bg-[#3b82f6]/20">
              Generative AI
            </span>
            <span className="px-4 py-1.5 rounded-full text-xs md:text-sm font-semibold tracking-wider bg-[#8b5cf6]/10 border border-[#8b5cf6]/30 text-[#a78bfa] shadow-[0_0_15px_rgba(139,92,246,0.15)] transition-all duration-300 hover:bg-[#8b5cf6]/20">
              Agentic AI
            </span>
            <span className="px-4 py-1.5 rounded-full text-xs md:text-sm font-semibold tracking-wider bg-[#3b82f6]/10 border border-[#3b82f6]/30 text-[#60a5fa] shadow-[0_0_15px_rgba(59,130,246,0.15)] transition-all duration-300 hover:bg-[#3b82f6]/20">
              Computer Vision
            </span>
            <span className="px-4 py-1.5 rounded-full text-xs md:text-sm font-semibold tracking-wider bg-[#8b5cf6]/10 border border-[#8b5cf6]/30 text-[#a78bfa] shadow-[0_0_15px_rgba(139,92,246,0.15)] transition-all duration-300 hover:bg-[#8b5cf6]/20">
              Intelligent Systems
            </span>
          </div>

          {/* Contact Information with attractive highlight colors */}
          <div className="flex flex-col sm:flex-row items-center gap-4 text-xs md:text-sm font-mono pointer-events-auto mb-16">
            <a
              href="mailto:sunilhalepurge001@gmail.com"
              className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#3b82f6]/40 bg-[#3b82f6]/10 text-[#60a5fa] hover:bg-[#3b82f6]/20 hover:border-[#60a5fa] hover:text-white transition-all duration-300 shadow-[0_0_15px_rgba(59,130,246,0.1)]"
            >
              <span>📧</span> sunilhalepurge001@gmail.com
            </a>
            <a
              href="tel:+918217256347"
              className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#8b5cf6]/40 bg-[#8b5cf6]/10 text-[#a78bfa] hover:bg-[#8b5cf6]/20 hover:border-[#a78bfa] hover:text-white transition-all duration-300 shadow-[0_0_15px_rgba(139,92,246,0.1)]"
            >
              <span>📱</span> +91 8217256347
            </a>
          </div>

          {/* Scroll indicator — electric blue glow, bouncing */}
          <div className="absolute bottom-8 flex flex-col items-center gap-2 pointer-events-auto">
            <span className="text-[10px] font-mono tracking-[0.3em] text-[#60a5fa] uppercase drop-shadow-[0_0_8px_rgba(59,130,246,0.5)]">
              Scroll to explore
            </span>
            <div className="w-6 h-10 border border-[#3b82f6]/40 rounded-full flex justify-center p-1.5 shadow-[0_0_15px_rgba(59,130,246,0.2)]">
              <motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                className="w-1.5 h-2.5 bg-[#60a5fa] rounded-full shadow-[0_0_8px_rgba(96,165,250,0.8)]"
              />
            </div>
          </div>
        </motion.div>

        {/* ── Section 2: Left ── */}
        <motion.div
          style={{ opacity: opacity2, y: y2 }}
          className="absolute left-6 md:left-24 max-w-xl flex flex-col items-start p-6"
        >
          <span className="text-xs font-semibold tracking-[0.2em] text-[#818cf8] uppercase mb-3">
            01 / MISSION
          </span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white leading-tight mb-4">
            I build intelligent agentic systems.
          </h2>
          <p className="text-white/80 text-sm md:text-base leading-relaxed font-light">
            Designing real-time CNN and YOLOv8 computer vision models alongside advanced multi-agent workflows, prompt engineering, and context-aware RAG pipelines that reduce search time by 85%.
          </p>
        </motion.div>

        {/* ── Section 3: Right ── */}
        <motion.div
          style={{ opacity: opacity3, y: y3 }}
          className="absolute right-6 md:right-24 max-w-xl flex flex-col items-end text-right p-6"
        >
          <span className="text-xs font-semibold tracking-[0.2em] text-[#c084fc] uppercase mb-3">
            02 / LIFECYCLE
          </span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white leading-tight mb-4">
            From model training to production.
          </h2>
          <p className="text-white/80 text-sm md:text-base leading-relaxed font-light max-w-md">
            Deploying robust, edge-optimized pipelines with sub-100ms inference latencies utilizing FastAPI, Docker, and MLOps frameworks like MLflow.
          </p>
        </motion.div>

      </div>
    </div>
  );
}
