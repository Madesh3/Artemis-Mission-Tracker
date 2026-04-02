"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { TelemetryGrid } from "@/components/TelemetryGrid";
import { MissionTimeline } from "@/components/MissionTimeline";
import { CrewSection } from "@/components/CrewSection";
import { Footer } from "@/components/Footer";
import { CustomCursor } from "@/components/CustomCursor";
import { AnimatePresence } from "framer-motion";

const Globe3D = dynamic(() => import("@/components/Globe3D").then((mod) => ({ default: mod.Globe3D })), {
  ssr: false,
  loading: () => <div className="w-full h-full" />,
});

const TrajectoryView = dynamic(
  () => import("@/components/TrajectoryView").then((mod) => ({ default: mod.TrajectoryView })),
  { ssr: false, loading: () => <div className="fixed inset-0" style={{ backgroundColor: "#020108", zIndex: 9000 }} /> }
);

export default function Home() {
  const [mounted, setMounted] = useState(false);
  const [showTrajectory, setShowTrajectory] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return <div style={{ backgroundColor: "#03010A", minHeight: "100vh" }} />;

  return (
    <main className="relative min-h-screen overflow-hidden" style={{ backgroundColor: "#03010A" }}>
      {/* Ambient background glows */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 1 }}>
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full blur-[120px]" style={{ background: "rgba(123, 47, 190, 0.06)" }} />
        <div className="absolute top-[40%] right-[-10%] w-[30%] h-[50%] rounded-[100%] blur-[150px]" style={{ background: "rgba(255, 179, 71, 0.04)" }} />
      </div>

      <CustomCursor />
      <Navigation onTrajectoryClick={() => setShowTrajectory(true)} />

      {/* 3D Globe — fixed behind everything */}
      <div className="fixed inset-0 pointer-events-auto" style={{ zIndex: 2 }}>
        <Globe3D />
      </div>

      {/* Content layer above the globe */}
      <div className="relative flex flex-col" style={{ zIndex: 10 }}>
        <div className="pointer-events-none">
          <Hero />
        </div>

        <div className="h-[30vh] md:h-[50vh] w-full pointer-events-none" />

        <div
          className="pointer-events-auto pt-16"
          style={{
            backgroundColor: "#03010A",
            borderTop: "1px solid rgba(255,255,255,0.05)",
            boxShadow: "0 -60px 120px 60px #03010A",
          }}
        >
          <TelemetryGrid />
          <MissionTimeline />
          <CrewSection />
          <Footer />
        </div>
      </div>

      {/* Fullscreen Trajectory View Overlay */}
      <AnimatePresence>
        {showTrajectory && (
          <TrajectoryView onClose={() => setShowTrajectory(false)} />
        )}
      </AnimatePresence>
    </main>
  );
}
