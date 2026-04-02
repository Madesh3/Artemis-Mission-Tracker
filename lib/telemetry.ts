"use client";

import { useState, useEffect } from "react";
import { simulationMetadata } from "./missionData";

export interface TelemetryData {
  velocityKmH: number;
  altitudeKm: number;
  distanceEarthKm: number;
  distanceMoonKm: number;
  missionElapsedTime: string;
  cabinTempC: number;
  signalDelayS: number;
  batteryPower: number;
}

export function useTelemetry() {
  const [telemetry, setTelemetry] = useState<TelemetryData | null>(null);

  useEffect(() => {
    // Generate deterministic but "live" looking data
    const generateTelemetry = () => {
      const now = new Date();
      // Fast forward the mission date just for demonstration if we are before launch, or simulate based on reality
      // Let's pretend launch was exactly 3 days ago for a cool "in-flight" demo
      const launchStr = localStorage.getItem("simulatedLaunch");
      const launchDate = launchStr ? new Date(launchStr) : new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000);
      
      if (!launchStr) {
        localStorage.setItem("simulatedLaunch", launchDate.toISOString());
      }
      
      const elapsedMs = now.getTime() - launchDate.getTime();
      const elapsedSec = Math.floor(elapsedMs / 1000);
      const days = Math.floor(elapsedSec / (24 * 3600));
      const hours = Math.floor((elapsedSec % (24 * 3600)) / 3600);
      const minutes = Math.floor((elapsedSec % 3600) / 60);
      const seconds = elapsedSec % 60;
      const met = `${days.toString().padStart(2, '0')}:${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
      
      const progress = Math.min(elapsedMs / (simulationMetadata.totalDurationDays * 24 * 60 * 60 * 1000), 1);
      
      // Calculate distances using a basic bezier or sine curve for dramatic effect
      // Max distance occurs around the flyby (progress ~ 0.5)
      const distanceFactor = Math.sin(progress * Math.PI);
      const distanceEarth = distanceFactor * simulationMetadata.maxDistanceKm;
      const distanceMoon = Math.max(10000, 384400 - distanceEarth); // Simplified distance

      const velocity = 39000 - (distanceFactor * 30000); // Slower at apoapsis (lunar flyby)

      setTelemetry({
        velocityKmH: velocity + (Math.random() * 50 - 25), // Add slight jitter
        altitudeKm: distanceEarth, // simplified as altitude from earth surface
        distanceEarthKm: distanceEarth + (Math.random() * 10 - 5),
        distanceMoonKm: distanceMoon - (Math.random() * 5 - 2.5),
        missionElapsedTime: isNaN(days) ? "00:00:00:00" : met,
        cabinTempC: 22.4 + (Math.sin(now.getTime() / 10000) * 0.5),
        signalDelayS: distanceEarth / 299792, // speed of light
        batteryPower: 98.4 - (Math.random() * 0.2), 
      });
    };

    generateTelemetry();
    const interval = setInterval(generateTelemetry, 1000); // 1Hz telemetry like real consoles
    
    return () => clearInterval(interval);
  }, []);

  return telemetry;
}
