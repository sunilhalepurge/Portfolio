"use client";

import React, { useEffect, useRef, useState } from "react";
import { useScroll, useMotionValueEvent } from "framer-motion";
import Overlay from "./Overlay";

const TOTAL_FRAMES = 62;
const BG_COLOR = "#121212";

export default function ScrollyCanvas({
  onLoadComplete,
}: {
  onLoadComplete?: () => void;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const [loadProgress, setLoadProgress] = useState(0);
  const [isPreloaded, setIsPreloaded] = useState(false);

  // Monitor scroll progress of the container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Preload images
  useEffect(() => {
    let loadedCount = 0;
    const loadedImages: HTMLImageElement[] = [];
    let isTimedOut = false;

    // Failsafe timeout: automatically bypass the preloader after 3 seconds
    const failsafe = setTimeout(() => {
      isTimedOut = true;
      console.warn("Preloader failsafe triggered: bypassing loader screen.");
      setIsPreloaded(true);
      onLoadComplete?.();
    }, 3000);

    const handleImageLoad = () => {
      if (isTimedOut) return;
      
      loadedCount++;
      const progress = Math.round((loadedCount / TOTAL_FRAMES) * 100);
      setLoadProgress(progress);

      if (loadedCount === TOTAL_FRAMES) {
        clearTimeout(failsafe);
        imagesRef.current = loadedImages;
        setIsPreloaded(true);
        onLoadComplete?.();
      }
    };
    for (let i = 0; i < TOTAL_FRAMES; i++) {
      const img = new Image();
      const paddedIndex = String(i).padStart(2, "0");
      
      // Attach handlers BEFORE setting src to prevent missing cached load events
      img.onload = handleImageLoad;
      img.onerror = () => {
        console.error(`Failed to load frame ${paddedIndex}`);
        handleImageLoad(); // Still increment to avoid locking the loader
      };
      img.src = `/sequence/frame_${paddedIndex}_delay-0.066s.png`;
      
      loadedImages.push(img);
    }

    imagesRef.current = loadedImages;

    return () => {
      clearTimeout(failsafe);
      // Cleanup loads
      loadedImages.forEach((img) => {
        img.onload = null;
        img.onerror = null;
      });
    };
  }, [onLoadComplete]);

  // Handle canvas drawing with cover logic
  const drawFrame = useRef((index: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = imagesRef.current[index];
    if (!img || !img.complete) return;

    const canvasWidth = canvas.width;
    const canvasHeight = canvas.height;
    const imgWidth = img.naturalWidth;
    const imgHeight = img.naturalHeight;

    const imgRatio = imgWidth / imgHeight;
    const canvasRatio = canvasWidth / canvasHeight;

    let drawWidth = canvasWidth;
    let drawHeight = canvasHeight;
    let offsetX = 0;
    let offsetY = 0;

    if (canvasRatio > imgRatio) {
      // Canvas is wider than image
      drawHeight = canvasWidth / imgRatio;
      offsetY = (canvasHeight - drawHeight) / 2;
    } else {
      // Canvas is taller than image
      drawWidth = canvasHeight * imgRatio;
      offsetX = (canvasWidth - drawWidth) / 2;
    }

    ctx.fillStyle = BG_COLOR;
    ctx.fillRect(0, 0, canvasWidth, canvasHeight);
    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
  });

  // Handle canvas resize
  useEffect(() => {
    if (!isPreloaded) return;

    const handleResize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;

      // Draw initial frame
      const currentScroll = scrollYProgress.get();
      const initialFrame = Math.min(
        TOTAL_FRAMES - 1,
        Math.floor(currentScroll * TOTAL_FRAMES)
      );
      drawFrame.current(initialFrame);
    };

    window.addEventListener("resize", handleResize);
    handleResize(); // Trigger initially

    return () => window.removeEventListener("resize", handleResize);
  }, [isPreloaded, scrollYProgress]);

  // Link scroll to frame changes
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (!isPreloaded) return;
    
    // Smooth boundary mapping
    const frameIndex = Math.min(
      TOTAL_FRAMES - 1,
      Math.floor(latest * TOTAL_FRAMES)
    );
    
    drawFrame.current(frameIndex);
  });

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[500vh] bg-[#121212]"
      style={{ contentVisibility: "auto" }}
    >
      {/* Canvas Sticky Viewport */}
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#121212]">
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-out"
          style={{
            width: "100%",
            height: "100%",
            opacity: isPreloaded ? 1 : 0,
          }}
        />
        {isPreloaded && <Overlay scrollYProgress={scrollYProgress} />}
      </div>

      {/* Preloader Overlay */}
      {!isPreloaded && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#121212]">
          <div className="flex flex-col items-center max-w-xs w-full px-6">
            <h1 className="text-xl font-medium text-white tracking-widest mb-6 uppercase text-gradient-purple font-sans">
              PORTFOLIO
            </h1>
            
            {/* Progress percentage */}
            <div className="text-sm font-mono text-[#a3a3a3] mb-2">
              {loadProgress}%
            </div>

            {/* Premium sleek progress bar */}
            <div className="w-full h-[2px] bg-white/5 rounded-full overflow-hidden border border-white/5">
              <div
                className="h-full bg-gradient-to-r from-purple-500 to-indigo-500 transition-all duration-300 ease-out"
                style={{ width: `${loadProgress}%` }}
              />
            </div>
            
            <p className="text-xs text-[#6e6e73] font-sans mt-4 tracking-wide text-center">
              Preloading interactive sequence...
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
