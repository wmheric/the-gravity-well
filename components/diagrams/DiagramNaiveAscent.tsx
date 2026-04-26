export default function DiagramNaiveAscent() {
  return (
    <figure className="my-10 rounded-lg overflow-hidden border border-ink-600">
      <svg
        viewBox="0 0 400 260"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full bg-ink-950"
        aria-label="A rocket going straight up from Earth toward space"
      >
        {/* Earth */}
        <circle cx="200" cy="268" r="80" fill="#131e2e" stroke="#2d5470" strokeWidth="1.5" />
        {/* Atmosphere ring */}
        <circle cx="200" cy="268" r="84" fill="none" stroke="#2d5470" strokeWidth="0.5" opacity="0.4" />

        {/* Rocket marker */}
        <circle cx="200" cy="186" r="5" fill="#c4905a" />

        {/* Dashed upward trajectory */}
        <line
          x1="200" y1="178"
          x2="200" y2="62"
          stroke="#7aa4c0" strokeWidth="1.5" strokeDasharray="6,5"
        />

        {/* Arrow head */}
        <polygon points="200,44 193,62 207,62" fill="#7aa4c0" />

        {/* Label */}
        <text x="215" y="54" fill="#7aa4c0" fontSize="11" fontFamily="system-ui, sans-serif" letterSpacing="0.08em">
          SPACE
        </text>
        <text x="215" y="68" fill="#62605a" fontSize="10" fontFamily="system-ui, sans-serif" letterSpacing="0.06em">
          (just go up, right?)
        </text>

        {/* Earth label */}
        <text x="178" y="255" fill="#3a5a70" fontSize="11" fontFamily="system-ui, sans-serif">Earth</text>

        {/* Ground indication */}
        <line x1="150" y1="188" x2="250" y2="188" stroke="#2d5470" strokeWidth="0.5" strokeDasharray="3,4" />
      </svg>
      <figcaption className="px-5 py-3 bg-ink-800 border-t border-ink-600 text-xs text-warm-gray-600 font-mono tracking-wide">
        Fig. 1 — The intuitive idea: just go straight up
      </figcaption>
    </figure>
  )
}
