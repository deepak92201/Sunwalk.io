type Props = {
  flip?: boolean;
  color?: "navy" | "white" | "grey-light";
};

export default function CurveDivider({ flip = false, color = "navy" }: Props) {
  const fill =
    color === "navy"
      ? "var(--color-navy)"
      : color === "white"
        ? "var(--color-white)"
        : "var(--color-grey-light)";

  return (
    <div
      className={`relative h-16 w-full overflow-hidden sm:h-24 ${flip ? "rotate-180" : ""}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1200 120"
        preserveAspectRatio="none"
        className="absolute bottom-0 h-full w-full"
      >
        <path
          d="M0,0 C300,120 900,0 1200,90 L1200,120 L0,120 Z"
          fill="var(--color-orange)"
          opacity="0.9"
        />
        <path
          d="M0,15 C300,130 900,15 1200,100 L1200,120 L0,120 Z"
          fill={fill}
        />
      </svg>
    </div>
  );
}
