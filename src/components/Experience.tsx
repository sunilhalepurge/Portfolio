"use client";

import React from "react";
import { motion } from "framer-motion";
import { Calendar, CheckCircle2 } from "lucide-react";

export default function Experience() {
  return (
    <section 
      className="relative z-20 bg-[#121212] py-28 px-6 md:px-24 flex flex-col justify-center items-center border-t border-white/5 overflow-hidden"
    >
      {/* Decorative background glow */}
      <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-blue-500/5 blur-[150px] pointer-events-none" />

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
            Journey
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-2"
          >
            Professional Experience
          </motion.h2>
        </div>

        {/* Glowing vertical timeline container */}
        <div className="relative border-l-2 border-[#3b82f6]/20 pl-8 md:pl-12 py-4 max-w-4xl">
          {/* Glowing linear background line */}
          <div className="absolute left-[-2px] top-0 bottom-0 w-[2px] bg-gradient-to-b from-[#3b82f6] via-[#8b5cf6] to-transparent shadow-[0_0_10px_rgba(59,130,246,0.3)]" />

          {/* Internship node */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            {/* Timeline Dot & Outer Ring */}
            <div className="absolute -left-[43px] md:-left-[59px] top-1.5 flex items-center justify-center">
              <div className="w-6 h-6 rounded-full bg-[#121212] border-2 border-[#3b82f6] flex items-center justify-center shadow-[0_0_15px_rgba(59,130,246,0.5)]">
                <div className="w-2.5 h-2.5 rounded-full bg-[#3b82f6] animate-pulse" />
              </div>
            </div>

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
              <div>
                <h3 className="text-xl md:text-2xl font-bold text-white tracking-wide">
                  Generative AI Intern
                </h3>
                <span className="text-sm font-semibold text-[#60a5fa]">
                  Bharath Unnati Fellowship
                </span>
              </div>
              <div className="flex items-center gap-1.5 text-xs font-mono text-[#a3a3a3] bg-white/5 border border-white/10 px-3 py-1 rounded-full w-fit">
                <Calendar className="w-3.5 h-3.5 text-[#8b5cf6]" />
                Jan 2026 – May 2026
              </div>
            </div>

            {/* Glassmorphic card detailing work */}
            <div className="p-6 md:p-8 rounded-2xl border border-white/5 bg-white/[0.01] backdrop-blur-md shadow-[inset_0_1px_1px_0_rgba(255,255,255,0.02)] mb-8 hover:border-white/10 hover:bg-white/[0.02] transition-all duration-300">
              <ul className="text-sm text-[#a3a3a3] leading-relaxed flex flex-col gap-4 font-light">
                <li className="flex gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#8b5cf6] shrink-0 mt-0.5" />
                  <span>
                    Developed robust LLM applications and agentic workflows utilizing Python, specializing in custom multi-agent task structures and framework orchestration.
                  </span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#8b5cf6] shrink-0 mt-0.5" />
                  <span>
                    Designed context-aware RAG (Retrieval-Augmented Generation) pipelines and advanced semantic parsers to enable accurate and rapid data searches across large text indexes.
                  </span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#8b5cf6] shrink-0 mt-0.5" />
                  <span>
                    Integrated state-of-the-art open-source LLMs using Hugging Face Transformers, fine-tuning prompts, and structuring complex logic for high-accuracy response generation.
                  </span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#8b5cf6] shrink-0 mt-0.5" />
                  <span>
                    Streamlined production deployment by containerizing microservices and establishing structured prompt engineering tracking to monitor and validate prompt variants.
                  </span>
                </li>
              </ul>

              {/* Technologies Highlight section */}
              <div className="mt-8 pt-6 border-t border-[#8b5cf6]/10">
                <span className="text-xs font-semibold tracking-wider text-[#a78bfa] uppercase block mb-3">
                  Core Technologies Highlighted
                </span>
                <div className="flex flex-wrap gap-2">
                  {["Agentic AI", "LangChain", "RAG Pipelines", "Hugging Face", "Prompt Engineering", "Production AI Systems"].map((tech) => (
                    <span 
                      key={tech}
                      className="text-xs px-3 py-1.5 rounded-full font-medium bg-[#8b5cf6]/10 border border-[#8b5cf6]/30 text-[#c4b5fd] shadow-[0_0_10px_rgba(139,92,246,0.1)] hover:bg-[#8b5cf6]/20 transition-all duration-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
