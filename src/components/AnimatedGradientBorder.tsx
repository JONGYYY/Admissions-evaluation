import type { ReactNode, CSSProperties } from 'react'

interface Props {
  children: ReactNode
  className?: string
  innerClassName?: string
  borderRadius?: number
  animationSpeed?: number
  style?: CSSProperties
  innerStyle?: CSSProperties
}

export default function AnimatedGradientBorder({
  children,
  className = '',
  innerClassName = '',
  borderRadius = 16,
  animationSpeed = 5,
  style,
  innerStyle,
}: Props) {
  return (
    <div
      className={`agb-outer ${className}`}
      style={{
        borderRadius: `${borderRadius}px`,
        animationDuration: `${animationSpeed}s`,
        ...style,
      }}
    >
      <div
        className={`agb-inner ${innerClassName}`}
        style={{
          borderRadius: `${borderRadius - 2}px`,
          ...innerStyle,
        }}
      >
        {children}
      </div>
    </div>
  )
}
