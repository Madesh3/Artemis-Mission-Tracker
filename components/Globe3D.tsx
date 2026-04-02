"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Stars, Line, Sphere } from "@react-three/drei";
import * as THREE from "three";

const EARTH_RADIUS = 2.5;
const MOON_RADIUS = 0.7;
const ORBIT_DISTANCE = 20;

/* ── Earth with visible surface detail ── */
function Earth() {
  const earthRef = useRef<THREE.Mesh>(null);
  const atmosRef = useRef<THREE.Mesh>(null);

  useFrame(() => {
    if (earthRef.current) {
      earthRef.current.rotation.y += 0.001;
    }
  });

  return (
    <group>
      {/* Earth sphere — dark with a subtle emissive so it's not a black hole */}
      <Sphere args={[EARTH_RADIUS, 64, 64]} ref={earthRef}>
        <meshStandardMaterial
          color="#0D0620"
          roughness={0.6}
          metalness={0.3}
          emissive="#1a0a30"
          emissiveIntensity={0.4}
        />
      </Sphere>

      {/* Atmospheric rim glow — slightly larger transparent sphere */}
      <Sphere args={[EARTH_RADIUS * 1.08, 64, 64]} ref={atmosRef}>
        <meshBasicMaterial
          color="#4466aa"
          transparent
          opacity={0.08}
          side={THREE.BackSide}
        />
      </Sphere>

      {/* Second larger glow ring */}
      <Sphere args={[EARTH_RADIUS * 1.2, 64, 64]}>
        <meshBasicMaterial
          color="#2a52be"
          transparent
          opacity={0.04}
          side={THREE.BackSide}
        />
      </Sphere>
    </group>
  );
}

/* ── Moon ── */
function Moon() {
  const moonRef = useRef<THREE.Mesh>(null);

  useFrame(() => {
    if (moonRef.current) {
      moonRef.current.rotation.y += 0.002;
    }
  });

  return (
    <group position={[ORBIT_DISTANCE, 2, -ORBIT_DISTANCE * 0.4]}>
      <Sphere args={[MOON_RADIUS, 32, 32]} ref={moonRef}>
        <meshStandardMaterial color="#8B85A0" roughness={0.9} metalness={0.1} emissive="#3a3550" emissiveIntensity={0.2} />
      </Sphere>
      <pointLight color="#aaaacc" intensity={0.3} distance={8} />
    </group>
  );
}

/* ── Trajectory path + capsule ── */
function Trajectory() {
  const capsuleRef = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.PointLight>(null);

  const curve = useMemo(() => {
    return new THREE.CatmullRomCurve3(
      [
        new THREE.Vector3(0, 0, EARTH_RADIUS + 0.5),
        new THREE.Vector3(10, 3, -3),
        new THREE.Vector3(ORBIT_DISTANCE + 3, 2, -ORBIT_DISTANCE * 0.4 - 3),
        new THREE.Vector3(ORBIT_DISTANCE, -3, -ORBIT_DISTANCE * 0.4 + 3),
        new THREE.Vector3(4, -3, 4),
        new THREE.Vector3(-1, 0, EARTH_RADIUS + 0.2),
      ],
      false,
      "catmullrom",
      0.5
    );
  }, []);

  const points = useMemo(() => curve.getPoints(200), [curve]);

  useFrame((state) => {
    if (capsuleRef.current && glowRef.current) {
      const t = (state.clock.elapsedTime % 50) / 50;
      const position = curve.getPointAt(t);
      capsuleRef.current.position.copy(position);
      glowRef.current.position.copy(position);
    }
  });

  return (
    <group>
      {/* Trajectory path */}
      <Line
        points={points}
        color="#FFB347"
        lineWidth={1}
        dashed
        dashSize={0.4}
        dashScale={1}
        dashOffset={0}
        opacity={0.35}
        transparent
      />

      {/* Capsule dot */}
      <Sphere args={[0.08, 16, 16]} ref={capsuleRef}>
        <meshBasicMaterial color="#ffffff" />
      </Sphere>

      {/* Capsule glow */}
      <pointLight ref={glowRef} color="#FF6B1A" intensity={1.5} distance={8} />
    </group>
  );
}

/* ── Main exported component ── */
export function Globe3D() {
  return (
    <div className="w-full h-full min-h-[600px] relative">
      <Canvas
        camera={{ position: [0, 6, 16], fov: 45 }}
        style={{ background: "transparent" }}
        gl={{ alpha: true, antialias: true }}
      >
        {/* No <color attach="background" /> — canvas is transparent so page bg shows through */}
        <fog attach="fog" args={["#03010A", 20, 55]} />

        {/* Lighting */}
        <ambientLight intensity={0.15} color="#ffffff" />
        <directionalLight position={[10, 5, 5]} intensity={1.2} color="#FFB347" />
        <directionalLight position={[-8, -3, -5]} intensity={0.25} color="#4466aa" />

        <Stars radius={60} depth={30} count={2000} factor={3} saturation={0.3} fade speed={0.4} />

        <group rotation={[0.15, -0.3, 0]}>
          <Earth />
          <Moon />
          <Trajectory />
        </group>

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.25}
          maxPolarAngle={Math.PI / 1.6}
          minPolarAngle={Math.PI / 3.5}
          enableDamping
          dampingFactor={0.05}
        />
      </Canvas>
    </div>
  );
}
