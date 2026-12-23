const SEGMENT_POINTS = {
  a: "5,0 21,0 18,4 8,4",
  b: "22,1 22,21 18,19 18,5",
  c: "22,25 22,45 18,41 18,27",
  d: "5,46 21,46 18,42 8,42",
  e: "4,25 8,27 8,41 4,45",
  f: "4,1 8,5 8,19 4,21",
  g: "6,23 9,21 17,21 20,23 17,25 9,25",
} as const;

type Segment = keyof typeof SEGMENT_POINTS;

const SEGMENTS = Object.keys(SEGMENT_POINTS) as Segment[];

/** Lit segments for digits 0 to 9. */
const DIGITS: readonly string[] = [
  "abcdef",
  "bc",
  "abdeg",
  "abcdg",
  "bcfg",
  "acdfg",
  "acdefg",
  "abc",
  "abcdefg",
  "abcdfg",
];

function LedDigit({ value, x }: { value: number | "-"; x: number }) {
  const lit = value === "-" ? "g" : (DIGITS[value] ?? "");
  return (
    <g transform={`translate(${x} 0)`}>
      {SEGMENTS.map((segment) => (
        <polygon
          key={segment}
          points={SEGMENT_POINTS[segment]}
          fill={lit.includes(segment) ? "#FF4A32" : "#34100B"}
        />
      ))}
    </g>
  );
}

interface LedCounterProps {
  label: string;
  value: number | "-";
  total: number;
  align?: "left" | "right";
}

/** Fare-meter style seven-segment counter. Expects single-digit numbers or "-". */
export function LedCounter({
  label,
  value,
  total,
  align = "left",
}: LedCounterProps) {
  return (
    <div className={align === "right" ? "text-right" : "text-left"}>
      <span
        className="block font-mono text-[11px] leading-tight font-medium text-[#FF9A86]"
        aria-hidden="true"
      >
        {label}
      </span>
      <svg
        viewBox="0 0 78 46"
        role="img"
        aria-label={`${label} ${value}/${total}`}
        className={`mt-1 block h-[34px] w-auto ${
          align === "right" ? "ml-auto" : ""
        }`}
      >
        <LedDigit value={value} x={0} />
        <polygon points="42,0 47,0 37,46 32,46" fill="#FF4A32" />
        <LedDigit value={total} x={52} />
      </svg>
    </div>
  );
}
