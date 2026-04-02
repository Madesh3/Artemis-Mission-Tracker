"use client";

import { useRef, useMemo, useState, useCallback, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, Stars, Line, Sphere, Html } from "@react-three/drei";
import * as THREE from "three";
import { motion, AnimatePresence } from "framer-motion";
import { useTelemetry } from "@/lib/telemetry";
import { phases } from "@/lib/missionData";
import { X } from "lucide-react";

const EARTH_RADIUS = 3;
const MOON_RADIUS = 0.82;
const MOON_DISTANCE = 24;

/* ─── Orion Capsule 3D Model ─── */
function OrionCapsule({ position, onClick, isSelected }: {
  position: THREE.Vector3;
  onClick: () => void;
  isSelected: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      // Gentle tumble
      groupRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.3) * 0.1;
      groupRef.current.rotation.x = Math.cos(state.clock.elapsedTime * 0.2) * 0.05;
    }
  });

  return (
    <group ref={groupRef} position={position} onClick={(e) => { e.stopPropagation(); onClick(); }}>
      {/* Main command module — conical */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <coneGeometry args={[0.28, 0.55, 8]} />
        <meshStandardMaterial color="#c0c0c0" metalness={0.8} roughness={0.3} />
      </mesh>

      {/* Heat shield — bottom disc */}
      <mesh position={[0, -0.28, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.29, 0.29, 0.04, 16]} />
        <meshStandardMaterial color="#3a3a3a" metalness={0.6} roughness={0.8} />
      </mesh>

      {/* Service module — cylinder behind */}
      <mesh position={[0, 0.45, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.22, 0.26, 0.6, 8]} />
        <meshStandardMaterial color="#8B85A0" metalness={0.7} roughness={0.4} />
      </mesh>

      {/* Solar panel left */}
      <mesh position={[-0.7, 0.45, 0]}>
        <boxGeometry args={[0.6, 0.02, 0.2]} />
        <meshStandardMaterial color="#1a1a40" metalness={0.3} roughness={0.5} emissive="#0a0a30" emissiveIntensity={0.3} />
      </mesh>

      {/* Solar panel right */}
      <mesh position={[0.7, 0.45, 0]}>
        <boxGeometry args={[0.6, 0.02, 0.2]} />
        <meshStandardMaterial color="#1a1a40" metalness={0.3} roughness={0.5} emissive="#0a0a30" emissiveIntensity={0.3} />
      </mesh>

      {/* Engine nozzle */}
      <mesh position={[0, 0.8, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <coneGeometry args={[0.12, 0.15, 8]} />
        <meshStandardMaterial color="#2a2a2a" metalness={0.9} roughness={0.2} />
      </mesh>

      {/* Glow light around capsule */}
      <pointLight color="#FFB347" intensity={isSelected ? 3 : 1} distance={isSelected ? 8 : 4} />

      {/* Selection ring */}
      {isSelected && (
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.8, 0.85, 32]} />
          <meshBasicMaterial color="#FFB347" transparent opacity={0.6} side={THREE.DoubleSide} />
        </mesh>
      )}

      {/* Click target — invisible larger sphere */}
      <Sphere args={[1, 8, 8]} visible={false}>
        <meshBasicMaterial visible={false} />
      </Sphere>
    </group>
  );
}

/* ─── Enhanced Earth ─── */
function Earth() {
  const earthRef = useRef<THREE.Mesh>(null);

  useFrame(() => {
    if (earthRef.current) earthRef.current.rotation.y += 0.0008;
  });

  return (
    <group>
      <Sphere args={[EARTH_RADIUS, 128, 128]} ref={earthRef}>
        <meshStandardMaterial
          color="#0a0825"
          roughness={0.5}
          metalness={0.4}
          emissive="#100840"
          emissiveIntensity={0.5}
        />
      </Sphere>
      {/* Atmosphere inner */}
      <Sphere args={[EARTH_RADIUS * 1.06, 64, 64]}>
        <meshBasicMaterial color="#3355aa" transparent opacity={0.07} side={THREE.BackSide} />
      </Sphere>
      {/* Atmosphere outer */}
      <Sphere args={[EARTH_RADIUS * 1.15, 64, 64]}>
        <meshBasicMaterial color="#2244aa" transparent opacity={0.04} side={THREE.BackSide} />
      </Sphere>
      {/* Grid lines on Earth for visual detail */}
      <LineRing radius={EARTH_RADIUS * 1.002} segments={64} color="#ffffff" opacity={0.03} />
      <LineRing radius={EARTH_RADIUS * 1.002} segments={64} color="#ffffff" opacity={0.03} rotationX={Math.PI / 2} />
      <LineRing radius={EARTH_RADIUS * 1.002} segments={64} color="#ffffff" opacity={0.02} rotationX={Math.PI / 4} />
      <LineRing radius={EARTH_RADIUS * 1.002} segments={64} color="#ffffff" opacity={0.02} rotationX={-Math.PI / 4} />

      {/* Earth label */}
      <Html position={[0, -EARTH_RADIUS - 0.6, 0]} center>
        <div style={{ color: "rgba(255,255,255,0.4)", fontFamily: "var(--font-mono)", fontSize: 10, letterSpacing: "0.2em", textTransform: "uppercase", whiteSpace: "nowrap" }}>
          Earth
        </div>
      </Html>
    </group>
  );
}

