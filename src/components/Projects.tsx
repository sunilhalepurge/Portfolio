"use client";

import React, { useRef } from "react";
import { motion } from "framer-motion";
import { Code2, Cpu, Sparkles, Layers, ArrowUpRight } from "lucide-react";

interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  tech: string[];
  icon: React.ReactNode;
  github: string;
  metric: string;
  metricLabel: string;
  accentFrom: string;
  accentTo: string;
  accentText: string;
  accentBorder: string;
  accentGlow: string;
}

const PROJECTS: Project[] = [
  {
    id: "recruitment-intelligence",
    title: "AI Recruitment Intelligence Platform",
    category: "AGENTIC AI / WORKFLOWS",
    description:
      "Engineered a production recruitment platform automating resume parsing, ATS scoring, and candidate-job alignment across 500+ live job postings. Cut job-search time and candidate scoring time-to-insight by 85%.",
    tech: ["n8n", "Claude API", "Gemini API", "JavaScript", "RAG"],
    icon: <Sparkles className="w-5 h-5" />,
    github:
      "https://github.com/sunilhalepurge/AI-Recruitment-Intelligence-Platform-n8n-Claude-Gemini-JavaScript",
    metric: "85%",
    metricLabel: "Time-to-Insight Reduction",
    accentFrom: "from-violet-500",
    accentTo: "to-purple-600",
    accentText: "text-violet-400",
    accentBorder: "border-violet-500/20 hover:border-violet-500/40",
    accentGlow: "rgba(139,92,246,0.08)",
  },
  {
    id: "traffic-analyzer",
    title: "AI-Based Real-Time Traffic Analyzer",
    category: "COMPUTER VISION / YOLOv8",
    description:
      "Engineered a real-time object detection pipeline achieving 85–90% accuracy across image, video, and webcam inputs. Implemented HSV-based color segmentation for automated red vehicle tracking.",
    tech: ["Python", "YOLOv8", "OpenCV", "Image Processing"],
    icon: <Cpu className="w-5 h-5" />,
    github: "https://github.com/sunilhalepurge/AI-Traffic-Analyzer-YOLOv8",
    metric: "90%",
    metricLabel: "Detection Accuracy",
    accentFrom: "from-blue-500",
    accentTo: "to-cyan-500",
    accentText: "text-blue-400",
    accentBorder: "border-blue-500/20 hover:border-blue-500/40",
    accentGlow: "rgba(59,130,246,0.08)",
  },
  {
    id: "drowsiness-detection",
    title: "Driver Drowsiness & Fatigue Detection",
    category: "DEEP LEARNING / CNN",
    description:
      "Developed a real-time driver fatigue monitoring system using custom CNN, achieving 93–96% classification accuracy. Engineered blink-rate analysis with sub-100ms latency real-time audio alerts.",
    tech: ["Python", "TensorFlow", "Keras", "CNN", "OpenCV"],
    icon: <Layers className="w-5 h-5" />,
    github:
      "https://github.com/sunilhalepurge/AI-Based-Driver-Drowsiness-Fatigue-Detection-with-Real-Time-Alert",
    metric: "96%",
    metricLabel: "Classification Accuracy",
    accentFrom: "from-rose-500",
    accentTo: "to-pink-600",
    accentText: "text-rose-400",
    accentBorder: "border-rose-500/20 hover:border-rose-500/40",
    accentGlow: "rgba(244,63,94,0.08)",
  },
  {
    id: "anti-piracy",
    title: "AI-Based Theater Anti-Piracy System",
    category: "COMPUTER VISION / SURVEILLANCE",
    description:
      "Developed a real-time theater surveillance system using OpenCV to identify unauthorized recording devices. Achieved 85–90% accuracy with optimized low-latency inference.",
    tech: ["Python", "OpenCV", "Computer Vision", "Surveillance"],
    icon: <Code2 className="w-5 h-5" />,
    github:
      "https://github.com/sunilhalepurge/AI-based-Anti-Piracy-System-for-Theaters",
    metric: "<100ms",
    metricLabel: "Inference Latency",
    accentFrom: "from-emerald-500",
    accentTo: "to-teal-500",
    accentText: "text-emerald-400",
    accentBorder: "border-emerald-500/20 hover:border-emerald-500/40",
    accentGlow: "rgba(16,185,129,0.08)",
  },
  {
    id: "sales-management",
    title: "Super Store Sales Management System",
    category: "DATA SCIENCE / RETAIL ANALYTICS",
    description:
      "Designed a comprehensive retail analytics dashboard combining SQL-based data management with machine learning predictions for sales trends and business intelligence reporting.",
    tech: ["SQL", "Python", "Scikit-Learn", "Data Science"],
    icon: <Cpu className="w-5 h-5" />,
    github: "#",
    metric: "ML",
    metricLabel: "Predictive Forecasting",
    accentFrom: "from-amber-500",
    accentTo: "to-orange-500",
    accentText: "text-amber-400",
    accentBorder: "border-amber-500/20 hover:border-amber-500/40",
    accentGlow: "rgba(245,158,11,0.08)",
  },
  {
    id: "weather-prediction",
    title: "Weather Pattern Time Series Prediction",
    category: "TIME SERIES / STATISTICS",
    description:
      "Applied SARIMA and statistical time-series decomposition to model and predict weather patterns. Integrated trend analysis, seasonality detection, and validation checking.",
    tech: ["Python", "SARIMA", "Time Series", "Statistics"],
    icon: <Layers className="w-5 h-5" />,
    github: "#",
    metric: "SARIMA",
    metricLabel: "Statistical Modeling",
    accentFrom: "from-indigo-500",
    accentTo: "to-violet-500",
    accentText: "text-indigo-400",
    accentBorder: "border-indigo-500/20 hover:border-indigo-500/40",
    accentGlow: "rgba(99,102,241,0.08)",
  },
];

