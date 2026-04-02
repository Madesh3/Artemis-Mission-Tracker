"use client";

import React from "react";
import { MoveRight } from "lucide-react";

export function Navigation({ onTrajectoryClick }: { onTrajectoryClick?: () => void }) {
  return (
    <nav
      className="w-full fixed top-0 pb-8 pt-6 px-6 md:px-12 flex items-center justify-between"
      style={{ zIndex: 50 }}
    >
      <div className="flex flex-col">
        <h1 className="text-white font-heading text-xl tracking-[0.2em] font-medium uppercase">
          Artemis II
        </h1>
        <p className="font-mono text-xs tracking-widest mt-1" style={{ color: "rgba(255,255,255,0.5)" }}>
          Mission Tracker
        </p>
      </div>

      <div className="hidden md:flex items-center gap-8">
        <button
          onClick={onTrajectoryClick}
          className="text-xs font-mono tracking-widest uppercase transition-all cursor-pointer hover:text-white"
          style={{ color: "rgba(255,255,255,0.7)", background: "none", border: "none" }}
        >
          Trajectory
        </button>
        <a
          href="#telemetry"
          className="text-xs font-mono tracking-widest uppercase transition-colors hover:text-white"
          style={{ color: "rgba(255,255,255,0.7)" }}
        >
          Telemetry
        </a>
        <a
          href="#crew"
          className="text-xs font-mono tracking-widest uppercase transition-colors hover:text-white"
          style={{ color: "rgba(255,255,255,0.7)" }}
        >
          Crew
        </a>
        <button
          className="flex items-center gap-2 group text-xs font-mono tracking-widest uppercase transition-colors hover:text-white cursor-pointer"
          style={{ color: "rgba(255,255,255,0.7)", background: "none", border: "none" }}
        >
          <span>Live Feed</span>
          <MoveRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </nav>
  );
}
