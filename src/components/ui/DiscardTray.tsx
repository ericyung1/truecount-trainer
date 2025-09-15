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
  const H = 460

  // ---------- GEOMETRY ----------
  const tray = {
    x: W / 2 - 200 / 2,
    yTop: 120,               // moved up to accommodate taller walls
    width: 200,
    depth: 45,
    height: 260,             // taller walls to hold more decks
    wall: { fillOp: 0.08, strokeOp: 0.55, strokeW: 1.8 },
  }
  const yBottom = tray.yTop + tray.height
  const depthRise = 25

  const topFL: [number, number] = [tray.x - tray.depth, tray.yTop - depthRise]
  const topFR: [number, number] = [tray.x, tray.yTop]
  const topBR: [number, number] = [tray.x + tray.width, tray.yTop]
  const topBL: [number, number] = [tray.x + tray.width - tray.depth, tray.yTop - depthRise]

  const botFL: [number, number] = [tray.x - tray.depth, yBottom - depthRise]
  const botFR: [number, number] = [tray.x, yBottom]
  const botBR: [number, number] = [tray.x + tray.width, yBottom]
  const botBL: [number, number] = [tray.x + tray.width - tray.depth, yBottom - depthRise]

  // ---------- CARD STACK ----------
  const pct = Math.max(0, Math.min(1, decksDiscarded / Math.max(1, totalDecks)))
  const headroom = 50           // more headroom for taller walls
  const stackMax = tray.height - headroom
  const stackH   = pct * stackMax
  const inset    = 8

  const cardTopFrontY = yBottom - stackH

  const ctFL: [number, number] = [tray.x - tray.depth + inset, cardTopFrontY - depthRise]
  const ctFR: [number, number] = [tray.x + inset, cardTopFrontY]
  const ctBR: [number, number] = [tray.x + tray.width - inset, cardTopFrontY]
  const ctBL: [number, number] = [tray.x + tray.width - tray.depth - inset, cardTopFrontY - depthRise]

  const cbFL: [number, number] = [ctFL[0], ctFL[1] + stackH]
  const cbFR: [number, number] = [ctFR[0], ctFR[1] + stackH]
  const cbBR: [number, number] = [ctBR[0], ctBR[1] + stackH]
  // cbBL not used in current rendering but kept for completeness

  // ---------- BASE ----------
  const baseThick = 20
  const baseMarginFront = 8
  const baseMarginRight = 6

  const bTopFL: [number, number] = [botFL[0] - baseMarginRight, botFL[1]]
  const bTopFR: [number, number] = [botFR[0] - baseMarginFront, botFR[1]]
  const bTopBR: [number, number] = [botBR[0] + baseMarginFront, botBR[1]]
  const bTopBL: [number, number] = [botBL[0] + baseMarginRight, botBL[1]]

  const bBotFL: [number, number] = [bTopFL[0], bTopFL[1] + baseThick]
  const bBotFR: [number, number] = [bTopFR[0], bTopFR[1] + baseThick]
  const bBotBR: [number, number] = [bTopBR[0], bTopBR[1] + baseThick]
  const bBotBL: [number, number] = [bTopBL[0], bTopBL[1] + baseThick]

  // The geometric base bottom (pre-transform)
  const baseBottomY = Math.max(bBotFL[1], bBotFR[1], bBotBR[1], bBotBL[1])

  // ---------- PERSPECTIVE / POSITION ----------
  const skewY = -8
  const scaleY = 0.92

  // Move BOTH the tray and the shadow closer to the "Running Count" (downwards).
  // Increase/decrease this to taste (try 40–70).
  const Y_OFFSET = 48

  // compensate x-shift introduced by skew around a reference y
  const ky = Math.tan((Math.PI / 180) * skewY)
  const yRef = H / 2
  const xComp = -ky * yRef

  // This transform applies to the tray/base/cards group.
  // IMPORTANT: translate happens BEFORE scale, so final y' = scaleY * (y + Y_OFFSET)
  const innerTransform = `translate(${xComp}, ${Y_OFFSET}) skewY(${skewY}) scale(1, ${scaleY})`

  // Shadow should sit right under the transformed base:
  // baseBottomY' = scaleY * (baseBottomY + Y_OFFSET)
  // Note: shadow filter has feOffset dy="4", so we need to compensate
  const SHADOW_FILTER_OFFSET = 4  // from feOffset dy="4" in the filter
  const SHADOW_GAP = -8   // even more negative gap to push tray lower into shadow
  const shadowCY = scaleY * (baseBottomY + Y_OFFSET) + SHADOW_GAP - SHADOW_FILTER_OFFSET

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
          <filter id="softShadow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur in="SourceAlpha" stdDeviation="10" result="b" />
            <feOffset dy="4" result="o" />
            <feComponentTransfer><feFuncA type="linear" slope="0.22" /></feComponentTransfer>
            <feMerge><feMergeNode in="o" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>

          <linearGradient id="baseShade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1b1b1b" />
            <stop offset="100%" stopColor="#0a0a0a" />
          </linearGradient>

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

        {/* HORIZONTAL shadow, aligned to the transformed base */}
        <ellipse
          cx={W / 2}
          cy={shadowCY}
          rx={155}
          ry={24}
          fill="black"
          opacity="0.25"
          filter="url(#softShadow)"
        />

        {/* Tray, base, cards (skewed/scaled together) */}
        <g transform={innerTransform}>
          {/* BASE */}
          <g id="base">
            <path d={`M${bTopFL} L${bTopFR} L${bTopBR} L${bTopBL} Z`} fill="url(#baseShade)" />
            <path d={`M${bTopFL} L${bTopFR} L${bBotFR} L${bBotFL} Z`} fill="#101010" />
            <path d={`M${bTopFR} L${bTopBR} L${bBotBR} L${bBotFR} Z`} fill="#0c0c0c" />
            <path d={`M${bTopBL} L${bTopFL} L${bBotFL} L${bBotBL} Z`} fill="#0c0c0c" />
          </g>

          {/* BACK GLASS (behind cards) */}
          <g id="back-glass">
            <path d={`M${topBR} L${topBL}`} className="rim-stroke" opacity="0.38" />
            <path d={`M${tray.x + 25} ${tray.yTop} L${tray.x + 25} ${yBottom - 4}`} className="acrylic-stroke" opacity="0.14" />
            <path d={`M${tray.x + tray.width - 25} ${tray.yTop} L${tray.x + tray.width - 25} ${yBottom - 3}`} className="acrylic-stroke" opacity="0.14" />
          </g>

          {/* CARDS */}
          {decksDiscarded > 0 && (
            <g id="cards">
              <polygon fill="url(#cardBackPattern)" points={`${ctFL} ${ctFR} ${ctBR} ${ctBL}`} />
              <path fill="url(#edgeStripes)" d={`M${ctFR} L${ctBR} L${cbBR} L${cbFR} Z`} />
              <path fill="url(#edgeStripes)" d={`M${ctFL} L${ctFR} L${cbFR} L${cbFL} Z`} />
              <polyline points={`${ctFR} ${ctFL} ${ctBL}`} className="rim-stroke" opacity="0.32" />
            </g>
          )}

          {/* FRONT / SIDE GLASS (over the cards) */}
          <g id="front-glass">
            <path className="acrylic-fill acrylic-stroke" d={`M${topFR} L${topBR} L${botBR} L${botFR} Z`} />
            <path className="acrylic-fill acrylic-stroke" d={`M${topFL} L${topFR} L${botFR} L${botFL} Z`} />
            <path d={`M${topFL} L${topFR} L${topBR} L${topBL} Z`} className="rim-stroke" />
          </g>

          {/* upper acrylic bands */}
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