// Helper Visual Components for each respective project

const AgenticWorkflowVisual = () => (
  <div className="relative w-full h-[220px] bg-black/35 rounded-2xl border border-white/5 overflow-hidden flex items-center justify-center p-4">
    {/* Grid Overlay */}
    <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />
    
    <svg className="w-full h-full max-w-[340px]" viewBox="0 0 340 180" fill="none">
      <defs>
        <style>
          {`
            @keyframes flow {
              to {
                stroke-dashoffset: -20;
              }
            }
            @keyframes flow-rev {
              to {
                stroke-dashoffset: 20;
              }
            }
            .flow-line {
              stroke-dasharray: 6, 4;
              animation: flow 1.5s linear infinite;
            }
            .flow-line-rev {
              stroke-dasharray: 6, 4;
              animation: flow-rev 1.5s linear infinite;
            }
            @keyframes pulseScale {
              0%, 100% {
                transform: scale(1);
                opacity: 0.6;
              }
              50% {
                transform: scale(1.08);
                opacity: 0.95;
              }
            }
            .pulse-circle {
              transform-origin: center;
              animation: pulseScale 3s ease-in-out infinite;
            }
          `}
        </style>
      </defs>

      {/* Connection Paths */}
      <path d="M 45 90 L 125 50" stroke="#8b5cf6" strokeWidth="1.5" className="flow-line" />
      <path d="M 45 90 L 125 130" stroke="#8b5cf6" strokeWidth="1.5" className="flow-line" />
      <path d="M 125 50 L 210 90" stroke="#a78bfa" strokeWidth="1.5" className="flow-line-rev" />
      <path d="M 125 130 L 210 90" stroke="#a78bfa" strokeWidth="1.5" className="flow-line-rev" />
      <path d="M 210 90 L 295 90" stroke="#c084fc" strokeWidth="1.5" className="flow-line" />

      {/* Input Node */}
      <g>
        <circle cx="45" cy="90" r="14" fill="#121212" stroke="#8b5cf6" strokeWidth="1.5" />
        <text x="45" y="93" fill="#a3a3a3" fontSize="7" fontFamily="monospace" textAnchor="middle">IN</text>
      </g>

      {/* LLM Node 1 */}
      <g>
        <rect x="95" y="30" width="60" height="40" rx="5" fill="#121212" stroke="#a78bfa" strokeWidth="1.5" />
        <text x="125" y="48" fill="#e5e5e5" fontSize="7" fontFamily="monospace" textAnchor="middle" fontWeight="bold">Claude</text>
        <text x="125" y="58" fill="#737373" fontSize="6" fontFamily="monospace" textAnchor="middle">Parser</text>
      </g>

      {/* LLM Node 2 */}
      <g>
        <rect x="95" y="110" width="60" height="40" rx="5" fill="#121212" stroke="#a78bfa" strokeWidth="1.5" />
        <text x="125" y="128" fill="#e5e5e5" fontSize="7" fontFamily="monospace" textAnchor="middle" fontWeight="bold">Gemini</text>
        <text x="125" y="138" fill="#737373" fontSize="6" fontFamily="monospace" textAnchor="middle">ATS Score</text>
      </g>

      {/* n8n Orchestrator Node */}
      <g>
        <circle cx="210" cy="90" r="18" fill="#121212" stroke="#c084fc" strokeWidth="2" />
        <circle cx="210" cy="90" r="23" fill="none" stroke="#c084fc" strokeWidth="0.75" className="pulse-circle" />
        <text x="210" y="93" fill="#ffffff" fontSize="8" fontFamily="monospace" textAnchor="middle" fontWeight="bold">n8n</text>
      </g>

      {/* Output Node */}
      <g>
        <circle cx="295" cy="90" r="14" fill="#121212" stroke="#8b5cf6" strokeWidth="1.5" />
        <text x="295" y="93" fill="#60a5fa" fontSize="8" fontFamily="monospace" textAnchor="middle" fontWeight="bold">85%</text>
      </g>
    </svg>

    {/* Floating HUD status indicator */}
    <div className="absolute top-3 right-3 flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[8px] font-mono text-emerald-400">
      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
      AGENTIC RUNTIME
    </div>
  </div>
);

