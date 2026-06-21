"use client";

import React from "react";
import { motion } from "framer-motion";
import { Award } from "lucide-react";

export default function Certifications() {
  return (
    <section 
      className="relative z-20 bg-[#121212] pt-28 pb-16 px-6 md:px-24 flex flex-col justify-center items-center border-t border-white/5 overflow-hidden"
    >
      {/* Decorative background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-blue-500/5 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl w-full">
        {/* Section Header with exact Projects size */}
        <div className="mb-12 text-center md:text-left">
          <motion.span 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-xs font-semibold tracking-[0.3em] text-[#a78bfa] uppercase mb-4 block"
          >
            Credentials
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-2"
          >
            Certifications & Achievements
          </motion.h2>
        </div>

        {/* Certifications grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-28">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-col gap-1 p-6 rounded-xl border border-white/5 bg-white/[0.01] hover:border-[#8b5cf6]/30 hover:bg-[#8b5cf6]/5 transition-all duration-300 shadow-[inset_0_1px_1px_0_rgba(255,255,255,0.01)]"
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-lg bg-white/5 border border-white/10 text-[#a78bfa]">
                <Award className="w-5 h-5" />
              </div>
              <span className="text-base font-bold text-white">Fundamentals of Modern AI</span>
            </div>
            <span className="text-xs text-[#a3a3a3] font-light pl-11">Issued by Cisco Networking Academy</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-col gap-1 p-6 rounded-xl border border-white/5 bg-white/[0.01] hover:border-[#3b82f6]/30 hover:bg-[#3b82f6]/5 transition-all duration-300 shadow-[inset_0_1px_1px_0_rgba(255,255,255,0.01)]"
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-lg bg-white/5 border border-white/10 text-[#60a5fa]">
                <Award className="w-5 h-5" />
              </div>
              <span className="text-base font-bold text-white">OCI AI Foundations Associate</span>
            </div>
            <span className="text-xs text-[#a3a3a3] font-light pl-11">Certified by Oracle</span>
          </motion.div>
        </div>

        {/* Recruiter-friendly ending statement */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-16 text-center max-w-4xl mx-auto px-4"
        >
          <p className="text-xl md:text-3xl font-semibold tracking-wide italic text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-indigo-400 drop-shadow-[0_0_15px_rgba(168,85,247,0.15)] leading-relaxed">
            &ldquo;Obsessed with translating complex AI research into high-performance, production-grade applications that drive measurable impact.&rdquo;
          </p>
        </motion.div>

        {/* Bottom Social & Contact Footer */}
        <motion.footer 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-32 border-t border-white/5 pt-16 pb-6 w-full flex flex-col items-center justify-center text-center"
        >
          {/* Social Links Row */}
          <div className="flex flex-wrap justify-center gap-8 md:gap-12 mb-10 text-xs font-mono tracking-widest text-[#a3a3a3]">
            <a 
              href="https://www.linkedin.com/in/sunilshalepurge47/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center gap-2 hover:text-[#60a5fa] hover:drop-shadow-[0_0_8px_rgba(96,165,250,0.5)] transition-all duration-300"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect width="4" height="12" x="2" y="9" />
                <circle cx="4" cy="4" r="2" />
              </svg>
              LINKEDIN
            </a>
            <a 
              href="https://github.com/sunilhalepurge" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center gap-2 hover:text-[#a78bfa] hover:drop-shadow-[0_0_8px_rgba(167,139,250,0.5)] transition-all duration-300"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                <path d="M9 18c-4.51 2-5-2-7-2" />
              </svg>
              GITHUB
            </a>
            <a 
              href="mailto:sunilhalepurge001@gmail.com" 
              className="flex items-center gap-2 hover:text-[#60a5fa] hover:drop-shadow-[0_0_8px_rgba(96,165,250,0.5)] transition-all duration-300"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
              EMAIL
            </a>
            <a 
              href="tel:+918217256347" 
              className="flex items-center gap-2 hover:text-[#a78bfa] hover:drop-shadow-[0_0_8px_rgba(167,139,250,0.5)] transition-all duration-300"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.54 2 2 0 0 1 3.6 1.36h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9a16 16 0 0 0 6.08 6.08l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              +91 82172 56347
            </a>
          </div>
          
          <p className="text-[10px] text-[#6e6e73]">
            © {new Date().getFullYear()} SUNIL. All rights reserved.
          </p>
        </motion.footer>
      </div>
    </section>
  );
}
