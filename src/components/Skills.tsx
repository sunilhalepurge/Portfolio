"use client";

import React, { useRef } from "react";
import { motion } from "framer-motion";

interface SkillCategory {
  title: string;
  skills: string[];
  glowColor: string;
  borderColor: string;
}

const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "🐍 Programming & Query Languages",
    skills: ["Python", "SQL"],
    glowColor: "rgba(34, 197, 94, 0.12)",
    borderColor: "group-hover:border-green-500/40",
  },
  {
    title: "🤖 Generative AI & LLM Engineering",
    skills: [
      "LLMs",
      "LangChain",
      "LlamaIndex",
      "RAG",
      "Agentic AI",
      "Prompt Engineering",
      "Hugging Face",
      "Transformers",
      "OpenAI API",
      "Anthropic API (Claude)",
      "Gemini API",
      "Google AI Studio",
    ],
    glowColor: "rgba(168, 85, 247, 0.12)",
    borderColor: "group-hover:border-purple-500/40",
  },
  {
    title: "🧠 Machine Learning & Deep Learning",
    skills: [
      "PyTorch",
      "TensorFlow",
      "Keras",
      "Scikit-learn",
      "CNNs",
      "Feature Engineering",
      "Model Evaluation",
    ],
    glowColor: "rgba(59, 130, 246, 0.12)",
    borderColor: "group-hover:border-blue-500/40",
  },
  {
    title: "👁️ Computer Vision",
    skills: ["YOLOv8", "OpenCV", "Object Detection", "Image Processing"],
    glowColor: "rgba(6, 182, 212, 0.12)",
    borderColor: "group-hover:border-cyan-500/40",
  },
  {
    title: "📊 Data Science & Analytics",
    skills: ["Pandas", "NumPy", "Data Analysis", "Data Preprocessing"],
    glowColor: "rgba(245, 158, 11, 0.12)",
    borderColor: "group-hover:border-amber-500/40",
  },
  {
    title: "🚀 MLOps & Deployment",
    skills: [
      "Docker",
      "MLflow",
      "FastAPI",
      "Experiment Tracking",
      "Model Deployment (REST APIs)",
    ],
    glowColor: "rgba(244, 63, 94, 0.12)",
    borderColor: "group-hover:border-rose-500/40",
  },
  {
    title: "🖥️ AI App Prototyping & UI",
    skills: ["Streamlit", "Gradio"],
    glowColor: "rgba(99, 102, 241, 0.12)",
    borderColor: "group-hover:border-indigo-500/40",
  },
  {
    title: "⚙️ Automation & Workflow Orchestration",
    skills: ["n8n", "Agentic Workflows", "AI Process Automation"],
    glowColor: "rgba(139, 92, 246, 0.12)",
    borderColor: "group-hover:border-violet-500/40",
  },
  {
    title: "🛠️ Developer Tools",
    skills: ["Git", "GitHub", "VS Code"],
    glowColor: "rgba(113, 113, 122, 0.12)",
    borderColor: "group-hover:border-zinc-500/40",
  },
];

export default function Skills() {
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty("--mouse-x", `${x}px`);
    card.style.setProperty("--mouse-y", `${y}px`);
  };

  return (
    <section 
      ref={containerRef}
      className="relative z-20 bg-[#121212] py-28 px-6 md:px-24 flex flex-col justify-center items-center border-t border-white/5 overflow-hidden"
    >
      {/* Decorative gradient glowing orb */}
      <div className="absolute top-0 right-1/4 -translate-y-1/2 w-96 h-96 rounded-full bg-purple-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl w-full">
        {/* Section Header */}
        <div className="mb-20 text-center md:text-left">
          <motion.span 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-xs font-semibold tracking-[0.3em] text-[#a78bfa] uppercase mb-4 block"
          >
            Capabilities
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-2"
          >
            Core Technical Expertise
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-sm text-[#a3a3a3] max-w-2xl font-light"
          >
            Structured landscape of technical skills across modern AI, Machine Learning, MLOps, and Developer toolkits.
          </motion.p>
        </div>

        {/* Skills grid: 3 on desktop, 2 on tablet, 1 on mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILL_CATEGORIES.map((cat, index) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              onMouseMove={handleMouseMove}
              className={`group relative overflow-hidden rounded-xl border border-white/5 bg-white/[0.01] p-6 backdrop-blur-md transition-all duration-500 hover:bg-white/[0.03] ${cat.borderColor}`}
              style={{
                boxShadow: "inset 0 1px 1px 0 rgba(255, 255, 255, 0.02)",
              }}
            >
              {/* Radial glow background on hover */}
              <div 
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background: `radial-gradient(400px circle at var(--mouse-x, 0px) var(--mouse-y, 0px), ${cat.glowColor}, transparent 55%)`
                }}
              />
              
              <h3 className="text-base font-bold text-white mb-4 tracking-wide relative z-10 flex items-center gap-2">
                {cat.title}
              </h3>

              <div className="flex flex-wrap gap-2 relative z-10">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-xs px-2.5 py-1 rounded-md bg-white/[0.03] border border-white/5 text-[#a3a3a3] hover:text-white hover:border-purple-500/20 hover:bg-purple-500/5 transition-all duration-300 font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
