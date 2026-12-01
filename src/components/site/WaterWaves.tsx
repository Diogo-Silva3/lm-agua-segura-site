const path =
  "M0,64 C240,120 480,8 720,64 C960,120 1200,8 1440,64 C1680,120 1920,8 2160,64 C2400,120 2640,8 2880,64 L2880,160 L0,160 Z";

export function WaterWaves() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-32 overflow-hidden">
      <svg className="animate-wave-slow absolute bottom-4 h-28 w-[200%] fill-cyan/25" viewBox="0 0 2880 160" preserveAspectRatio="none">
        <path d={path} />
      </svg>
      <svg className="animate-wave absolute bottom-0 h-24 w-[200%] fill-ocean/40" viewBox="0 0 2880 160" preserveAspectRatio="none">
        <path d={path} />
      </svg>
      <svg className="animate-wave-slow absolute -bottom-2 h-16 w-[200%] fill-ice" viewBox="0 0 2880 160" preserveAspectRatio="none" style={{ animationDirection: "reverse" }}>
        <path d={path} />
      </svg>
    </div>
  );
}