/* ─── Line ring helper ─── */
function LineRing({ radius, segments, color, opacity, rotationX = 0 }: {
  radius: number; segments: number; color: string; opacity: number; rotationX?: number;
}) {
  const points = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= segments; i++) {
      const angle = (i / segments) * Math.PI * 2;
      pts.push(new THREE.Vector3(Math.cos(angle) * radius, 0, Math.sin(angle) * radius));
    }
    return pts;
  }, [radius, segments]);

  return (
    <group rotation={[rotationX, 0, 0]}>
      <Line points={points} color={color} lineWidth={0.5} opacity={opacity} transparent />
    </group>
  );
}

/* ─── Moon ─── */
function Moon() {
  const moonRef = useRef<THREE.Mesh>(null);
  useFrame(() => { if (moonRef.current) moonRef.current.rotation.y += 0.001; });

  return (
    <group position={[MOON_DISTANCE, 1.5, -MOON_DISTANCE * 0.35]}>
      <Sphere args={[MOON_RADIUS, 64, 64]} ref={moonRef}>
        <meshStandardMaterial color="#8B85A0" roughness={0.85} metalness={0.1} emissive="#2a2540" emissiveIntensity={0.3} />
      </Sphere>
      <pointLight color="#aaaacc" intensity={0.4} distance={10} />
      <Html position={[0, -MOON_RADIUS - 0.5, 0]} center>
        <div style={{ color: "rgba(255,255,255,0.4)", fontFamily: "var(--font-mono)", fontSize: 10, letterSpacing: "0.2em", textTransform: "uppercase", whiteSpace: "nowrap" }}>
          Moon · 384,400 km
        </div>
      </Html>
    </group>
  );
}

