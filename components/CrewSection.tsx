"use client";

import { crew } from "@/lib/missionData";
import { motion } from "framer-motion";

export function CrewSection() {
  return (
    <section id="crew" className="w-full max-w-7xl mx-auto px-6 py-24 relative overflow-hidden" style={{ zIndex: 10 }}>
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
        <div>
          <h2 className="text-sm font-mono tracking-[0.3em] uppercase mb-4" style={{ color: "#FFB347" }}>Crew</h2>
          <h3 className="text-4xl md:text-5xl lg:text-7xl font-heading text-white font-light">
            The Vanguard
          </h3>
        </div>
        <p className="font-sans max-w-sm text-sm" style={{ color: "rgba(255,255,255,0.5)" }}>
          Four individuals representing humanity&apos;s return to deep space. The first crew to venture beyond low Earth orbit in over fifty years.
        </p>
      </div>

      <div className="relative mt-12">
        {/* Subtle arc background element */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[80%] w-[120%] h-[500px] rounded-[100%] pointer-events-none" style={{ borderTop: "1px solid rgba(255,255,255,0.04)" }} />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full relative" style={{ zIndex: 10 }}>
          {crew.map((member, i) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, delay: i * 0.15 }}
              className="group relative"
            >
              {/* Photo container */}
              <div className="aspect-[3/4] overflow-hidden rounded-sm relative" style={{ backgroundColor: "#1F1735" }}>
                {/* Decorative initials instead of broken image URLs */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="font-heading text-8xl font-light select-none" style={{ color: "rgba(255,255,255,0.04)" }}>
                    {member.name.split(" ").map(n => n[0]).join("")}
                  </span>
                </div>

                {/* Amber/warm tint overlay on hover */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-700"
                  style={{
                    background: "linear-gradient(135deg, #FF6B1A, #FFB347, #7B2FBE)",
                    mixBlendMode: "color",
                  }}
                />
                {/* Bottom gradient for text legibility */}
                <div
                  className="absolute inset-0"
                  style={{
                    background: "linear-gradient(to top, #03010A 0%, rgba(3,1,10,0.6) 40%, transparent 100%)",
                  }}
                />

                {/* Text content overlaid on image bottom */}
                <div className="absolute bottom-0 left-0 p-6 w-full">
                  <p className="text-[10px] font-mono tracking-widest uppercase mb-2" style={{ color: "#FFB347" }}>
                    {member.role} &middot; {member.agency}
                  </p>
                  <h4 className="text-2xl font-heading text-white leading-tight mb-2">
                    {member.name}
                  </h4>
                  
                  {/* Extra details revealed on hover */}
                  <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-all duration-500 ease-out">
                    <div className="overflow-hidden">
                      <p
                        className="text-xs font-sans italic mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                        style={{ transitionDelay: "300ms", color: "rgba(255,255,255,0.6)" }}
                      >
                        &ldquo;{member.fact}&rdquo;
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
