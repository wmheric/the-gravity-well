export default function DiagramGravityAssists() {
  // Three spacecraft orbits sharing an aphelion at Venus (top of Venus orbit).
  // Sun at (220, 200). Venus orbit radius 100 → Venus at (220, 100).
  // Each orbit: vertical ellipse, aphelion at Venus (220,100), progressively closer perihelion to Sun.
  //   Orbit A (starting): perihelion at (220, 270), center (220,185), rx=83.7, ry=85
  //   Orbit B (after 2nd flyby): perihelion at (220, 250), center (220,175), rx=70.7, ry=75
  //   Orbit C (after 4th flyby): perihelion at (220, 230), center (220,165), rx=54.8, ry=65
  // Bezier kappa ≈ 0.5523

  return (
    <figure className="my-10 rounded-lg overflow-hidden border border-ink-600">
      <svg
        viewBox="0 0 440 300"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full bg-ink-950"
        aria-label="Spacecraft trajectory spiraling inward toward the Sun through repeated Venus gravity-assist flybys"
      >
        <defs>
          <marker id="arrowBlue_ga" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
            <polygon points="0,0 7,3.5 0,7" fill="#7aa4c0" />
          </marker>
          <marker id="arrowAmber_ga" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
            <polygon points="0,0 7,3.5 0,7" fill="#c4905a" />
          </marker>
        </defs>

        {/* Venus orbit (dashed circle) */}
        <circle
          cx={220} cy={200} r={100}
          fill="none"
          stroke="#26445a"
          strokeWidth="1"
          strokeDasharray="8,5"
          opacity="0.6"
        />

        {/* Orbit A — starting orbit (widest, faintest) */}
        <path
          d="M 220 100 C 266 100, 304 138, 304 185 C 304 232, 266 270, 220 270 C 174 270, 136 232, 136 185 C 136 138, 174 100, 220 100 Z"
          fill="none"
          stroke="#2d5470"
          strokeWidth="1.2"
          strokeDasharray="6,5"
          opacity="0.6"
        />

        {/* Orbit B — after 2nd flyby (medium) */}
        <path
          d="M 220 100 C 259 100, 291 134, 291 175 C 291 216, 259 250, 220 250 C 181 250, 149 216, 149 175 C 149 134, 181 100, 220 100 Z"
          fill="none"
          stroke="#4a7a9b"
          strokeWidth="1.4"
          strokeDasharray="5,4"
          opacity="0.75"
        />

        {/* Orbit C — after 4th flyby (tightest, most prominent) */}
        <path
          d="M 220 100 C 250 100, 275 129, 275 165 C 275 201, 250 230, 220 230 C 190 230, 165 201, 165 165 C 165 129, 190 100, 220 100 Z"
          fill="none"
          stroke="#7aa4c0"
          strokeWidth="1.8"
        />

        {/* Direction arrows on right side of each orbit (spacecraft moves downward on right side) */}
        {/* Orbit A: rightmost point ~(304, 185), moving down */}
        <polygon points="304,188 300,178 308,178" fill="#2d5470" opacity="0.6" />
        {/* Orbit B */}
        <polygon points="291,178 287,168 295,168" fill="#4a7a9b" opacity="0.75" />
        {/* Orbit C */}
        <polygon points="275,168 271,158 279,158" fill="#7aa4c0" />

        {/* Orbit labels at perihelion */}
        <text x={232} y={274} fill="#2d5470" fontSize="10" fontFamily="system-ui, sans-serif">1st orbit</text>
        <text x={232} y={254} fill="#4a7a9b" fontSize="10" fontFamily="system-ui, sans-serif">after 2nd flyby</text>
        <text x={232} y={234} fill="#7aa4c0" fontSize="10" fontFamily="system-ui, sans-serif">after 4th flyby</text>

        {/* Sun */}
        <circle cx={220} cy={200} r={24} fill="#6b4c20" stroke="#c4905a" strokeWidth="1.5" />
        <circle cx={220} cy={200} r={28} fill="none" stroke="#c4905a" strokeWidth="0.5" opacity="0.3" />
        <text x={220} y={205} fill="#a07055" fontSize="11" fontFamily="system-ui, sans-serif" textAnchor="middle">Sun</text>

        {/* Venus position (top of Venus orbit) */}
        <circle cx={220} cy={100} r={5} fill="#9b7fa0" stroke="#b89ab8" strokeWidth="1" />
        <text x={220} y={88} fill="#9b7fa0" fontSize="11" fontFamily="system-ui, sans-serif" textAnchor="middle">Venus flyby</text>

        {/* Final approach label */}
        <text x={350} y={168} fill="#c4905a" fontSize="10" fontFamily="system-ui, sans-serif" textAnchor="middle">each pass</text>
        <text x={350} y={180} fill="#c4905a" fontSize="10" fontFamily="system-ui, sans-serif" textAnchor="middle">shrinks orbit</text>
        <line x1={318} y1={174} x2={288} y2={174} stroke="#c4905a" strokeWidth="1" markerEnd="url(#arrowAmber_ga)" />
      </svg>
      <figcaption className="px-5 py-3 bg-ink-800 border-t border-ink-600 text-xs text-warm-gray-600 font-mono tracking-wide">
        Fig. 2 — Repeated Venus flybys bleed off orbital energy, contracting the spacecraft's orbit with each pass
      </figcaption>
    </figure>
  )
}
