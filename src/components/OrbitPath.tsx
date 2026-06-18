"use client";

export default function OrbitPath({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 600 600"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="orbit-fade" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="var(--color-orange)" stopOpacity="0" />
          <stop offset="50%" stopColor="var(--color-orange)" stopOpacity="0.9" />
          <stop offset="100%" stopColor="var(--color-orange)" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* faint full orbit ring */}
      <ellipse
        cx="300"
        cy="300"
        rx="260"
        ry="170"
        stroke="var(--color-grey-border)"
        strokeWidth="1.5"
        strokeDasharray="2 10"
        transform="rotate(-18 300 300)"
      />

      {/* animated traveling arc */}
      <ellipse
        cx="300"
        cy="300"
        rx="260"
        ry="170"
        stroke="url(#orbit-fade)"
        strokeWidth="2.5"
        strokeDasharray="120 700"
        transform="rotate(-18 300 300)"
      >
        <animate
          attributeName="stroke-dashoffset"
          from="0"
          to="-820"
          dur="7s"
          repeatCount="indefinite"
        />
      </ellipse>

      {/* plane riding the path */}
      <g>
        <animateMotion
          dur="7s"
          repeatCount="indefinite"
          rotate="auto"
          path="M 560,300 A 260,170 0 1 1 40,300 A 260,170 0 1 1 560,300"
          keyPoints="0;1"
          keyTimes="0;1"
          calcMode="linear"
        />
        <g transform="rotate(-18) scale(1.3)">
          <path
            d="M21 12.5 13.5 9 12 2.5 10.5 3l1 6.5L3 13l.5 1.5 8-1.5-1 5 1.7 1 2.3-5.5 6.5-1Z"
            fill="var(--color-orange)"
          />
        </g>
      </g>
    </svg>
  );
}
