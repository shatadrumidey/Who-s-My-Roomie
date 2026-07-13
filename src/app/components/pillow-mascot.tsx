// Roomie — the pillow mascot, drawn as SVG so each pillow can carry its own
// expression. Matches the hand-drawn brand character: soft cyan body, thick
// dark-teal outline, side seam, and rounded kawaii face with pink cheeks.

export type PillowExpression =
  | "happy"
  | "content"
  | "neutral"
  | "thinking"
  | "sleepy"
  | "sad";

const OUTLINE = "#12474b";
const BODY = "#a6e7ec";
const BODY_SHADE = "#8fdbe1";
const BLUSH = "#f7a8c0";
const FACE = "#12474b";

// Face anchor points
const EL = { x: 118, y: 96 }; // left eye
const ER = { x: 150, y: 92 }; // right eye

function Eyes({ variant }: { variant: PillowExpression }) {
  if (variant === "content") {
    // happy closed eyes  ^  ^
    return (
      <g stroke={FACE} strokeWidth={4.5} strokeLinecap="round" fill="none">
        <path d={`M ${EL.x - 8} ${EL.y + 1} Q ${EL.x} ${EL.y - 8} ${EL.x + 8} ${EL.y + 1}`} />
        <path d={`M ${ER.x - 8} ${ER.y + 1} Q ${ER.x} ${ER.y - 8} ${ER.x + 8} ${ER.y + 1}`} />
      </g>
    );
  }
  if (variant === "sleepy") {
    // droopy closed eyes with tiny lashes
    return (
      <g stroke={FACE} strokeWidth={4.5} strokeLinecap="round" fill="none">
        <path d={`M ${EL.x - 8} ${EL.y - 2} Q ${EL.x} ${EL.y + 6} ${EL.x + 8} ${EL.y - 2}`} />
        <path d={`M ${ER.x - 8} ${ER.y - 2} Q ${ER.x} ${ER.y + 6} ${ER.x + 8} ${ER.y - 2}`} />
      </g>
    );
  }
  if (variant === "sad") {
    return (
      <g stroke={FACE} strokeWidth={4.5} strokeLinecap="round" fill="none">
        <path d={`M ${EL.x - 8} ${EL.y - 3} Q ${EL.x} ${EL.y + 2} ${EL.x + 8} ${EL.y + 1}`} />
        <path d={`M ${ER.x - 8} ${ER.y + 1} Q ${ER.x} ${ER.y + 2} ${ER.x + 8} ${ER.y - 3}`} />
      </g>
    );
  }
  // open eyes (neutral / happy / thinking). Thinking looks up-and-away.
  const dx = variant === "thinking" ? 1.5 : 0;
  const dy = variant === "thinking" ? -2 : 0;
  return (
    <g fill={FACE}>
      <ellipse cx={EL.x} cy={EL.y} rx={5} ry={6.8} />
      <ellipse cx={ER.x} cy={ER.y} rx={5} ry={6.8} />
      {/* eye shines */}
      <circle cx={EL.x - 1.6 + dx} cy={EL.y - 2.4 + dy} r={1.7} fill="#ffffff" />
      <circle cx={ER.x - 1.6 + dx} cy={ER.y - 2.4 + dy} r={1.7} fill="#ffffff" />
    </g>
  );
}

function Mouth({ variant }: { variant: PillowExpression }) {
  const cx = 134;
  const y = 110;
  if (variant === "happy") {
    return <path d={`M ${cx - 12} ${y - 3} Q ${cx} ${y + 15} ${cx + 12} ${y - 3} Z`} fill={FACE} />;
  }
  if (variant === "content") {
    return (
      <path
        d={`M ${cx - 10} ${y} Q ${cx} ${y + 9} ${cx + 10} ${y}`}
        stroke={FACE}
        strokeWidth={4}
        strokeLinecap="round"
        fill="none"
      />
    );
  }
  if (variant === "sleepy") {
    return <ellipse cx={cx} cy={y + 1} rx={4} ry={5} fill={FACE} />;
  }
  if (variant === "sad") {
    return (
      <path
        d={`M ${cx - 10} ${y + 4} Q ${cx} ${y - 4} ${cx + 10} ${y + 4}`}
        stroke={FACE}
        strokeWidth={4}
        strokeLinecap="round"
        fill="none"
      />
    );
  }
  if (variant === "thinking") {
    return (
      <path
        d={`M ${cx - 8} ${y + 1} Q ${cx} ${y + 4} ${cx + 9} ${y - 2}`}
        stroke={FACE}
        strokeWidth={4}
        strokeLinecap="round"
        fill="none"
      />
    );
  }
  // neutral — small open kawaii mouth
  return <ellipse cx={cx} cy={y} rx={6} ry={6.5} fill={FACE} />;
}

export function PillowMascot({
  variant = "neutral",
  size = 160,
  className = "",
}: {
  variant?: PillowExpression;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={Math.round(size * 0.82)}
      viewBox="0 0 220 180"
      fill="none"
      className={className}
      role="img"
      aria-label="Roomie, the pillow mascot"
    >
      {/* Pillow body */}
      <path
        d="M30,42 Q110,14 190,30 Q222,92 200,150 Q115,182 36,160 Q8,96 30,42 Z"
        fill={BODY}
        stroke={OUTLINE}
        strokeWidth={6}
        strokeLinejoin="round"
      />
      {/* Soft top-left shine */}
      <ellipse cx={78} cy={64} rx={30} ry={20} fill="#ffffff" opacity={0.28} />

      {/* Side seam / gusset oval on the left face */}
      <ellipse
        cx={62}
        cy={100}
        rx={19}
        ry={40}
        fill={BODY_SHADE}
        stroke={OUTLINE}
        strokeWidth={5}
        transform="rotate(-7 62 100)"
      />

      {/* Cheeks */}
      <ellipse cx={104} cy={112} rx={9} ry={6} fill={BLUSH} opacity={0.85} />
      <ellipse cx={164} cy={106} rx={9} ry={6} fill={BLUSH} opacity={0.85} />

      <Eyes variant={variant} />
      <Mouth variant={variant} />

      {/* Sleepy Z's */}
      {variant === "sleepy" && (
        <g fill={OUTLINE} fontFamily="'Fredoka One', system-ui, sans-serif">
          <text x={186} y={52} fontSize={15}>z</text>
          <text x={198} y={38} fontSize={12}>z</text>
          <text x={208} y={26} fontSize={9}>z</text>
        </g>
      )}

      {/* Thinking bubbles */}
      {variant === "thinking" && (
        <g fill="#ffffff" stroke={OUTLINE} strokeWidth={3}>
          <circle cx={188} cy={56} r={4} />
          <circle cx={200} cy={42} r={5.5} />
          <circle cx={213} cy={26} r={7} />
        </g>
      )}

      {/* Sad tear */}
      {variant === "sad" && (
        <path
          d="M 110 106 q -5 8 0 12 q 5 -4 0 -12 Z"
          fill="#8fd3ff"
          stroke={OUTLINE}
          strokeWidth={2}
        />
      )}
    </svg>
  );
}
