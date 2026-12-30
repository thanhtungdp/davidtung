/** Simple's bot character, drawn in a 64 × 64 box (same shapes as the Simple app). */

export type BotMood = "idle" | "typing" | "working" | "ask" | "done";
export type BotShape = "round" | "square" | "hex";
export type BotColor = "orange" | "teal" | "pink" | "violet" | "blue" | "green";

const shapes: Record<BotShape, string> = {
  round: "M32 5C17 5 5 15.5 5 29.5S17 54 32 54c3 0 5.8-.4 8.5-1.2L54 59l-2.5-12C56 42.5 59 36.5 59 29.5 59 15.5 47 5 32 5Z",
  square: "M19 6h26a13 13 0 0 1 13 13v21a13 13 0 0 1-13 13H28L13 60l1.5-8A13 13 0 0 1 6 40V19A13 13 0 0 1 19 6Z",
  hex: "M26 6.5a12 12 0 0 1 12 0l14 8a12 12 0 0 1 6 10.4v10.2a12 12 0 0 1-6 10.4L53 58l-14-5a12 12 0 0 1-13-.5l-14-7a12 12 0 0 1-6-10.4V24.9a12 12 0 0 1 6-10.4Z",
};

const ink = "var(--bot-ink)";
const line = { fill: "none", stroke: ink, strokeWidth: 4, strokeLinecap: "round" } as const;

function Eyes({ mood }: { mood: BotMood }) {
  if (mood === "done") return <path d="M18 31q5.5-9 11 0M35 31q5.5-9 11 0" {...line} />;
  return (
    <>
      <rect className="eye" x="20" y="21" width="7" height="13" rx="3.5" fill={ink} />
      <rect className="eye" x="37" y="21" width="7" height="13" rx="3.5" fill={ink} />
    </>
  );
}

export function BotFace({
  color,
  shape = "round",
  mood = "idle",
  size = 44,
  className = "",
}: {
  color: BotColor;
  shape?: BotShape;
  mood?: BotMood;
  size?: number;
  className?: string;
}) {
  return (
    <svg aria-hidden="true" className={`bot bot-${mood} ${className}`} width={size} height={size} viewBox="0 0 64 64">
      <g className="body">
        <path d={shapes[shape]} fill={`var(--bot-${color})`} />
        <g className="eyes">
          <Eyes mood={mood} />
        </g>
        {mood === "typing" && (
          <g fill={ink}>
            <circle className="dot" cx="24" cy="43" r="2.6" />
            <circle className="dot" cx="32" cy="43" r="2.6" />
            <circle className="dot" cx="40" cy="43" r="2.6" />
          </g>
        )}
      </g>
      {mood === "working" && (
        <g>
          <rect x="15" y="42" width="34" height="19" rx="4" fill={ink} />
          <circle cx="32" cy="51.5" r="2.5" fill="var(--bot-screen)" />
        </g>
      )}
      {mood === "ask" && (
        <g>
          <circle cx="53" cy="11" r="10" fill={ink} />
          <path d="M53 5.5v6.5M53 16v.2" stroke="var(--bot-screen)" strokeWidth={3} strokeLinecap="round" />
        </g>
      )}
    </svg>
  );
}