const TrafficAnalyzerVisual = () => (
  <div className="relative w-full h-[180px] bg-black/35 rounded-2xl border border-white/5 overflow-hidden flex items-center justify-center p-4">
    {/* Grid Overlay */}
    <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />
    
    {/* Viewfinder borders */}
    <div className="absolute top-3 left-3 w-3 h-3 border-t-2 border-l-2 border-blue-500/30" />
    <div className="absolute top-3 right-3 w-3 h-3 border-t-2 border-r-2 border-blue-500/30" />
    <div className="absolute bottom-3 left-3 w-3 h-3 border-b-2 border-l-2 border-blue-500/30" />
    <div className="absolute bottom-3 right-3 w-3 h-3 border-b-2 border-r-2 border-blue-500/30" />

    <svg className="w-full h-full max-w-[260px]" viewBox="0 0 260 140" fill="none">
      {/* Road Perspective */}
      <path d="M 50 140 L 110 50 H 150 L 210 140" stroke="rgba(255,255,255,0.04)" strokeWidth="1.5" />
      <path d="M 130 140 L 130 50" stroke="rgba(255,255,255,0.08)" strokeWidth="1" strokeDasharray="3 3" />

      {/* Bounding box on car */}
      <rect x="75" y="70" width="55" height="35" rx="3" fill="rgba(59,130,246,0.04)" stroke="#3b82f6" strokeWidth="1.25" />
      
      {/* HUD Bounding box tag */}
      <rect x="75" y="61" width="55" height="9" fill="#3b82f6" opacity="0.8" />
      <text x="102.5" y="68" fill="#ffffff" fontSize="5" fontFamily="monospace" textAnchor="middle" fontWeight="bold">CAR: 90% ACC</text>

      {/* Vector Car Outline */}
      <path d="M 85 95 L 90 82 H 115 L 120 95 Z" stroke="rgba(255,255,255,0.3)" strokeWidth="0.75" />
      <circle cx="92" cy="98" r="2.5" fill="#121212" stroke="rgba(255,255,255,0.3)" strokeWidth="0.75" />
      <circle cx="113" cy="98" r="2.5" fill="#121212" stroke="rgba(255,255,255,0.3)" strokeWidth="0.75" />

      {/* Center Reticle */}
      <circle cx="102" cy="85" r="8" stroke="#22d3ee" strokeWidth="0.75" strokeDasharray="2 2" />
      <line x1="102" y1="73" x2="102" y2="97" stroke="#22d3ee" strokeWidth="0.5" opacity="0.4" />
      <line x1="90" y1="85" x2="114" y2="85" stroke="#22d3ee" strokeWidth="0.5" opacity="0.4" />
    </svg>

    {/* HUD Info */}
    <div className="absolute bottom-2 left-4 text-[7px] font-mono text-neutral-500">
      YOLOv8 PIPELINE | FPS: 60 | WEBCAM_STREAM_0
    </div>
    
    <div className="absolute top-3 right-4 flex items-center gap-1">
      <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse" />
      <span className="text-[7px] font-mono text-neutral-400 uppercase tracking-widest">LIVE FEED</span>
    </div>
  </div>
);

