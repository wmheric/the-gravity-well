export default function DiagramInheritedOrbit() {
  return (
    <figure className="my-10 rounded-lg overflow-hidden border border-ink-600">
      <svg
        viewBox="0 0 440 280"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full bg-ink-950"
        aria-label="A spacecraft departing Earth retains Earth's orbital velocity and curves into a new orbit rather than falling into the Sun"
      >
        <defs>
          <marker id="arrowBlue_io" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
            <polygon points="0,0 7,3.5 0,7" fill="#7aa4c0" />
          </marker>
          <marker id="arrowGray_io" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
            <polygon points="0,0 7,3.5 0,7" fill="#4a5568" />
          </marker>
        </defs>

        {/* Earth orbit (dashed, faint) */}
        <circle
          cx={200} cy={145} r={135}
          fill="none"
          stroke="#1a3a4a"
          strokeWidth="1"
          strokeDasharray="8,5"
          opacity="0.7"
        />

        {/* Sun */}
        <circle cx={200} cy={145} r={22} fill="#6b4c20" stroke="#c4905a" strokeWidth="1.5" />
        <circle cx={200} cy={145} r={26} fill="none" stroke="#c4905a" strokeWidth="0.5" opacity="0.3" />
        <text x={200} y={150} fill="#a07055" fontSize="11" fontFamily="system-ui, sans-serif" textAnchor="middle">Sun</text>

        {/* Earth */}
        <circle cx={335} cy={145} r={8} fill="#131e2e" stroke="#2d5470" strokeWidth="1.5" />
        <text x={335} y={163} fill="#3a5a70" fontSize="10" fontFamily="system-ui, sans-serif" textAnchor="middle">Earth</text>

        {/* Intended path: dashed line from Earth toward Sun */}
        <line
          x1={327} y1={145}
          x2={228} y2={145}
          stroke="#4a5568"
          strokeWidth="1.4"
          strokeDasharray="5,4"
          markerEnd="url(#arrowGray_io)"
        />
        <text x={278} y={160} fill="#4a5568" fontSize="10" fontFamily="system-ui, sans-serif" textAnchor="middle">aimed at Sun</text>

        {/* Velocity arrow (upward from Earth) */}
        <line
          x1={335} y1={137}
          x2={335} y2={78}
          stroke="#7aa4c0"
          strokeWidth="1.8"
          markerEnd="url(#arrowBlue_io)"
        />
        <text x={348} y={100} fill="#7aa4c0" fontSize="10" fontFamily="system-ui, sans-serif">30 km/s</text>
        <text x={348} y={112} fill="#7aa4c0" fontSize="10" fontFamily="system-ui, sans-serif">sideways</text>

        {/* Actual spacecraft path: upper half of elliptical orbit */}
        {/* Ellipse: aphelion at (335,145), perihelion at (135,145), center (235,145), a=100, b≈94 */}
        <path
          d="M 335 145 C 335 93, 290 51, 235 51 C 180 51, 135 93, 135 145"
          fill="none"
          stroke="#7aa4c0"
          strokeWidth="1.8"
          markerEnd="url(#arrowBlue_io)"
        />

        {/* Direction indicator at arc top */}
        <polygon points="228,47 242,51 228,55" fill="#7aa4c0" opacity="0.8" />

        {/* Label for actual path */}
        <text x={235} y={38} fill="#7aa4c0" fontSize="10" fontFamily="system-ui, sans-serif" textAnchor="middle">actual trajectory</text>
        <text x={235} y={50} fill="#7aa4c0" fontSize="10" fontFamily="system-ui, sans-serif" textAnchor="middle">(new orbit — misses Sun)</text>

        {/* Spacecraft dot at departure */}
        <circle cx={335} cy={145} r={4} fill="#c4905a" />
      </svg>
      <figcaption className="px-5 py-3 bg-ink-800 border-t border-ink-600 text-xs text-warm-gray-600 font-mono tracking-wide">
        Fig. 1 — Inherited orbital velocity bends the spacecraft's path into a new elliptical orbit rather than a fall toward the Sun
      </figcaption>
    </figure>
  )
}