/* ─── Camera Controller ─── */
function CameraController({ target, shipView }: { target: THREE.Vector3 | null; shipView: boolean }) {
  const { camera } = useThree();
  const controlsRef = useRef<any>(null);

  useFrame(() => {
    if (shipView && target) {
      // Smoothly animate camera towards the capsule
      const desiredPos = new THREE.Vector3(
        target.x + 2.5,
        target.y + 1.2,
        target.z + 2.5
      );
      camera.position.lerp(desiredPos, 0.03);
      if (controlsRef.current) {
        controlsRef.current.target.lerp(target, 0.03);
        controlsRef.current.update();
      }
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      enableZoom={true}
      enablePan={true}
      autoRotate={!shipView}
      autoRotateSpeed={0.15}
      maxDistance={60}
      minDistance={2}
      enableDamping
      dampingFactor={0.05}
      zoomSpeed={0.5}
    />
  );
}

/* ─── Main 3D Scene ─── */
function TrajectoryScene({ onCapsuleClick, shipView, capsulePosition }: {
  onCapsuleClick: (pos: THREE.Vector3) => void;
  shipView: boolean;
  capsulePosition: React.MutableRefObject<THREE.Vector3>;
}) {
  const curve = useMemo(() => {
    return new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, EARTH_RADIUS + 0.6),
      new THREE.Vector3(8, 2.5, 2),
      new THREE.Vector3(14, 3, -4),
      new THREE.Vector3(MOON_DISTANCE + 2, 1.5, -MOON_DISTANCE * 0.35 - 3),
      new THREE.Vector3(MOON_DISTANCE, -1, -MOON_DISTANCE * 0.35 + 4),
      new THREE.Vector3(12, -3, 2),
      new THREE.Vector3(4, -2, 5),
      new THREE.Vector3(-0.5, 0, EARTH_RADIUS + 0.3),
    ], false, "catmullrom", 0.4);
  }, []);

  const trajectoryPoints = useMemo(() => curve.getPoints(300), [curve]);

  // Animated capsule position
  const [currentPos, setCurrentPos] = useState(new THREE.Vector3());
  const [isSelected, setIsSelected] = useState(false);

  useEffect(() => {
    setIsSelected(shipView);
  }, [shipView]);

  // Capsule animation frame
  const CapsuleAnimator = useCallback(() => {
    useFrame((state) => {
      const t = (state.clock.elapsedTime % 80) / 80;
      const pos = curve.getPointAt(t);
      setCurrentPos(pos.clone());
      capsulePosition.current = pos.clone();
    });
    return null;
  }, [curve, capsulePosition]);

  // Split trajectory into traveled vs future portions
  const progressRef = useRef(0);
  const TrajectoryProgress = useCallback(() => {
    useFrame((state) => {
      progressRef.current = (state.clock.elapsedTime % 80) / 80;
    });
    return null;
  }, []);

  return (
    <>
      <color attach="background" args={["#020108"]} />
      <fog attach="fog" args={["#020108", 25, 70]} />

      {/* Lighting */}
      <ambientLight intensity={0.12} />
      <directionalLight position={[15, 8, 10]} intensity={1.0} color="#FFB347" />
      <directionalLight position={[-10, -5, -8]} intensity={0.2} color="#4466aa" />
      <pointLight position={[0, 0, 0]} intensity={0.3} color="#2233aa" distance={20} />

      <Stars radius={80} depth={40} count={3000} factor={3.5} saturation={0.2} fade speed={0.3} />

      <CapsuleAnimator />
      <TrajectoryProgress />

      <group rotation={[0.1, -0.2, 0]}>
        <Earth />
        <Moon />

        {/* Full trajectory path — dashed */}
        <Line
          points={trajectoryPoints}
          color="#FFB347"
          lineWidth={1.2}
          dashed
          dashSize={0.3}
          dashScale={1}
          opacity={0.3}
          transparent
        />

        {/* Bright highlight on the traveled portion */}
        <Line
          points={trajectoryPoints}
          color="#FF6B1A"
          lineWidth={2}
          opacity={0.6}
          transparent
        />

        {/* Waypoint markers along trajectory */}
        {[0.1, 0.25, 0.5, 0.75, 0.9].map((t, i) => {
          const p = curve.getPointAt(t);
          return (
            <group key={i} position={p}>
              <Sphere args={[0.06, 8, 8]}>
                <meshBasicMaterial color="#FFB347" transparent opacity={0.5} />
              </Sphere>
            </group>
          );
        })}

        {/* The Orion Capsule */}
        <OrionCapsule
          position={currentPos}
          onClick={() => onCapsuleClick(currentPos.clone())}
          isSelected={isSelected}
        />

        {/* Distance line Earth → Capsule */}
        {currentPos.lengthSq() > 0 && (
          <Line
            points={[new THREE.Vector3(0, 0, 0), currentPos]}
            color="#FFB347"
            lineWidth={0.5}
            opacity={0.1}
            transparent
            dashed
            dashSize={0.5}
          />
        )}
      </group>

      <CameraController target={shipView ? currentPos : null} shipView={shipView} />
    </>
  );
}

/* ─── HUD Telemetry Circle ─── */
function TelemetryCircle({ value, unit, label, color }: {
  value: string; unit: string; label: string; color: string;
}) {
  return (
    <div className="flex flex-col items-center">
      <div
        className="w-20 h-20 md:w-24 md:h-24 rounded-full flex flex-col items-center justify-center relative"
        style={{
          border: `2px solid ${color}`,
          background: `radial-gradient(circle at center, ${color}15, transparent)`,
        }}
      >
        <span className="text-base md:text-xl font-mono font-bold text-white leading-none">{value}</span>
        <span className="text-[8px] md:text-[9px] font-mono uppercase tracking-wider mt-0.5" style={{ color }}>{unit}</span>
      </div>
      <span className="text-[9px] md:text-[10px] font-mono uppercase tracking-widest mt-2" style={{ color: "rgba(255,255,255,0.5)" }}>
        {label}
      </span>
    </div>
  );
}