const DrowsinessScannerVisual = () => (
  <div className="relative w-full h-[180px] bg-black/35 rounded-2xl border border-white/5 overflow-hidden flex items-center justify-center p-4">
    <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />

    <svg className="w-full h-full max-w-[260px]" viewBox="0 0 260 140" fill="none">
      {/* Eye vector path */}
      <path d="M 50 70 Q 95 30 140 70 Q 95 110 50 70 Z" stroke="rgba(244,63,94,0.2)" strokeWidth="1" />
      
      {/* Glowing Iris & Pupil */}
      <circle cx="95" cy="70" r="18" stroke="#f43f5e" strokeWidth="1.25" fill="rgba(244,63,94,0.04)" />
      <circle cx="95" cy="70" r="8" fill="#f43f5e" opacity="0.75" />
      <circle cx="91" cy="66" r="2.5" fill="#ffffff" />

      {/* Dynamic Laser Scanning Line */}
      <line x1="45" y1="50" x2="145" y2="50" stroke="#f43f5e" strokeWidth="1.25">
        <animate
          attributeName="y1"
          values="45;95;45"
          dur="3.5s"
          repeatCount="indefinite"
        />
        <animate
          attributeName="y2"
          values="45;95;45"
          dur="3.5s"
          repeatCount="indefinite"
        />
      </line>

      {/* Metrics Telemetry readout */}
      <g transform="translate(165, 30)">
        <text x="0" y="0" fill="#f43f5e" fontSize="6.5" fontFamily="monospace" fontWeight="bold">TELEMETRY SCAN</text>
        <text x="0" y="10" fill="white" fontSize="9" fontFamily="monospace" fontWeight="bold">EYE CLOSURE</text>
        <text x="0" y="22" fill="#f43f5e" fontSize="13" fontFamily="monospace" fontWeight="black">96%</text>

        <rect x="0" y="28" width="55" height="3" rx="1.5" fill="rgba(255,255,255,0.08)" />
        <rect x="0" y="28" width="48" height="3" rx="1.5" fill="#f43f5e" />

        <text x="0" y="40" fill="#737373" fontSize="5.5" fontFamily="monospace">BLINK: CRITICAL</text>
        <text x="0" y="47" fill="#737373" fontSize="5.5" fontFamily="monospace">EAR RATIO: 0.14</text>
      </g>

      {/* Real-time sound wave for audio alert */}
      <path d="M 40 120 Q 55 120 62 105 Q 70 135 78 120 T 94 120 T 110 120 Q 118 108 126 132 Q 134 120 150 120" stroke="#f43f5e" strokeWidth="1.25" />
      <text x="156" y="123" fill="#f43f5e" fontSize="6" fontFamily="monospace" fontWeight="bold">ALARM ACTIVE</text>
    </svg>

    <div className="absolute top-3 left-4 flex items-center gap-1.5 text-rose-400 font-mono text-[7px] tracking-wider bg-rose-500/10 border border-rose-500/20 px-2 py-0.5 rounded-full">
      <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-ping" />
      FATIGUE EVENT
    </div>
  </div>
);

