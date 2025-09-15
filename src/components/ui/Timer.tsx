import React from 'react'

interface TimerProps {
  timeRemaining: number
  isActive: boolean
  className?: string
}

export const Timer: React.FC<TimerProps> = ({ 
  timeRemaining, 
  isActive, 
  className = '' 
}) => {
  const minutes = Math.floor(timeRemaining / 60)
  const seconds = timeRemaining % 60
  const displayTime = `${minutes}:${seconds.toString().padStart(2, '0')}`
  
  const isLowTime = timeRemaining <= 10
  const isVeryLowTime = timeRemaining <= 5

  return (
    <div className={`text-center ${className}`}>
      <div className={`text-3xl md:text-4xl font-bold font-mono transition-colors ${
        isVeryLowTime && isActive 
          ? 'text-red-400 animate-pulse' 
          : isLowTime && isActive 
          ? 'text-orange-400' 
          : 'text-blue-400'
      }`}>
        {displayTime}
      </div>
      {isActive && (
        <div className="text-sm text-gray-400 mt-1">
          Time Remaining
        </div>
      )}
    </div>
  )
}
