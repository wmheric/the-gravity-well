export default function DiagramOrbitalMotion() {
  // Spacecraft sits at the top of the orbit (200, 68)
  // Orbit is an ellipse centered at (200, 200) with rx=132, ry=132
  // At top: velocity is horizontal (rightward), gravity points downward (toward center)
  const cx = 200
  const cy = 200
  const r = 132
  const scX = 200
  const scY = cy - r  // = 68

  return (
    <figure className="my-10 rounded-lg overflow-hidden border border-ink-600">
      <svg
        viewBox="0 0 400 400"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full bg-ink-950"
        aria-label="Earth at center with a spacecraft in orbit — showing velocity sideways and gravity pulling toward Earth"
      >
        {/* Orbit path */}
        <circle
          cx={cx} cy={cy} r={r}
          fill="none"
          stroke="#26445a"
          strokeWidth="1.5"
          strokeDasharray="8,5"
        />

        {/* Earth */}
        <circle cx={cx} cy={cy} r={55} fill="#131e2e" stroke="#2d5470" strokeWidth="1.5" />
        {/* Atmosphere */}
        <circle cx={cx} cy={cy} r={59} fill="none" stroke="#2d5470" strokeWidth="0.5" opacity="0.35" />
        <text x={cx} y={cy + 5} fill="#3a5a70" fontSize="12" fontFamily="system-ui, sans-serif" textAnchor="middle">
          Earth
        </text>

        {/* Spacecraft */}
        <circle cx={scX} cy={scY} r={5} fill="#c4905a" />

        {/* Velocity arrow (horizontal, rightward) */}
        <defs>
          <marker id="arrowBlue" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
            <polygon points="0,0 7,3.5 0,7" fill="#7aa4c0" />
          </marker>
          <marker id="arrowOrange" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
            <polygon points="0,0 7,3.5 0,7" fill="#a07055" />
          </marker>
        </defs>
        <line
          x1={scX + 8} y1={scY}
          x2={scX + 68} y2={scY}
          stroke="#7aa4c0" strokeWidth="1.8"
          markerEnd="url(#arrowBlue)"
        />
        <text x={scX + 82} y={scY + 4} fill="#7aa4c0" fontSize="11" fontFamily="system-ui, sans-serif">
          sideways motion
        </text>

        {/* Gravity arrow (downward, toward Earth center) */}
        <line
          x1={scX} y1={scY + 8}
          x2={scX} y2={scY + 68}
          stroke="#a07055" strokeWidth="1.8"
          markerEnd="url(#arrowOrange)"
        />
        <text x={scX + 6} y={scY + 50} fill="#a07055" fontSize="11" fontFamily="system-ui, sans-serif">
          falling
        </text>

        {/* Annotation: orbit label */}
        <text x="42" y="188" fill="#3a5a70" fontSize="10" fontFamily="system-ui, sans-serif" textAnchor="middle">orbit</text>
        <text x="42" y="200" fill="#3a5a70" fontSize="10" fontFamily="system-ui, sans-serif" textAnchor="middle">path</text>
      </svg>
      <figcaption className="px-5 py-3 bg-ink-800 border-t border-ink-600 text-xs text-warm-gray-600 font-mono tracking-wide">
        Fig. 3 — Orbit: falling toward Earth while moving sideways fast enough to miss it
      </figcaption>
    </figure>
  )
}
