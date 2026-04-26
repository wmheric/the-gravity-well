export default function DiagramTurningIntoOrbit() {
  return (
    <figure className="my-10 rounded-lg overflow-hidden border border-ink-600">
      <svg
        viewBox="0 0 400 300"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full bg-ink-950"
        aria-label="A rocket rises vertically then tilts sideways, transitioning into orbital trajectory"
      >
        <defs>
          <marker id="arrowTraj" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
            <polygon points="0,0 7,3.5 0,7" fill="#7aa4c0" />
          </marker>
          <marker id="arrowSmall" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <polygon points="0,0 6,3 0,6" fill="#62605a" />
          </marker>
        </defs>

        {/* Earth arc — large circle mostly below frame */}
        <circle cx="80" cy="340" r="120" fill="#131e2e" stroke="#2d5470" strokeWidth="1.5" />

        {/* Launch point on Earth surface */}
        <circle cx="80" cy="220" r="4" fill="#c4905a" />

        {/* Phase 1: vertical ascent */}
        <line x1="80" y1="216" x2="80" y2="140" stroke="#7aa4c0" strokeWidth="1.5" />

        {/* Phase 2: gravity turn — cubic bezier from (80,140) curving right to (360,80) */}
        <path
          d="M 80 140 C 80 80 200 68 360 75"
          fill="none"
          stroke="#7aa4c0"
          strokeWidth="1.5"
          strokeDasharray="7,5"
          markerEnd="url(#arrowTraj)"
        />

        {/* Phase labels */}
        <text x="90" y="185" fill="#62605a" fontSize="10" fontFamily="system-ui, sans-serif">
          ① vertical
        </text>
        <text x="90" y="197" fill="#62605a" fontSize="10" fontFamily="system-ui, sans-serif">
          ascent
        </text>

        <text x="158" y="95" fill="#62605a" fontSize="10" fontFamily="system-ui, sans-serif">
          ② gravity turn
        </text>

        <text x="290" y="60" fill="#7aa4c0" fontSize="10" fontFamily="system-ui, sans-serif">
          ③ orbital speed
        </text>
        <text x="290" y="73" fill="#62605a" fontSize="10" fontFamily="system-ui, sans-serif">
          (mostly sideways)
        </text>

        {/* Arrow at transition showing horizontal direction */}
        <line x1="200" y1="86" x2="240" y2="84" stroke="#62605a" strokeWidth="1" markerEnd="url(#arrowSmall)" />

        {/* Earth label */}
        <text x="80" y="320" fill="#3a5a70" fontSize="11" fontFamily="system-ui, sans-serif" textAnchor="middle">
          Earth
        </text>
      </svg>
      <figcaption className="px-5 py-3 bg-ink-800 border-t border-ink-600 text-xs text-warm-gray-600 font-mono tracking-wide">
        Fig. 4 — Real rockets go up briefly, then tilt and accelerate sideways into orbit
      </figcaption>
    </figure>
  )
}
