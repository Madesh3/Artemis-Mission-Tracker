export function Footer() {
  return (
    <footer
      className="w-full py-12 px-6 relative mt-24"
      style={{
        zIndex: 10,
        borderTop: "1px solid rgba(255,255,255,0.05)",
        background: "linear-gradient(to top, #000000, transparent)",
      }}
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <span className="text-xl font-heading tracking-[0.2em] text-white uppercase mb-1">
            Artemis<span className="ml-2" style={{ color: "#FFB347" }}>II</span>
          </span>
          <span className="text-[10px] font-mono tracking-widest uppercase" style={{ color: "rgba(255,255,255,0.4)" }}>
            Mission Tracker
          </span>
        </div>
        
        <div
          className="text-[10px] font-mono tracking-widest text-center md:text-right uppercase max-w-sm leading-relaxed"
          style={{ color: "rgba(255,255,255,0.25)" }}
        >
          Data simulated for demonstration. Not an official NASA product. Graphics powered by Three.js and Framer Motion. 
        </div>
      </div>
    </footer>
  );
}
