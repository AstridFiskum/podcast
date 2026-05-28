'use client'

function Vignette() {
  return (
    <radialGradient id="vg" cx="30%" cy="22%" r="120%">
      <stop offset="0%" stopColor="rgba(255,255,255,0.06)" />
      <stop offset="100%" stopColor="rgba(0,0,0,0.18)" />
    </radialGradient>
  )
}

export function CoverArt({ spec }) {
  const { kind, bg, fg, ink, lines = [], accent } = spec

  const textNodes = (startY, step, size) =>
    lines.map((l, i) => (
      <text key={i} x="24" y={startY + i * step} fontSize={size} fill={ink}>
        {l}
      </text>
    ))

  if (kind === 'split') {
    return (
      <svg viewBox="0 0 400 400" className="cover-art" preserveAspectRatio="xMidYMid slice">
        <defs><Vignette /></defs>
        <rect width="400" height="400" fill={bg} />
        <rect x="0" y="0" width="400" height="180" fill={fg} />
        <rect width="400" height="400" fill="url(#vg)" />
        <g fontFamily="'Bricolage Grotesque', system-ui, sans-serif" fontWeight="500" letterSpacing="-1.5">
          {textNodes(232, 46, 40)}
        </g>
        {accent === 'heart' && (
          <path
            d="M 320 60 c -16 -22 -54 -8 -54 18 c 0 24 28 38 54 60 c 26 -22 54 -36 54 -60 c 0 -26 -38 -40 -54 -18 z"
            fill={bg}
            opacity="0.4"
          />
        )}
      </svg>
    )
  }

  if (kind === 'stripe') {
    return (
      <svg viewBox="0 0 400 400" className="cover-art" preserveAspectRatio="xMidYMid slice">
        <defs><Vignette /></defs>
        <rect width="400" height="400" fill={bg} />
        {[0, 1, 2, 3, 4].map(i => (
          <rect key={i} x="0" y={i * 80} width="400" height="40" fill={fg} opacity={0.08 + i * 0.05} />
        ))}
        <rect width="400" height="400" fill="url(#vg)" />
        <g fontFamily="'Bricolage Grotesque', system-ui, sans-serif" fontWeight="500" letterSpacing="-2" textAnchor="start">
          {lines.map((l, i) => (
            <text key={i} x="28" y={210 + i * 56} fontSize={lines.length === 1 ? 96 : 52} fill={ink}>{l}</text>
          ))}
        </g>
      </svg>
    )
  }

  if (kind === 'block') {
    return (
      <svg viewBox="0 0 400 400" className="cover-art" preserveAspectRatio="xMidYMid slice">
        <defs><Vignette /></defs>
        <rect width="400" height="400" fill={bg} />
        <rect x="32" y="32" width="100" height="100" fill={fg} />
        <rect width="400" height="400" fill="url(#vg)" />
        <g fontFamily="'Bricolage Grotesque', system-ui, sans-serif" fontWeight="500" letterSpacing="-2.5">
          {lines.map((l, i) => (
            <text key={i} x="32" y={200 + i * 56} fontSize={lines.length === 1 ? 56 : 52} fill={ink}>{l}</text>
          ))}
        </g>
      </svg>
    )
  }

  if (kind === 'circle') {
    return (
      <svg viewBox="0 0 400 400" className="cover-art" preserveAspectRatio="xMidYMid slice">
        <defs><Vignette /></defs>
        <rect width="400" height="400" fill={bg} />
        <circle cx="320" cy="90" r="110" fill={fg} opacity="0.95" />
        <rect width="400" height="400" fill="url(#vg)" />
        <g fontFamily="'Bricolage Grotesque', system-ui, sans-serif" fontWeight="500" letterSpacing="-2">
          {lines.map((l, i) => (
            <text key={i} x="28" y={250 + i * 60} fontSize={lines.length === 1 ? 96 : 64} fill={ink}>{l}</text>
          ))}
        </g>
      </svg>
    )
  }

  if (kind === 'dot') {
    const dots = []
    for (let r = 0; r < 5; r++) {
      for (let c = 0; c < 5; c++) {
        dots.push(
          <circle
            key={`${r}-${c}`}
            cx={50 + c * 75}
            cy={50 + r * 75}
            r="6"
            fill={fg}
            opacity={(r + c) % 3 === 0 ? 0.85 : 0.18}
          />
        )
      }
    }
    return (
      <svg viewBox="0 0 400 400" className="cover-art" preserveAspectRatio="xMidYMid slice">
        <defs><Vignette /></defs>
        <rect width="400" height="400" fill={bg} />
        {dots}
        <rect width="400" height="400" fill="url(#vg)" />
        <g fontFamily="'Bricolage Grotesque', system-ui, sans-serif" fontWeight="500" letterSpacing="-1.5">
          {textNodes(246, 50, 44)}
        </g>
      </svg>
    )
  }

  if (kind === 'diag') {
    return (
      <svg viewBox="0 0 400 400" className="cover-art" preserveAspectRatio="xMidYMid slice">
        <defs><Vignette /></defs>
        <rect width="400" height="400" fill={bg} />
        <polygon points="0,0 400,0 400,140 0,260" fill={fg} opacity="0.92" />
        <rect width="400" height="400" fill="url(#vg)" />
        <g fontFamily="'Bricolage Grotesque', system-ui, sans-serif" fontWeight="500" letterSpacing="-2">
          {textNodes(300, 46, 40)}
        </g>
      </svg>
    )
  }

  if (kind === 'grid') {
    const cells = []
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 4; c++) {
        const filled = (r + c * 2) % 5 === 0
        cells.push(
          <rect
            key={`${r}-${c}`}
            x={c * 100}
            y={r * 100}
            width="100"
            height="100"
            fill={filled ? fg : 'transparent'}
            stroke={fg}
            strokeWidth="1"
            strokeOpacity="0.12"
          />
        )
      }
    }
    return (
      <svg viewBox="0 0 400 400" className="cover-art" preserveAspectRatio="xMidYMid slice">
        <defs><Vignette /></defs>
        <rect width="400" height="400" fill={bg} />
        {cells}
        <rect width="400" height="400" fill="url(#vg)" />
        <g fontFamily="'Bricolage Grotesque', system-ui, sans-serif" fontWeight="500" letterSpacing="-2">
          {lines.map((l, i) => (
            <text key={i} x="24" y={166 + i * 56} fontSize="48" fill={ink}>{l}</text>
          ))}
        </g>
      </svg>
    )
  }

  if (kind === 'tower') {
    return (
      <svg viewBox="0 0 400 400" className="cover-art" preserveAspectRatio="xMidYMid slice">
        <defs><Vignette /></defs>
        <rect width="400" height="400" fill={bg} />
        <rect x="240" y="40" width="60" height="220" fill={fg} opacity="0.85" />
        <rect x="260" y="20" width="20" height="40" fill={fg} />
        <rect width="400" height="400" fill="url(#vg)" />
        <g fontFamily="'Bricolage Grotesque', system-ui, sans-serif" fontWeight="500" letterSpacing="-2">
          {textNodes(300, 48, 44)}
        </g>
      </svg>
    )
  }

  // minimal
  return (
    <svg viewBox="0 0 400 400" className="cover-art" preserveAspectRatio="xMidYMid slice">
      <defs><Vignette /></defs>
      <rect width="400" height="400" fill={bg} />
      <line x1="24" y1="60" x2="376" y2="60" stroke={fg} strokeWidth="1" opacity="0.4" />
      <line x1="24" y1="340" x2="376" y2="340" stroke={fg} strokeWidth="1" opacity="0.4" />
      <rect width="400" height="400" fill="url(#vg)" />
      <g fontFamily="'Bricolage Grotesque', system-ui, sans-serif" fontWeight="500" letterSpacing="-1.5">
        {lines.map((l, i) => (
          <text key={i} x="24" y={210 + i * 56} fontSize="56" fill={ink}>{l}</text>
        ))}
      </g>
      <circle cx="356" cy="356" r="6" fill={fg} />
    </svg>
  )
}
