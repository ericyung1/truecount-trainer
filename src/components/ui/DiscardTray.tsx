import React from 'react'

interface DiscardTrayProps {
  totalDecks: number
  decksDiscarded: number
  className?: string
  showLabel?: boolean
}

export const DiscardTray: React.FC<DiscardTrayProps> = ({
  totalDecks,
  decksDiscarded,
  className = '',
  showLabel = false,
}) => {
  // ---------- VIEWBOX ----------
  const W = 420
  const H = 400

  // ---------- GEOMETRY (shallow wedge shape like reference photo) ----------
  const tray = {
    x: 110,             // centered
    yTop: 140,          // lower starting point
    width: 200,         // wider for more horizontal look
    depth: 45,          // much shallower depth
    height: 140,        // much shorter height - more horizontal
    wall: { fillOp: 0.08, strokeOp: 0.55, strokeW: 1.8 },
  }
  const yBottom = tray.yTop + tray.height

  // Subtle perspective - more like reference photo
  const depthRise = 25

  // Top rim (mirrored - depth now goes to the left)
  const topFL: [number, number] = [tray.x - tray.depth, tray.yTop - depthRise]
  const topFR: [number, number] = [tray.x, tray.yTop]
  const topBR: [number, number] = [tray.x + tray.width, tray.yTop]
  const topBL: [number, number] = [tray.x + tray.width - tray.depth, tray.yTop - depthRise]

  // Bottom footprint (mirrored - directly under top; same X, +height in Y and with rise applied)
  const botFL: [number, number] = [tray.x - tray.depth, yBottom - depthRise]
  const botFR: [number, number] = [tray.x, yBottom]
  const botBR: [number, number] = [tray.x + tray.width, yBottom]
  const botBL: [number, number] = [tray.x + tray.width - tray.depth, yBottom - depthRise]

  // ---------- CARD STACK ----------
  const pct = Math.max(0, Math.min(1, decksDiscarded / Math.max(1, totalDecks)))
  const headroom = 30           // much less headroom for shallow tray
  const stackMax = tray.height - headroom
  const stackH   = pct * stackMax
  const inset    = 8            // smaller inset for proportions

  const cardTopFrontY = yBottom - stackH

  const ctFL: [number, number] = [tray.x - tray.depth + inset, cardTopFrontY - depthRise]
  const ctFR: [number, number] = [tray.x + inset, cardTopFrontY]
  const ctBR: [number, number] = [tray.x + tray.width - inset, cardTopFrontY]
  const ctBL: [number, number] = [tray.x + tray.width - tray.depth - inset, cardTopFrontY - depthRise]

  const cbFL: [number, number] = [ctFL[0], ctFL[1] + stackH]
  const cbFR: [number, number] = [ctFR[0], ctFR[1] + stackH]
  const cbBR: [number, number] = [ctBR[0], ctBR[1] + stackH]
  const cbBL: [number, number] = [ctBL[0], ctBL[1] + stackH]

  // ---------- BASE (attached; no lift) ----------
  const baseThick = 20          // thinner base for shallow look
  const baseMarginFront = 8     // smaller margins
  const baseMarginRight = 6

  const bTopFL: [number, number] = [botFL[0] - baseMarginRight, botFL[1]]
  const bTopFR: [number, number] = [botFR[0] - baseMarginFront, botFR[1]]
  const bTopBR: [number, number] = [botBR[0] + baseMarginFront, botBR[1]]
  const bTopBL: [number, number] = [botBL[0] + baseMarginRight, botBL[1]]

  const bBotFL: [number, number] = [bTopFL[0], bTopFL[1] + baseThick]
  const bBotFR: [number, number] = [bTopFR[0], bTopFR[1] + baseThick]
  const bBotBR: [number, number] = [bTopBR[0], bTopBR[1] + baseThick]
  const bBotBL: [number, number] = [bTopBL[0], bTopBL[1] + baseThick]

  // Shadow anchor = centroid of bottom base quad
  const shadowCx =
    (bBotFL[0] + bBotFR[0] + bBotBR[0] + bBotBL[0]) / 4
  const shadowCy =
    (bBotFL[1] + bBotFR[1] + bBotBR[1] + bBotBL[1]) / 4 + 2

  // ---------- GLOBAL "PERSPECTIVE" TRANSFORM ----------
  // Subtle perspective like reference photo
  const skewY = -8              // much less skew
  const scaleY = 0.92           // less compression
  const transform = `skewY(${skewY}) scale(1, ${scaleY})`

  return (
    <div className={`flex justify-center ${className}`}>
      <svg
        width={W}
        height={H}
        viewBox={`0 0 ${W} ${H}`}
        className="w-full max-w-sm md:max-w-md"
        style={{ height: 'auto' }}
      >
        <defs>
          {/* Soft floor shadow */}
          <filter id="softShadow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur in="SourceAlpha" stdDeviation="10" result="b" />
            <feOffset dy="4" result="o" />
            <feComponentTransfer><feFuncA type="linear" slope="0.22" /></feComponentTransfer>
            <feMerge><feMergeNode in="o" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>

          {/* Base shading */}
          <linearGradient id="baseShade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1b1b1b" />
            <stop offset="100%" stopColor="#0a0a0a" />
          </linearGradient>

          {/* Card patterns */}
          <pattern id="cardBackPattern" patternUnits="userSpaceOnUse" width="8" height="8" patternTransform="rotate(45)">
            <rect width="8" height="8" fill="#df2f2f" />
            <path d="M0 4H8 M4 0V8" stroke="#fff" strokeWidth="1" opacity="0.95" />
          </pattern>
          <pattern id="edgeStripes" patternUnits="userSpaceOnUse" width="4" height="3">
            <rect width="4" height="3" fill="#ececec" />
            <rect y="1.5" width="4" height="1.5" fill="#dfbcbc" />
          </pattern>

          <style>{`
            .acrylic-fill { fill: rgba(255,255,255,${tray.wall.fillOp}); }
            .acrylic-stroke { stroke: rgba(255,255,255,${tray.wall.strokeOp}); stroke-width: ${tray.wall.strokeW}px; }
            .rim-stroke { stroke: rgba(255,255,255,0.82); stroke-width: 2.4px; fill: none; }
          `}</style>
        </defs>

        {/* Everything shares one transform so the base & shadow never separate */}
        <g transform={transform}>
          {/* Floor shadow, anchored to base bottom centroid */}
          <ellipse
            cx={shadowCx}
            cy={shadowCy + 12}
            rx="120"
            ry="20"
            fill="black"
            opacity="0.25"
            filter="url(#softShadow)"
          />

          {/* BASE */}
          <g id="base">
            {/* top face */}
            <path d={`M${bTopFL} L${bTopFR} L${bTopBR} L${bTopBL} Z`} fill="url(#baseShade)" />
            {/* front face */}
            <path d={`M${bTopFL} L${bTopFR} L${bBotFR} L${bBotFL} Z`} fill="#101010" />
            {/* right face */}
            <path d={`M${bTopFR} L${bTopBR} L${bBotBR} L${bBotFR} Z`} fill="#0c0c0c" />
            {/* left/back face for thickness */}
            <path d={`M${bTopBL} L${bTopFL} L${bBotFL} L${bBotBL} Z`} fill="#0c0c0c" />
          </g>

          {/* TRAY (acrylic) */}
          <g id="tray">
            {/* Front wall (now right side) */}
            <path className="acrylic-fill acrylic-stroke"
              d={`M${topFR} L${topBR} L${botBR} L${botFR} Z`} />
            {/* Left wall (now the deep side) */}
            <path className="acrylic-fill acrylic-stroke"
              d={`M${topFL} L${topFR} L${botFR} L${botFL} Z`} />
            {/* Back edge hint + top rim (mirrored, photo-like) */}
            <path d={`M${topBR} L${topBL}`} className="rim-stroke" opacity="0.38"/>
            <path d={`M${topFL} L${topFR} L${topBR} L${topBL} Z`} className="rim-stroke"/>

            {/* Interior refraction lines (mirrored) - subtle for shallow tray */}
            <path d={`M${tray.x + 25} ${tray.yTop} L${tray.x + 25} ${yBottom - 4}`} className="acrylic-stroke" opacity="0.18" />
            <path d={`M${tray.x + tray.width - 25} ${tray.yTop} L${tray.x + tray.width - 25} ${yBottom - 3}`} className="acrylic-stroke" opacity="0.18" />
          </g>

          {/* CARDS */}
          {decksDiscarded > 0 && (
            <g id="cards">
              {/* Top plane */}
              <polygon fill="url(#cardBackPattern)" points={`${ctFL} ${ctFR} ${ctBR} ${ctBL}`} />
              {/* Front face (now right side) */}
              <path fill="url(#edgeStripes)" d={`M${ctFR} L${ctBR} L${cbBR} L${cbFR} Z`} />
              {/* Left face (now the deep side) */}
              <path fill="url(#edgeStripes)" d={`M${ctFL} L${ctFR} L${cbFR} L${cbFL} Z`} />
              {/* Subtle bevel highlight */}
              <polyline points={`${ctFR} L${ctFL} L${ctBL}`} className="rim-stroke" opacity="0.32"/>
            </g>
          )}

          {/* Upper acrylic band above cards for depth (mirrored) - subtle for shallow tray */}
          <path
            d={`M${topFR} L${topBR} L${topBR[0]} ${Math.min(ctFR[1]-4, tray.yTop+35)} L${topFR[0]} ${Math.min(ctFR[1]-4, tray.yTop+35)} Z`}
            className="acrylic-fill" opacity="0.06"
          />
          <path
            d={`M${topFL} L${topFR} L${topFR[0]} ${Math.min(ctFL[1]-depthRise-1, tray.yTop+40)} L${topFL[0]} ${Math.min(ctFL[1]-depthRise-5, tray.yTop+25)} Z`}
            className="acrylic-fill" opacity="0.08"
          />
        </g>

        {showLabel && (
          <text x={W / 2} y={H - 8} textAnchor="middle" className="text-[10px] fill-gray-400 font-mono">
            {decksDiscarded.toFixed(2)} / {totalDecks} decks
          </text>
        )}
      </svg>
    </div>
  )
}
