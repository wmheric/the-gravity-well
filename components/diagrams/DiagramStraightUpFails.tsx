export default function DiagramStraightUpFails() {
  return (
    <figure className="my-10 rounded-lg overflow-hidden border border-ink-600">
      <svg
        viewBox="0 0 400 280"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full bg-ink-950"
        aria-label="A rocket goes up, slows, and falls back to Earth under gravity"
      >
        {/* Earth */}
        <circle cx="200" cy="295" r="80" fill="#131e2e" stroke="#2d5470" strokeWidth="1.5" />

        {/* Upward path (solid) */}
        <line x1="196" y1="213" x2="196" y2="70" stroke="#7aa4c0" strokeWidth="1.5" />
        <polygon points="196,55 190,72 202,72" fill="#7aa4c0" />

        {/* Falling path (dashed) */}
        <line x1="204" y1="70" x2="204" y2="213" stroke="#a07055" strokeWidth="1.5" strokeDasharray="5,4" />
        <polygon points="204,228 198,210 210,210" fill="#a07055" />

        {/* Apex dot */}
        <circle cx="200" cy="66" r="4" fill="#c4905a" />

        {/* Gravity arrow at apex */}
        <line x1="240" y1="80" x2="240" y2="130" stroke="#a07055" strokeWidth="1.5" markerEnd="url(#arrowDown)" />
        <defs>
          <marker id="arrowDown" markerWidth="7" markerHeight="7" refX="3.5" refY="3.5" orient="auto">
            <polygon points="0,0 7,3.5 0,7" fill="#a07055" />
          </marker>
        </defs>
        <text x="250" y="108" fill="#a07055" fontSize="10" fontFamily="system-ui, sans-serif">gravity</text>

        {/* Labels */}
        <text x="110" y="150" fill="#7aa4c0" fontSize="10" fontFamily="system-ui, sans-serif" textAnchor="middle">
          ascent
        </text>
        <text x="290" y="150" fill="#a07055" fontSize="10" fontFamily="system-ui, sans-serif" textAnchor="middle">
          descent
        </text>

        {/* "You return to Earth" label */}
        <text x="200" y="250" fill="#62605a" fontSize="11" fontFamily="system-ui, sans-serif" textAnchor="middle">
          you return to Earth
        </text>
      </svg>
      <figcaption className="px-5 py-3 bg-ink-800 border-t border-ink-600 text-xs text-warm-gray-600 font-mono tracking-wide">
        Fig. 2 — Going straight up: you slow down, stop, and fall back
      </figcaption>
    </figure>
  )
}