/* ─── Timeline Progress Bar ─── */
function TimelineBar() {
  const activeIndex = phases.findIndex(p => p.status === "active");
  const progress = ((activeIndex + 0.5) / phases.length) * 100;

  return (
    <div className="flex items-center gap-0 w-full max-w-3xl mx-auto">
      {phases.map((phase, i) => {
        const isPast = phase.status === "past";
        const isActive = phase.status === "active";

        return (
          <div key={phase.id} className="flex items-center flex-1">
            {/* Node */}
            <div className="flex flex-col items-center relative" style={{ minWidth: 12 }}>
              <div
                className="w-3 h-3 rounded-full border-2 transition-all"
                style={{
                  borderColor: isActive ? "#FFB347" : isPast ? "rgba(255,255,255,0.5)" : "rgba(255,255,255,0.15)",
                  backgroundColor: isActive ? "#FFB347" : isPast ? "rgba(255,255,255,0.3)" : "transparent",
                  boxShadow: isActive ? "0 0 12px rgba(255,179,71,0.8)" : "none",
                }}
              />
              <span
                className="absolute top-5 text-[7px] md:text-[8px] font-mono tracking-wider uppercase whitespace-nowrap"
                style={{
                  color: isActive ? "#FFB347" : isPast ? "rgba(255,255,255,0.5)" : "rgba(255,255,255,0.2)",
                }}
              >
                {phase.name.length > 12 ? phase.name.split(" ").map(w => w[0]).join("") : phase.name}
              </span>
            </div>
            {/* Connecting line */}
            {i < phases.length - 1 && (
              <div className="flex-1 h-[2px] mx-1" style={{
                background: isPast
                  ? "linear-gradient(to right, rgba(255,179,71,0.5), rgba(255,179,71,0.3))"
                  : isActive
                    ? "linear-gradient(to right, rgba(255,179,71,0.3), rgba(255,255,255,0.08))"
                    : "rgba(255,255,255,0.08)",
              }} />
            )}
          </div>
        );
      })}
    </div>
  );
}

/* ═══════════════════════════════════════
   MAIN FULLSCREEN TRAJECTORY VIEW
   ═══════════════════════════════════════ */
