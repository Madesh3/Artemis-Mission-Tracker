"use client";

import { motion } from "framer-motion";
import { useTelemetry } from "@/lib/telemetry";
import { phases } from "@/lib/missionData";

export function Hero() {
  const telemetry = useTelemetry();
  const activePhase = phases.find((p) => p.status === "active") || phases[0];

  return (
    <section className="relative w-full h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden pointer-events-none">
      
      {/* Scroll indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
      >
        <span className="text-[10px] font-mono tracking-[0.3em] uppercase" style={{ color: "rgba(255,255,255,0.4)" }}>
          Scroll to track
        </span>
        <div className="w-[1px] h-12 overflow-hidden relative" style={{ backgroundColor: "rgba(255,255,255,0.1)" }}>
          <motion.div 
            className="w-full h-1/2"
            style={{ backgroundColor: "#FFB347" }}
            animate={{ y: ["-100%", "200%"] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          />
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-4xl mx-auto flex flex-col items-center mt-20"
      >
        {/* Phase Badge */}
        <div
          className="flex items-center gap-3 px-4 py-1.5 rounded-full backdrop-blur-md mb-8 pointer-events-auto"
          style={{
            border: "1px solid rgba(255,255,255,0.1)",
            backgroundColor: "rgba(255,255,255,0.05)",
          }}
        >
          <motion.div 
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: "#FFB347", boxShadow: "0 0 10px rgba(255,179,71,0.8)" }}
            animate={{ opacity: [1, 0.5, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
          />
          <span className="text-xs font-mono uppercase tracking-widest" style={{ color: "rgba(255,255,255,0.9)" }}>
            {activePhase.name}
          </span>
        </div>

        {/* Headline */}
        <h1
          className="text-6xl md:text-8xl lg:text-[10rem] font-heading font-normal tracking-[0.15em] leading-none mb-6 ml-[0.15em]"
          style={{
            background: "linear-gradient(to bottom, #FFFFFF, rgba(255,255,255,0.6))",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          ARTEMIS II
        </h1>
        
        <p className="text-base md:text-lg font-sans font-light tracking-wide max-w-lg mb-12" style={{ color: "rgba(255,255,255,0.6)" }}>
          First crewed lunar flyby since Apollo 17 &middot; April 2026
        </p>

        {/* MET Counter */}
        <div
          className="flex flex-col items-center px-12 py-6 rounded-2xl backdrop-blur-xl"
          style={{
            border: "1px solid rgba(255,255,255,0.05)",
            backgroundColor: "rgba(3,1,10,0.5)",
          }}
        >
          <span className="text-xs font-mono tracking-[0.3em] uppercase mb-3" style={{ color: "#FFB347" }}>
            Mission Elapsed Time
          </span>
          <div className="text-4xl md:text-6xl font-mono font-light text-white tracking-widest">
            {telemetry?.missionElapsedTime || "00:00:00:00"}
          </div>
          <div className="flex gap-8 md:gap-14 mt-2 text-[10px] tracking-[0.4em] uppercase font-mono" style={{ color: "rgba(255,255,255,0.4)" }}>
            <span>Days</span>
            <span>Hrs</span>
            <span>Min</span>
            <span>Sec</span>
          </div>
        </div>

        {/* Simulation badge */}
        <div className="mt-6 pointer-events-auto">
          <span
            className="text-[9px] font-mono tracking-[0.3em] uppercase px-3 py-1 rounded-full"
            style={{
              color: "rgba(255,179,71,0.6)",
              border: "1px solid rgba(255,179,71,0.2)",
              backgroundColor: "rgba(255,179,71,0.05)",
            }}
          >
            Simulation Mode
          </span>
        </div>
      </motion.div>
    </section>
  );
}
