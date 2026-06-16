export function HeroDecoIcon() {
  return (
    <div
      className="pointer-events-none absolute top-0 right-0 bottom-0 w-[46%] overflow-hidden opacity-[0.12] max-[768px]:hidden"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 600 800"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
      >
        <circle
          cx="400"
          cy="400"
          r="320"
          stroke="rgba(201,151,59,0.6)"
          strokeWidth="1"
        />
        <circle
          cx="400"
          cy="400"
          r="220"
          stroke="rgba(62,114,236,0.5)"
          strokeWidth="0.8"
        />
        <circle
          cx="400"
          cy="400"
          r="120"
          stroke="rgba(201,151,59,0.4)"
          strokeWidth="0.6"
        />
        <line
          x1="80"
          y1="400"
          x2="720"
          y2="400"
          stroke="rgba(255,255,255,0.2)"
          strokeWidth="0.5"
        />
        <line
          x1="400"
          y1="80"
          x2="400"
          y2="720"
          stroke="rgba(255,255,255,0.2)"
          strokeWidth="0.5"
        />
        <circle cx="400" cy="80" r="5" fill="rgba(201,151,59,0.8)" />
        <circle cx="720" cy="400" r="5" fill="rgba(62,114,236,0.8)" />
        <circle cx="400" cy="720" r="5" fill="rgba(201,151,59,0.8)" />
        <circle cx="80" cy="400" r="5" fill="rgba(62,114,236,0.8)" />
      </svg>
    </div>
  );
}
