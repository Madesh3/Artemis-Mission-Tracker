"use client";

import { useTelemetry } from "@/lib/telemetry";
import { motion } from "framer-motion";
import { ResponsiveContainer, LineChart, Line, YAxis } from "recharts";
import { useEffect, useState } from "react";

function useHistoricalData(value: number | undefined, maxPoints = 20) {
  const [data, setData] = useState<{ value: number }[]>([]);

  useEffect(() => {
    if (value === undefined) return;
    setData((prev) => {
      const next = [...prev, { value }];
      if (next.length > maxPoints) next.shift();
      return next;
    });
  }, [value, maxPoints]);

  return data;
}

function MetricCard({
  title,
  value,
  unit,
  formatter = (v: number) => Math.floor(v).toLocaleString(),
  delay = 0,
}: {
  title: string;
  value?: number;
  unit: string;
  formatter?: (v: number) => string;
  delay?: number;
}) {
  const chartData = useHistoricalData(value);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -4, boxShadow: "0 20px 40px -15px rgba(255, 107, 26, 0.12)" }}
      className="relative p-6 rounded-xl overflow-hidden group transition-all duration-500"
      style={{
        backgroundColor: "#0D0620",
        border: "1px solid rgba(255,255,255,0.08)",
      }}
    >
      {/* Background glow on hover */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
        style={{ background: "linear-gradient(135deg, rgba(255,107,26,0.06), transparent)" }}
      />

      <div className="flex flex-col h-full relative" style={{ zIndex: 1 }}>
        <h3
          className="text-[10px] font-mono tracking-[0.2em] uppercase mb-4"
          style={{ color: "rgba(255,255,255,0.45)" }}
        >
          {title}
        </h3>
        <div className="flex items-baseline gap-2 mb-6">
          <span className="text-4xl md:text-5xl font-heading text-white">
            {value !== undefined ? formatter(value) : "---"}
          </span>
          <span className="text-xs font-mono tracking-widest uppercase" style={{ color: "#FFB347" }}>
            {unit}
          </span>
        </div>

        <div className="h-12 w-full mt-auto opacity-40 group-hover:opacity-100 transition-opacity duration-500">
          {chartData.length > 1 && (
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <YAxis domain={["auto", "auto"]} hide />
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="#FFB347"
                  strokeWidth={1.5}
                  dot={false}
                  isAnimationActive={false}
                />
              </LineChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export function TelemetryGrid() {
  const telemetry = useTelemetry();

  return (
    <section id="telemetry" className="w-full max-w-7xl mx-auto px-6 py-24 relative" style={{ zIndex: 10 }}>
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mb-12"
      >
        <div className="flex items-center gap-4 mb-4">
          <div className="w-12 h-[1px]" style={{ backgroundColor: "rgba(255,179,71,0.5)" }} />
          <h2 className="text-sm font-mono tracking-[0.3em] uppercase" style={{ color: "#FFB347" }}>
            Live Telemetry
          </h2>
        </div>
        <p className="text-3xl font-heading text-white max-w-xl">
          Real-time mission parameters broadcast from tracking networks.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard title="Velocity" value={telemetry?.velocityKmH} unit="km/h" delay={0.1} />
        <MetricCard title="Distance to Earth" value={telemetry?.distanceEarthKm} unit="km" delay={0.2} />
        <MetricCard title="Distance to Moon" value={telemetry?.distanceMoonKm} unit="km" delay={0.3} />
        <MetricCard title="Cabin Temp" value={telemetry?.cabinTempC} unit="°C" formatter={(v) => v.toFixed(1)} delay={0.4} />
        <MetricCard title="Signal Delay" value={telemetry?.signalDelayS} unit="sec" formatter={(v) => v.toFixed(2)} delay={0.5} />
        <MetricCard title="Battery Power" value={telemetry?.batteryPower} unit="%" formatter={(v) => v.toFixed(1)} delay={0.6} />
      </div>
    </section>
  );
}
