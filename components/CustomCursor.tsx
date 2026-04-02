"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName.toLowerCase() === "a" ||
        target.tagName.toLowerCase() === "button" ||
        target.closest("a") ||
        target.closest("button")
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, []);

  return (
    <>
      {/* Outer reticle */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none flex items-center justify-center"
        style={{
          width: 32,
          height: 32,
          borderRadius: "50%",
          border: "1px solid rgba(255,107,26,0.4)",
          zIndex: 9999,
          mixBlendMode: "screen",
        }}
        animate={{
          x: mousePosition.x - 16,
          y: mousePosition.y - 16,
          scale: isHovering ? 1.5 : 1,
          borderColor: isHovering ? "rgba(255, 179, 71, 0.8)" : "rgba(255, 107, 26, 0.4)",
        }}
        transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
      >
        {/* Crosshair ticks */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2" style={{ width: 2, height: 4, backgroundColor: "rgba(255,107,26,0.4)" }} />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2" style={{ width: 2, height: 4, backgroundColor: "rgba(255,107,26,0.4)" }} />
        <div className="absolute left-0 top-1/2 -translate-y-1/2" style={{ width: 4, height: 2, backgroundColor: "rgba(255,107,26,0.4)" }} />
        <div className="absolute right-0 top-1/2 -translate-y-1/2" style={{ width: 4, height: 2, backgroundColor: "rgba(255,107,26,0.4)" }} />
      </motion.div>
      
      {/* Inner dot */}
      <motion.div
        className="fixed top-0 left-0 rounded-full pointer-events-none"
        style={{
          width: 6,
          height: 6,
          backgroundColor: "#FFB347",
          zIndex: 10000,
        }}
        animate={{
          x: mousePosition.x - 3,
          y: mousePosition.y - 3,
          scale: isHovering ? 0 : 1,
        }}
        transition={{ type: "spring", stiffness: 300, damping: 20, mass: 0.1 }}
      />
    </>
  );
}
