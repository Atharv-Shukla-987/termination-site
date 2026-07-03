import React from 'react'

// Stylized SVG combat robot — a wedge-bot with a spinning saw blade and a glowing eye.
// Lightweight stand-in for the (heavy) 3D model, fully on-palette.
const RoboArt = ({ className = '' }) => (
  <svg
    viewBox="0 0 420 360"
    className={className}
    role="img"
    aria-label="Combat robot with a spinning saw blade"
    xmlns="http://www.w3.org/2000/svg"
  >
    <defs>
      <linearGradient id="metal" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#3a2020" />
        <stop offset="1" stopColor="#160b0b" />
      </linearGradient>
      <linearGradient id="blade" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#edd9cc" />
        <stop offset="1" stopColor="#8a8a8a" />
      </linearGradient>
      <radialGradient id="eye" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stopColor="#ffb347" />
        <stop offset="0.5" stopColor="#ff6a00" />
        <stop offset="1" stopColor="#700404" />
      </radialGradient>
      <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="6" result="b" />
        <feMerge>
          <feMergeNode in="b" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>

    {/* ground shadow */}
    <ellipse cx="210" cy="330" rx="150" ry="16" fill="#000" opacity="0.5" />

    {/* treads */}
    <g fill="url(#metal)" stroke="#000" strokeWidth="2">
      <rect x="70" y="250" width="120" height="52" rx="26" />
      <rect x="230" y="250" width="120" height="52" rx="26" />
    </g>
    <g fill="#0c0606">
      {[86, 116, 146, 176].map((x) => (
        <circle key={`l${x}`} cx={x} cy="276" r="12" stroke="#000" strokeWidth="2" />
      ))}
      {[246, 276, 306, 336].map((x) => (
        <circle key={`r${x}`} cx={x} cy="276" r="12" stroke="#000" strokeWidth="2" />
      ))}
    </g>

    {/* body wedge */}
    <polygon
      points="60,250 110,150 320,150 360,250"
      fill="url(#metal)"
      stroke="#ff6a00"
      strokeWidth="2.5"
    />
    {/* front wedge plate */}
    <polygon points="60,250 30,250 100,178 110,150" fill="#0c0606" stroke="#000" strokeWidth="2" />

    {/* rivets on body */}
    <g fill="#5a4a4a">
      {[[120, 165], [150, 165], [270, 165], [300, 165], [130, 235], [290, 235]].map(
        ([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="3" />
        )
      )}
    </g>

    {/* hazard stripe on body */}
    <g clipPath="url(#bodyclip)">
      <clipPath id="bodyclip">
        <polygon points="60,250 110,150 320,150 360,250" />
      </clipPath>
      <rect x="60" y="212" width="300" height="14" fill="#ff6a00" opacity="0.9" />
      <g fill="#080808">
        {Array.from({ length: 16 }).map((_, i) => (
          <rect key={i} x={60 + i * 20} y="212" width="9" height="14" transform="skewX(-20)" />
        ))}
      </g>
    </g>

    {/* eye / sensor */}
    <circle cx="210" cy="190" r="16" fill="url(#eye)" filter="url(#glow)" />
    <circle cx="210" cy="190" r="16" fill="none" stroke="#160b0b" strokeWidth="3" />

    {/* saw arm */}
    <rect x="300" y="120" width="16" height="70" rx="4" fill="url(#metal)" stroke="#000" strokeWidth="2" />

    {/* spinning saw blade */}
    <g style={{ transformOrigin: '344px 110px' }} className="animate-spin-slow">
      <g fill="url(#blade)" stroke="#160b0b" strokeWidth="2">
        {Array.from({ length: 10 }).map((_, i) => {
          const a = (i * 36 * Math.PI) / 180
          const x1 = 344 + Math.cos(a) * 40
          const y1 = 110 + Math.sin(a) * 40
          const x2 = 344 + Math.cos(a + 0.28) * 56
          const y2 = 110 + Math.sin(a + 0.28) * 56
          const x3 = 344 + Math.cos(a + 0.56) * 40
          const y3 = 110 + Math.sin(a + 0.56) * 40
          return <polygon key={i} points={`${x1},${y1} ${x2},${y2} ${x3},${y3}`} />
        })}
      </g>
      <circle cx="344" cy="110" r="40" fill="#2a1616" stroke="#ff6a00" strokeWidth="2" />
      <circle cx="344" cy="110" r="10" fill="#0c0606" stroke="#5a4a4a" strokeWidth="2" />
    </g>
  </svg>
)

export default RoboArt
