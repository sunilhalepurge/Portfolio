"use client";

import React from "react";
import { motion } from "framer-motion";
import { GraduationCap, Calendar } from "lucide-react";

export default function Education() {
  return (
    <section 
      className="relative z-20 bg-[#121212] py-28 px-6 md:px-24 flex flex-col justify-center items-center border-t border-white/5 overflow-hidden"
    >
      {/* Decorative background glow */}
      <div className="absolute bottom-0 right-1/4 translate-y-1/2 w-96 h-96 rounded-full bg-purple-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl w-full">
        {/* Section Header */}
        <div className="mb-16 text-center md:text-left">
          <motion.span 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-xs font-semibold tracking-[0.3em] text-[#a78bfa] uppercase mb-4 block"
          >
            Pathways
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-2"
          >
            Career Journey
          </motion.h2>
        </div>

        {/* Education Timeline */}
        <div className="relative border-l-2 border-[#8b5cf6]/20 pl-8 md:pl-12 py-4 max-w-4xl">
          <div className="absolute left-[-2px] top-0 bottom-0 w-[2px] bg-gradient-to-b from-[#8b5cf6] via-[#ec4899] to-transparent shadow-[0_0_10px_rgba(139,92,246,0.3)]" />

          {/* B.E. Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative mb-12"
          >
            <div className="absolute -left-[43px] md:-left-[59px] top-1.5 flex items-center justify-center">
              <div className="w-6 h-6 rounded-full bg-[#121212] border-2 border-[#8b5cf6] flex items-center justify-center shadow-[0_0_15px_rgba(139,92,246,0.5)]">
                <GraduationCap className="w-3.5 h-3.5 text-[#8b5cf6]" />
              </div>
            </div>

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
              <div>
                <h3 className="text-lg md:text-xl font-bold text-white tracking-wide">
                  B.E. Artificial Intelligence & Machine Learning
                </h3>
                <span className="text-sm font-semibold text-[#a78bfa]">
                  S.J.C Institute of Technology
                </span>
              </div>
              <div className="flex items-center gap-1.5 text-xs font-mono text-[#a3a3a3] bg-white/5 border border-white/10 px-3 py-1 rounded-full w-fit">
                <Calendar className="w-3.5 h-3.5 text-[#a78bfa]" />
                2022 – 2026
              </div>
            </div>

            <div className="p-6 rounded-xl border border-white/5 bg-white/[0.01] hover:border-white/10 hover:bg-white/[0.02] transition-all duration-300">
              <div className="inline-block px-3 py-1 rounded bg-[#8b5cf6]/10 border border-[#8b5cf6]/30 text-[#c4b5fd] text-xs font-mono font-bold mb-3 shadow-[0_0_8px_rgba(139,92,246,0.1)]">
                CGPA: 9.07 / 10
              </div>
              <p className="text-sm text-[#a3a3a3] font-light leading-relaxed">
                Core coursework focusing on Deep Learning, Computer Vision, Multi-Agent Systems, NLP, and Data Structures. Developed solid foundations in system design, algorithms, and practical AI application pipelines.
              </p>
            </div>
          </motion.div>

          {/* PUC Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative mb-12"
          >
            <div className="absolute -left-[43px] md:-left-[59px] top-1.5 flex items-center justify-center">
              <div className="w-6 h-6 rounded-full bg-[#121212] border-2 border-[#ec4899] flex items-center justify-center shadow-[0_0_15px_rgba(236,72,153,0.3)]">
                <GraduationCap className="w-3.5 h-3.5 text-[#ec4899]" />
              </div>
            </div>

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
              <div>
                <h3 className="text-lg font-bold text-white tracking-wide">
                  PUC (12th Grade Science)
                </h3>
                <span className="text-sm font-semibold text-[#f472b6]">
                  Sri Channabasaveshwara Gurukula, Kardyala, Bidar
                </span>
              </div>
              <div className="flex items-center gap-1.5 text-xs font-mono text-[#a3a3a3] bg-white/5 border border-white/10 px-3 py-1 rounded-full w-fit">
                <Calendar className="w-3.5 h-3.5 text-[#f472b6]" />
                2020 – 2022
              </div>
            </div>

            <div className="p-6 rounded-xl border border-white/5 bg-white/[0.01] hover:border-white/10 hover:bg-white/[0.02] transition-all duration-300">
              <div className="inline-block px-3 py-1 rounded bg-[#ec4899]/10 border border-[#ec4899]/30 text-[#f472b6] text-xs font-mono font-bold mb-3 shadow-[0_0_8px_rgba(236,72,153,0.1)]">
                Percentage: 75.83%
              </div>
              <p className="text-sm text-[#a3a3a3] font-light leading-relaxed">
                Focused on fundamental sciences and mathematics, building logical thinking and mathematical modeling skills critical for subsequent machine learning study.
              </p>
            </div>
          </motion.div>

          {/* SSLC Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute -left-[43px] md:-left-[59px] top-1.5 flex items-center justify-center">
              <div className="w-6 h-6 rounded-full bg-[#121212] border-2 border-zinc-600 flex items-center justify-center shadow-[0_0_15px_rgba(113,113,122,0.3)]">
                <GraduationCap className="w-3.5 h-3.5 text-zinc-400" />
              </div>
            </div>

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
              <div>
                <h3 className="text-lg font-bold text-white tracking-wide">
                  SSLC (10th Grade)
                </h3>
                <span className="text-sm font-semibold text-zinc-400">
                  Vishwabharathi High School, Humnabad, Bidar
                </span>
              </div>
              <div className="flex items-center gap-1.5 text-xs font-mono text-[#a3a3a3] bg-white/5 border border-white/10 px-3 py-1 rounded-full w-fit">
                <Calendar className="w-3.5 h-3.5 text-zinc-400" />
                2020
              </div>
            </div>

            <div className="p-6 rounded-xl border border-white/5 bg-white/[0.01] hover:border-white/10 hover:bg-white/[0.02] transition-all duration-300">
              <div className="inline-block px-3 py-1 rounded bg-zinc-500/10 border border-zinc-500/30 text-zinc-300 text-xs font-mono font-bold mb-3 shadow-[0_0_8px_rgba(113,113,122,0.1)]">
                Percentage: 96.64%
              </div>
              <p className="text-sm text-[#a3a3a3] font-light leading-relaxed">
                Graduated with outstanding distinction, showcasing academic drive and dedication to problem-solving.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
