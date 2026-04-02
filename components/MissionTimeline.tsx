"use client";

import { phases } from "@/lib/missionData";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export function MissionTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const lineScale = useTransform(scrollYProgress, [0, 0.5], [0, 1]);

  return (
    <section id="timeline" ref={containerRef} className="w-full max-w-7xl mx-auto px-6 py-24 relative" style={{ zIndex: 10 }}>
      <div className="mb-16">
        <h2 className="text-sm font-mono tracking-[0.3em] uppercase mb-4" style={{ color: "#FFB347" }}>Timeline</h2>
        <h3 className="text-4xl md:text-5xl font-heading text-white font-light">
          Flight Profile
        </h3>
      </div>

      <div className="relative">
        {/* Horizontal track line on md+, vertical on mobile */}
        <div className="hidden md:block absolute left-0 right-0 top-[23px] h-[2px]" style={{ backgroundColor: "rgba(255,255,255,0.08)" }}>
          <motion.div 
            className="w-full h-full"
            style={{ 
              background: "linear-gradient(to right, #FF6B1A, #FFB347, #7B2FBE)",
              scaleX: lineScale,
              transformOrigin: "left",
            }}
          />
        </div>

        {/* Vertical track line on mobile */}
        <div className="md:hidden absolute top-0 bottom-0 left-[23px] w-[2px]" style={{ backgroundColor: "rgba(255,255,255,0.08)" }}>
          <motion.div 
            className="w-full h-full"
            style={{ 
              background: "linear-gradient(to bottom, #FF6B1A, #FFB347, #7B2FBE)",
              scaleY: lineScale,
              transformOrigin: "top",
            }}
          />
        </div>

        <div className="flex flex-col md:flex-row justify-between relative gap-12 md:gap-4" style={{ zIndex: 10 }}>
          {phases.map((phase, i) => {
            const isActive = phase.status === "active";
            const isPast = phase.status === "past";

            return (
              <motion.div 
                key={phase.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="flex md:flex-col items-start md:items-center gap-6 md:gap-8 md:flex-1 relative group"
              >
                {/* Node */}
                <div className="relative shrink-0 flex items-center justify-center">
                  <div 
                    className="w-12 h-12 rounded-full border-2 flex items-center justify-center transition-all duration-500"
                    style={{
                      borderColor: isActive ? "#FFB347" : isPast ? "rgba(255,255,255,0.4)" : "rgba(255,255,255,0.1)",
                      backgroundColor: isActive ? "#03010A" : isPast ? "rgba(255,255,255,0.05)" : "#03010A",
                      boxShadow: isActive ? "0 0 20px rgba(255,179,71,0.4)" : "none",
                    }}
                  >
                    <div 
                      className="w-3 h-3 rounded-full transition-all duration-500"
                      style={{
                        backgroundColor: isActive ? "#FFB347" : isPast ? "rgba(255,255,255,0.4)" : "transparent",
                        boxShadow: isActive ? "0 0 10px rgba(255,179,71,1)" : "none",
                      }}
                    />
                  </div>
                  
                  {isActive && (
                    <div className="absolute inset-0 rounded-full animate-ping opacity-20" style={{ border: "1px solid #FFB347" }} />
                  )}
                </div>

                {/* Content */}
                <div className="pt-1 md:pt-0 md:text-center flex flex-col md:items-center">
                  <span
                    className="text-xs font-mono tracking-widest uppercase mb-2 block"
                    style={{ color: isActive ? "#FFB347" : isPast ? "rgba(255,255,255,0.6)" : "rgba(255,255,255,0.3)" }}
                  >
                    {phase.date}
                  </span>
                  <h4
                    className="text-xl font-heading mb-2"
                    style={{ color: isActive ? "#FFFFFF" : isPast ? "rgba(255,255,255,0.8)" : "rgba(255,255,255,0.4)" }}
                  >
                    {phase.name}
                  </h4>
                  <p
                    className="text-sm font-sans max-w-[250px]"
                    style={{ color: isActive ? "rgba(255,255,255,0.8)" : isPast ? "rgba(255,255,255,0.5)" : "rgba(255,255,255,0.3)" }}
                  >
                    {phase.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