const AntiPiracyRadarVisual = () => (
  <div className="relative w-full h-[180px] bg-black/35 rounded-2xl border border-white/5 overflow-hidden flex items-center justify-center p-4">
    <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />

    <svg className="w-full h-full max-w-[260px]" viewBox="0 0 260 140" fill="none">
      {/* Theater rows seating outline */}
      <g opacity="0.25">
        {[20, 42, 64, 86].map((y, row) => (
          <g key={row} transform={`translate(0, ${y})`}>
            {[30, 55, 80, 105, 130, 155, 180, 205, 230].map((x, col) => (
              <rect key={col} x={x} y="0" width="10" height="7" rx="1.5" fill="none" stroke="#10b981" strokeWidth="0.75" />
            ))}
          </g>
        ))}
      </g>

      {/* Radar sweeping segment cone */}
      <path d="M 130 10 L 40 100 A 100 100 0 0 0 220 100 Z" fill="rgba(16,185,129,0.02)" stroke="rgba(16,185,129,0.1)" strokeWidth="0.75" />
      
      {/* Rotating Sweeper Line */}
      <line x1="130" y1="10" x2="185" y2="105" stroke="#10b981" strokeWidth="1.25">
        <animateTransform
          attributeName="transform"
          type="rotate"
          from="0 130 10"
          to="360 130 10"
          dur="5s"
          repeatCount="indefinite"
        />
      </line>

      {/* Unauthorized recording device alert node */}
      <g transform="translate(180, 64)">
        <rect x="0" y="0" width="10" height="7" rx="1.5" fill="rgba(239,68,68,0.2)" stroke="#ef4444" strokeWidth="1.25" />
        <circle cx="5" cy="3.5" r="8" stroke="#ef4444" strokeWidth="0.75" strokeDasharray="2 1">
          <animate
            attributeName="r"
            values="5;10;5"
            dur="2s"
            repeatCount="indefinite"
          />
        </circle>
        
        {/* Device graphic alert */}
        <text x="16" y="6" fill="#ef4444" fontSize="5.5" fontFamily="monospace" fontWeight="bold">RECORDING CAM DETECTED</text>
      </g>

      <text x="10" y="128" fill="#10b981" fontSize="6.5" fontFamily="monospace" fontWeight="bold">INFRARED SCANNER</text>
      <text x="210" y="128" fill="#737373" fontSize="5.5" fontFamily="monospace">LATENCY &lt;100ms</text>
    </svg>
  </div>
);

