// Dua lapis ombak SVG yang bergerak (lihat .wave di globals.css)
const path =
  "M0,40 C150,80 350,0 600,40 C850,80 1050,0 1200,40 L1200,120 L0,120 Z";

export default function Waves({ className = "fill-slate-50 dark:fill-slate-950" }: { className?: string }) {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 overflow-hidden sm:h-24">
      {["wave wave-slow", "wave"].map((cls) => (
        <svg
          key={cls}
          className={`${cls} absolute bottom-0 h-full ${className}`}
          viewBox="0 0 2400 120"
          preserveAspectRatio="none"
          aria-hidden
        >
          <path d={path} />
          <path d={path} transform="translate(1200,0)" />
        </svg>
      ))}
    </div>
  );
}
