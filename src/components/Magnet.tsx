import { useRef, useCallback } from 'react'
import type { ReactNode } from 'react'

type MagnetProps = {
  children: ReactNode
  padding?: number
  strength?: number
  activeTransition?: string
  inactiveTransition?: string
  className?: string
  style?: React.CSSProperties
}

export default function Magnet({
  children,
  padding = 150,
  strength = 3,
  activeTransition = 'transform 0.3s ease-out',
  inactiveTransition = 'transform 0.6s ease-in-out',
  className,
  style,
}: MagnetProps) {
  const ref = useRef<HTMLDivElement>(null)
  const innerRef = useRef<HTMLDivElement>(null)
  const frame = useRef(0)

  const apply = useCallback(
    (x: number, y: number, active: boolean) => {
      const inner = innerRef.current
      if (!inner) return
      inner.style.transition = active ? activeTransition : inactiveTransition
      inner.style.transform = `translate3d(${x}px, ${y}px, 0)`
    },
    [activeTransition, inactiveTransition],
  )

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      const el = ref.current
      if (!el) return
      const clientX = e.clientX
      const clientY = e.clientY
      if (frame.current) return
      frame.current = requestAnimationFrame(() => {
        frame.current = 0
        const rect = el.getBoundingClientRect()
        const distX = clientX - (rect.left + rect.width / 2)
        const distY = clientY - (rect.top + rect.height / 2)
        const within =
          Math.abs(distX) < rect.width / 2 + padding &&
          Math.abs(distY) < rect.height / 2 + padding
        if (within) {
          apply(distX / strength, distY / strength, true)
        } else {
          apply(0, 0, false)
        }
      })
    },
    [padding, strength, apply],
  )

  const handleMouseLeave = useCallback(() => {
    if (frame.current) {
      cancelAnimationFrame(frame.current)
      frame.current = 0
    }
    apply(0, 0, false)
  }, [apply])

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={className}
      style={style}
    >
      <div
        ref={innerRef}
        style={{
          transition: inactiveTransition,
          willChange: 'transform',
        }}
      >
        {children}
      </div>
    </div>
  )
}
