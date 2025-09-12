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
  showLabel = false
}) => {
  // Calculate the height of the card stack as a percentage
  const stackHeightPercent = Math.max(0, Math.min(100, (decksDiscarded / totalDecks) * 100))
  
  // SVG dimensions
  const width = 300
  const height = 200
  const trayDepth = 160
  const trayWidth = 240
  const baseHeight = 20
  
  // Card stack dimensions
  const maxStackHeight = trayDepth - 40 // Leave some space at top and bottom
  const currentStackHeight = (stackHeightPercent / 100) * maxStackHeight
  
  return (
    <div className={`flex justify-center ${className}`}>
      <svg 
        width={width} 
        height={height} 
        viewBox={`0 0 ${width} ${height}`}
        className="drop-shadow-lg w-full max-w-sm md:max-w-md"
        style={{ height: 'auto' }}
      >
        {/* Gradient definitions */}
        <defs>
          {/* Clear acrylic gradient */}
          <linearGradient id="acrylicGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.3)" />
            <stop offset="50%" stopColor="rgba(255,255,255,0.1)" />
            <stop offset="100%" stopColor="rgba(200,200,200,0.2)" />
          </linearGradient>
          
          {/* Base gradient */}
          <linearGradient id="baseGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#4a4a4a" />
            <stop offset="100%" stopColor="#2a2a2a" />
          </linearGradient>
          
          {/* Card back pattern */}
          <pattern id="cardBackPattern" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
            <rect width="20" height="20" fill="#8B0000" />
            <path d="M10,2 L18,10 L10,18 L2,10 Z" fill="#DC143C" />
            <path d="M10,6 L14,10 L10,14 L6,10 Z" fill="#FF6B6B" />
          </pattern>
          
          {/* Card edge stripes pattern */}
          <pattern id="cardEdgePattern" x="0" y="0" width="4" height="2" patternUnits="userSpaceOnUse">
            <rect width="4" height="1" fill="#f0f0f0" />
            <rect y="1" width="4" height="1" fill="#e0e0e0" />
          </pattern>
        </defs>
        
        {/* Tray base */}
        <rect 
          x={(width - trayWidth) / 2} 
          y={height - baseHeight} 
          width={trayWidth} 
          height={baseHeight}
          fill="url(#baseGradient)"
          rx="4"
        />
        
        {/* Left wall */}
        <rect 
          x={(width - trayWidth) / 2} 
          y={height - baseHeight - trayDepth} 
          width={8} 
          height={trayDepth}
          fill="url(#acrylicGradient)"
          stroke="rgba(255,255,255,0.4)"
          strokeWidth="1"
        />
        
        {/* Right wall */}
        <rect 
          x={(width - trayWidth) / 2 + trayWidth - 8} 
          y={height - baseHeight - trayDepth} 
          width={8} 
          height={trayDepth}
          fill="url(#acrylicGradient)"
          stroke="rgba(255,255,255,0.4)"
          strokeWidth="1"
        />
        
        {/* Back wall */}
        <rect 
          x={(width - trayWidth) / 2 + 8} 
          y={height - baseHeight - trayDepth} 
          width={trayWidth - 16} 
          height={8}
          fill="url(#acrylicGradient)"
          stroke="rgba(255,255,255,0.4)"
          strokeWidth="1"
        />
        
        {/* Optional scale marks on left wall */}
        {[1, 2, 3, 4, 5].map(deck => {
          const markY = height - baseHeight - 20 - ((deck / totalDecks) * maxStackHeight)
          return (
            <g key={deck}>
              <line
                x1={(width - trayWidth) / 2 + 8}
                y1={markY}
                x2={(width - trayWidth) / 2 + 12}
                y2={markY}
                stroke="rgba(255,255,255,0.3)"
                strokeWidth="1"
              />
              <text
                x={(width - trayWidth) / 2 + 15}
                y={markY + 3}
                className="text-xs fill-gray-400 font-mono"
                fontSize="10"
              >
                {deck}
              </text>
            </g>
          )
        })}

        {/* Card stack (only render if there are discarded decks) */}
        {decksDiscarded > 0 && (
          <g>
            {/* Card shadow for depth */}
            <rect 
              x={(width - trayWidth) / 2 + 22} 
              y={height - baseHeight - 18 - currentStackHeight} 
              width={trayWidth - 40} 
              height={currentStackHeight}
              fill="rgba(0,0,0,0.2)"
            />
            
            {/* Card edges with horizontal stripes */}
            <rect 
              x={(width - trayWidth) / 2 + 20} 
              y={height - baseHeight - 20 - currentStackHeight} 
              width={trayWidth - 40} 
              height={currentStackHeight}
              fill="url(#cardEdgePattern)"
              stroke="#d0d0d0"
              strokeWidth="0.5"
            />
            
            {/* Card back top with diamond pattern */}
            <rect 
              x={(width - trayWidth) / 2 + 20} 
              y={height - baseHeight - 20 - currentStackHeight} 
              width={trayWidth - 40} 
              height={12}
              fill="url(#cardBackPattern)"
              stroke="#8B0000"
              strokeWidth="1"
              rx="2"
            />
            
            {/* Highlight on card top for 3D effect */}
            <rect 
              x={(width - trayWidth) / 2 + 20} 
              y={height - baseHeight - 20 - currentStackHeight} 
              width={trayWidth - 40} 
              height={3}
              fill="rgba(255,255,255,0.2)"
              rx="2"
            />
          </g>
        )}
        
        {/* Tray label (optional) */}
        {showLabel && (
          <text 
            x={width / 2} 
            y={height - 5} 
            textAnchor="middle" 
            className="text-xs fill-gray-500 font-mono"
          >
            {decksDiscarded.toFixed(2)} / {totalDecks} decks
          </text>
        )}
      </svg>
    </div>
  )
}