const SalesForecastVisual = () => (
  <div className="relative w-full h-[180px] bg-black/35 rounded-2xl border border-white/5 overflow-hidden flex items-center justify-center p-4">
    <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />

    <svg className="w-full h-full max-w-[260px]" viewBox="0 0 260 140" fill="none">
      {/* Chart axes */}
      <line x1="25" y1="110" x2="245" y2="110" stroke="rgba(255,255,255,0.15)" strokeWidth="0.75" />
      <line x1="25" y1="15" x2="25" y2="110" stroke="rgba(255,255,255,0.15)" strokeWidth="0.75" />

      {/* Historical Sales Trend Line */}
      <path d="M 25 90 L 55 75 L 85 82 L 115 55 L 145 62 L 175 35" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 25 90 L 55 75 L 85 82 L 115 55 L 145 62 L 175 35 L 175 110 L 25 110 Z" fill="url(#salesGradMini)" opacity="0.1" />

      {/* ML Forecast confidence interval (shaded region) */}
      <path d="M 175 35 L 205 15 L 235 5 L 235 50 L 205 45 Z" fill="rgba(245,158,11,0.03)" />

      {/* Forecast Line */}
      <path d="M 175 35 L 205 28 L 235 15" stroke="#fbbf24" strokeWidth="1.75" strokeDasharray="3 2" strokeLinecap="round" />

      {/* Glowing anchor point */}
      <circle cx="175" cy="35" r="3.5" fill="#f59e0b" stroke="#121212" strokeWidth="1" />
      <circle cx="235" cy="15" r="3.5" fill="#fbbf24" stroke="#121212" strokeWidth="1">
        <animate
          attributeName="opacity"
          values="0.4;1;0.4"
          dur="2s"
          repeatCount="indefinite"
        />
      </circle>

      {/* Chart guidelines */}
      <line x1="25" y1="75" x2="245" y2="75" stroke="rgba(255,255,255,0.03)" strokeWidth="0.5" />
      <line x1="25" y1="35" x2="245" y2="35" stroke="rgba(255,255,255,0.03)" strokeWidth="0.5" />

      <text x="30" y="122" fill="#737373" fontSize="5.5" fontFamily="monospace">Q1</text>
      <text x="90" y="122" fill="#737373" fontSize="5.5" fontFamily="monospace">Q2</text>
      <text x="150" y="122" fill="#737373" fontSize="5.5" fontFamily="monospace">Q3</text>
      <text x="210" y="122" fill="#fbbf24" fontSize="5.5" fontFamily="monospace" fontWeight="bold">Q4 (PREDICTED)</text>

      {/* mini legend */}
      <g transform="translate(35, 25)">
        <circle cx="0" cy="0" r="1.5" fill="#f59e0b" />
        <text x="5" y="1.5" fill="#737373" fontSize="5" fontFamily="monospace">HISTORICAL</text>
        <line x1="45" y1="0" x2="52" y2="0" stroke="#fbbf24" strokeWidth="0.75" strokeDasharray="1.5 1.5" />
        <text x="56" y="1.5" fill="#fbbf24" fontSize="5" fontFamily="monospace">FORECAST MODEL</text>
      </g>

      <defs>
        <linearGradient id="salesGradMini" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  </div>
);

const WeatherRadarVisual = () => (
  <div className="relative w-full h-[220px] bg-black/35 rounded-2xl border border-white/5 overflow-hidden flex items-center justify-center p-4">
    <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />

    <svg className="w-full h-full max-w-[340px]" viewBox="0 0 340 180" fill="none">
      {/* Concentric radar grids */}
      <circle cx="90" cy="90" r="70" stroke="rgba(99,102,241,0.12)" strokeWidth="0.75" />
      <circle cx="90" cy="90" r="50" stroke="rgba(99,102,241,0.12)" strokeWidth="0.75" />
      <circle cx="90" cy="90" r="30" stroke="rgba(99,102,241,0.12)" strokeWidth="0.75" />
      <line x1="20" y1="90" x2="160" y2="90" stroke="rgba(99,102,241,0.12)" strokeWidth="0.75" />
      <line x1="90" y1="20" x2="90" y2="160" stroke="rgba(99,102,241,0.12)" strokeWidth="0.75" />

      {/* Rotating sweep lines */}
      <g>
        <line x1="90" y1="90" x2="90" y2="20" stroke="#6366f1" strokeWidth="1.25">
          <animateTransform
            attributeName="transform"
            type="rotate"
            from="0 90 90"
            to="360 90 90"
            dur="4.5s"
            repeatCount="indefinite"
          />
        </line>
        <polygon points="90,90 90,20 135,45" fill="url(#radarFadeMini)">
          <animateTransform
            attributeName="transform"
            type="rotate"
            from="0 90 90"
            to="360 90 90"
            dur="4.5s"
            repeatCount="indefinite"
          />
        </polygon>
      </g>

      {/* Weather Blips */}
      <circle cx="125" cy="65" r="3.5" fill="#818cf8" opacity="0.6">
        <animate
          attributeName="opacity"
          values="0.2;0.7;0.2"
          dur="2.5s"
          repeatCount="indefinite"
        />
      </circle>
      <circle cx="65" cy="115" r="2.5" fill="#818cf8" opacity="0.3" />

      {/* SARIMA Decomposition Telemetry chart */}
      <g transform="translate(180, 25)">
        <text x="0" y="0" fill="#818cf8" fontSize="7.5" fontFamily="monospace" fontWeight="bold">SARIMA TIME SERIES</text>
        <text x="0" y="10" fill="#737373" fontSize="5.5" fontFamily="monospace">STATISTICAL DECOMPOSITION</text>

        {/* Trend line */}
        <path d="M 0 35 Q 25 25 50 32 T 100 22 T 130 25" stroke="#4f46e5" strokeWidth="0.75" />
        <text x="135" y="27" fill="#6366f1" fontSize="4.5" fontFamily="monospace">Trend</text>

        {/* Seasonal line */}
        <path d="M 0 65 Q 15 50 30 65 T 60 65 T 90 65 T 120 65" stroke="#818cf8" strokeWidth="0.75" />
        <text x="135" y="67" fill="#818cf8" fontSize="4.5" fontFamily="monospace">Season</text>

        {/* Residuals */}
        <path d="M 0 95 L 10 90 L 20 100 L 30 88 L 40 98 L 50 93 L 60 102 L 70 88 L 80 94 L 90 101 L 100 90 L 110 97 L 120 88" stroke="#a78bfa" strokeWidth="0.5" />
        <text x="135" y="94" fill="#a78bfa" fontSize="4.5" fontFamily="monospace">Residual</text>
      </g>

      <defs>
        <linearGradient id="radarFadeMini" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#6366f1" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>

    <div className="absolute bottom-2 left-4 text-[7px] font-mono text-neutral-500">
      DECOMPOSITION COMPLETED | P-VALUE &lt; 0.05
    </div>
  </div>
);

export default function Projects() {
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty("--mouse-x", `${x}px`);
    card.style.setProperty("--mouse-y", `${y}px`);
  };

  const renderProjectVisual = (id: string) => {
    switch (id) {
      case "recruitment-intelligence":
        return <AgenticWorkflowVisual />;
      case "traffic-analyzer":
        return <TrafficAnalyzerVisual />;
      case "drowsiness-detection":
        return <DrowsinessScannerVisual />;
      case "anti-piracy":
        return <AntiPiracyRadarVisual />;
      case "sales-management":
        return <SalesForecastVisual />;
      case "weather-prediction":
        return <WeatherRadarVisual />;
      default:
        return null;
    }
  };

  return (
    <section
      ref={containerRef}
      className="relative z-20 min-h-screen bg-[#121212] py-32 px-6 md:px-24 flex flex-col justify-center items-center border-t border-white/5"
    >
      {/* Decorative background gradient glowing orbs */}
      <div className="absolute top-0 left-1/4 -translate-y-1/2 w-96 h-96 rounded-full bg-purple-500/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 translate-y-1/2 w-96 h-96 rounded-full bg-blue-500/10 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl w-full">
        {/* Section Header */}
        <div className="mb-20 text-center md:text-left">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-xs font-semibold tracking-[0.3em] text-[#a78bfa] uppercase mb-4 block"
          >
            Selected Works
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-6xl font-bold tracking-tight text-white"
          >
            Projects
          </motion.h2>
        </div>

        {/* ── Premium Asymmetrical Case-Study Layout Grid ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-10">
          {PROJECTS.map((project, index) => {
            const caseNumber = String(index + 1).padStart(2, "0");
            
            // Asymmetrical grid assignments:
            // Project 1: full width (col-span-12)
            // Project 2: lg:col-span-7
            // Project 3: lg:col-span-5
            // Project 4: lg:col-span-5
            // Project 5: lg:col-span-7
            // Project 6: full width (col-span-12)
            let colSpanClass = "lg:col-span-12";
            if (index === 1) colSpanClass = "lg:col-span-7";
            if (index === 2) colSpanClass = "lg:col-span-5";
            if (index === 3) colSpanClass = "lg:col-span-5";
            if (index === 4) colSpanClass = "lg:col-span-7";

            const isFullWidth = colSpanClass === "lg:col-span-12";

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.8, delay: (index % 3) * 0.1 }}
                onMouseMove={handleMouseMove}
                className={`group relative overflow-hidden rounded-3xl border ${project.accentBorder} bg-white/[0.01] p-8 md:p-10 lg:p-12 backdrop-blur-md transition-all duration-500 hover:bg-white/[0.03] hover:shadow-[0_15px_50px_-15px_rgba(0,0,0,0.5)] flex flex-col justify-between ${colSpanClass}`}
                style={{
                  boxShadow: "inset 0 1px 1px 0 rgba(255, 255, 255, 0.02)",
                }}
              >
                {/* Visual Glass Swipe Highlight on hover */}
                <div className="absolute inset-0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-[1200ms] ease-out pointer-events-none bg-gradient-to-r from-transparent via-white/[0.02] to-transparent" />

                {/* Large watermark case number */}
                <div className="absolute right-6 top-4 text-[7rem] md:text-[9rem] font-mono font-black text-white/[0.012] group-hover:text-white/[0.025] transition-colors duration-700 select-none leading-none pointer-events-none">
                  {caseNumber}
                </div>

                {/* Mouse-tracking spotlight */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    background: `radial-gradient(800px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), ${project.accentGlow}, transparent 45%)`,
                  }}
                />

                {/* Accent top glowing stripe */}
                <div
                  className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${project.accentFrom} ${project.accentTo} opacity-30 group-hover:opacity-90 transition-opacity duration-500`}
                />

                {/* Main Content Layout */}
                <div className="relative z-10 w-full">
                  
                  {/* Case Study Header Tag */}
                  <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-4">
                      <span className="text-[10px] font-mono tracking-widest text-[#a3a3a3] uppercase bg-white/5 px-3 py-1 rounded-full border border-white/5">
                        {project.category}
                      </span>
                      <span className="text-[10px] font-mono tracking-widest text-[#6e6e73] uppercase hidden sm:inline">
                        Case Study {caseNumber}
                      </span>
                    </div>
                    <div
                      className={`p-2.5 rounded-xl bg-white/5 border border-white/10 text-white/50 group-hover:text-white group-hover:border-white/20 transition-all duration-500`}
                    >
                      {project.icon}
                    </div>
                  </div>

                  {/* Asymmetric inner content rendering */}
                  {isFullWidth ? (
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start mb-8">
                      <div className="md:col-span-7">
                        <h3 className="text-2xl md:text-4xl font-bold text-white mb-5 leading-tight group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-[#a78bfa] transition-all duration-500">
                          {project.title}
                        </h3>
                        <p className="text-[#a3a3a3] text-sm md:text-base leading-relaxed font-light mb-6 group-hover:text-[#d4d4d8] transition-colors duration-300">
                          {project.description}
                        </p>
                      </div>
                      <div className="md:col-span-5">
                        {renderProjectVisual(project.id)}
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col gap-6 mb-8">
                      <div>
                        <h3 className="text-xl md:text-2xl font-bold text-white mb-3 leading-snug group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-[#a78bfa] transition-all duration-500">
                          {project.title}
                        </h3>
                        <p className="text-[#a3a3a3] text-xs md:text-sm leading-relaxed font-light group-hover:text-[#d4d4d8] transition-colors duration-300">
                          {project.description}
                        </p>
                      </div>
                      {renderProjectVisual(project.id)}
                    </div>
                  )}

                  {/* Metrics and Tech stack footer */}
                  <div className="border-t border-white/5 pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                    {/* Telemetry Metric Pill */}
                    <div className="flex items-center gap-3">
                      <div className="flex flex-col">
                        <span
                          className={`text-2xl md:text-3xl font-mono font-black tracking-tight bg-gradient-to-r ${project.accentFrom} ${project.accentTo} bg-clip-text text-transparent`}
                        >
                          {project.metric}
                        </span>
                        <span className="text-[9px] font-mono text-[#6e6e73] uppercase tracking-wider">
                          {project.metricLabel}
                        </span>
                      </div>
                    </div>

                    {/* Tech List */}
                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className={`text-[10px] font-mono px-3 py-1 rounded bg-white/[0.02] border border-white/5 text-[#888888] group-hover:text-white group-hover:border-white/10 transition-all duration-300`}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Interactive Action Button */}
                <div className="relative z-10 mt-8 self-start">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#3b82f6]/10 border border-[#3b82f6]/30 text-[#60a5fa] text-xs font-semibold tracking-wide shadow-[0_0_12px_rgba(59,130,246,0.1)] hover:bg-[#3b82f6]/20 hover:border-[#8b5cf6]/60 hover:text-white hover:shadow-[0_0_20px_rgba(139,92,246,0.35)] transition-all duration-300"
                  >
                    <svg
                      className="w-3.5 h-3.5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.25"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                      <path d="M9 18c-4.51 2-5-2-7-2" />
                    </svg>
                    View Source Code
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300" />
                  </a>
                </div>

              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