export function TrajectoryView({ onClose }: { onClose: () => void }) {
  const telemetry = useTelemetry();
  const [shipView, setShipView] = useState(false);
  const capsulePosition = useRef(new THREE.Vector3());

  const handleCapsuleClick = useCallback((pos: THREE.Vector3) => {
    setShipView(true);
  }, []);

  const handleBackToMap = useCallback(() => {
    setShipView(false);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 flex flex-col"
      style={{ zIndex: 9000, backgroundColor: "#020108" }}
    >
      {/* ─── Top HUD Bar ─── */}
      <div
        className="absolute top-0 left-0 right-0 flex items-start justify-between px-4 md:px-8 pt-4 md:pt-6 pointer-events-none"
        style={{ zIndex: 100 }}
      >
        {/* Left: Mission timer */}
        <div className="pointer-events-auto">
          <div className="flex items-center gap-3 mb-2">
            <div
              className="px-3 py-1 rounded text-[10px] font-mono font-bold tracking-wider uppercase"
              style={{ background: "linear-gradient(135deg, #FF6B1A, #c44dbb)", color: "white" }}
            >
              Artemis II
            </div>
            {shipView && (
              <motion.button
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                onClick={handleBackToMap}
                className="text-[10px] font-mono tracking-wider uppercase px-3 py-1 rounded cursor-pointer"
                style={{ border: "1px solid rgba(255,179,71,0.3)", color: "#FFB347", background: "rgba(255,179,71,0.05)" }}
              >
                ← Map View
              </motion.button>
            )}
          </div>
          <div className="font-mono text-2xl md:text-3xl text-white tracking-wider">
            T+{telemetry?.missionElapsedTime || "00:00:00:00"}
          </div>
          <div className="text-[10px] font-mono tracking-widest uppercase mt-1" style={{ color: "rgba(255,255,255,0.4)" }}>
            {shipView ? "Spacecraft View" : "Visualization"}
          </div>
        </div>

        {/* Right: Close + mode label */}
        <div className="flex items-center gap-4 pointer-events-auto">
          {!shipView && (
            <span className="text-[10px] font-mono tracking-widest uppercase hidden md:block" style={{ color: "rgba(255,255,255,0.3)" }}>
              Click capsule to inspect
            </span>
          )}
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110 cursor-pointer"
            style={{ border: "1px solid rgba(255,255,255,0.15)", backgroundColor: "rgba(255,255,255,0.05)" }}
          >
            <X size={18} color="white" />
          </button>
        </div>
      </div>

      {/* ─── 3D Canvas ─── */}
      <div className="flex-1 w-full">
        <Canvas camera={{ position: [0, 12, 28], fov: 40 }} gl={{ alpha: false, antialias: true }}>
          <TrajectoryScene
            onCapsuleClick={handleCapsuleClick}
            shipView={shipView}
            capsulePosition={capsulePosition}
          />
        </Canvas>
      </div>

      {/* ─── Bottom HUD ─── */}
      <div
        className="absolute bottom-0 left-0 right-0 pointer-events-none"
        style={{ zIndex: 100 }}
      >
        {/* Timeline */}
        <div className="px-6 md:px-16 mb-4">
          <TimelineBar />
        </div>

        {/* Telemetry strip */}
        <div
          className="flex items-center justify-between px-4 md:px-10 py-3 md:py-5"
          style={{
            background: "linear-gradient(to top, rgba(2,1,8,0.95), rgba(2,1,8,0.7), transparent)",
          }}
        >
          {/* Left: phase info */}
          <div className="hidden md:block">
            <div className="text-[10px] font-mono uppercase tracking-widest mb-1" style={{ color: "rgba(255,255,255,0.3)" }}>
              Current Phase
            </div>
            <div className="text-sm font-mono uppercase tracking-wider text-white">
              {phases.find(p => p.status === "active")?.name || "---"}
            </div>
          </div>

          {/* Right: Telemetry circles — NASA style */}
          <div className="flex items-center gap-4 md:gap-6 ml-auto">
            <TelemetryCircle
              value={telemetry ? Math.floor(telemetry.velocityKmH).toLocaleString() : "---"}
              unit="km/h"
              label="Velocity"
              color="#c44dbb"
            />
            <TelemetryCircle
              value={telemetry ? Math.floor(telemetry.distanceEarthKm).toLocaleString() : "---"}
              unit="km"
              label="From Earth"
              color="#4d8dc4"
            />
            <TelemetryCircle
              value={telemetry ? Math.floor(telemetry.distanceMoonKm).toLocaleString() : "---"}
              unit="km"
              label="To Moon"
              color="#FFB347"
            />
          </div>
        </div>
      </div>

      {/* ─── Ship View Detail Panel ─── */}
      <AnimatePresence>
        {shipView && (
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.4 }}
            className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 pointer-events-none"
            style={{ zIndex: 100 }}
          >
            <div
              className="rounded-lg p-5 md:p-6 backdrop-blur-xl"
              style={{
                backgroundColor: "rgba(3,1,10,0.7)",
                border: "1px solid rgba(255,255,255,0.08)",
                maxWidth: 260,
              }}
            >
              <div className="text-[9px] font-mono tracking-[0.3em] uppercase mb-3" style={{ color: "#FFB347" }}>
                Orion MPCV
              </div>
              <div className="text-lg font-heading text-white mb-4">
                Multi-Purpose Crew Vehicle
              </div>

              <div className="space-y-3">
                {[
                  { label: "Mass", value: "26,520 kg" },
                  { label: "Crew", value: "4 Astronauts" },
                  { label: "Cabin Temp", value: telemetry ? `${telemetry.cabinTempC.toFixed(1)} °C` : "---" },
                  { label: "Battery", value: telemetry ? `${telemetry.batteryPower.toFixed(1)}%` : "---" },
                  { label: "Signal Delay", value: telemetry ? `${telemetry.signalDelayS.toFixed(2)}s` : "---" },
                ].map((item) => (
                  <div key={item.label} className="flex justify-between items-center">
                    <span className="text-[10px] font-mono tracking-wider uppercase" style={{ color: "rgba(255,255,255,0.4)" }}>
                      {item.label}
                    </span>
                    <span className="text-xs font-mono text-white">
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-4 pt-3" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                <div className="text-[9px] font-mono tracking-wider uppercase" style={{ color: "rgba(255,255,255,0.3)" }}>
                  Status
                </div>
                <div className="flex items-center gap-2 mt-1">
                  <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: "#4ade80" }} />
                  <span className="text-[10px] font-mono tracking-wider uppercase" style={{ color: "#4ade80" }}>
                    All Systems Nominal
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
