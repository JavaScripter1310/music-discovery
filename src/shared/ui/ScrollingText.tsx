import { useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'

interface ScrollingTextProps {
  text: string
}

export function ScrollingText({ text }: ScrollingTextProps) {
  const containerRef = useRef<HTMLSpanElement | null>(null)
  const textRef = useRef<HTMLSpanElement | null>(null)
  const [distance, setDistance] = useState(0)

  useEffect(() => {
    const containerElement = containerRef.current
    const textElement = textRef.current

    if (!containerElement || !textElement) {
      return
    }

    const updateDistance = () => {
      const overflow = Math.max(
        0,
        textElement.scrollWidth - containerElement.clientWidth,
      )
      setDistance(overflow)
    }

    updateDistance()

    const observer = new ResizeObserver(updateDistance)
    observer.observe(containerElement)
    observer.observe(textElement)

    return () => {
      observer.disconnect()
    }
  }, [text])

  return (
    <span
      ref={containerRef}
      data-overflow={distance > 0}
      title={text}
      className="scrolling-text block min-w-0 overflow-hidden"
    >
      <span
        key={text}
        ref={textRef}
        className="scrolling-text__content inline-block whitespace-nowrap"
        style={
          {
            '--scroll-distance': `${-distance}px`,
            '--scroll-duration': `${Math.max(8, (distance / 25) * 2 + 3)}s`,
          } as CSSProperties
        }
      >
        {text}
      </span>
    </span>
  )
}
