import { useState } from 'react'
import type { CSSProperties, PointerEvent } from 'react'
import clsx from 'clsx'

import { formatDuration } from '@/shared/lib/formatDuration'

type SeekBarProps = {
  currentTime: number
  duration: number
  disabled?: boolean
  onSeek: (seconds: number) => void
  className?: string
}

type SeekHover = { percent: number; seconds: number }

export function SeekBar({
  currentTime,
  duration,
  disabled = false,
  onSeek,
  className,
}: SeekBarProps) {
  const [hover, setHover] = useState<SeekHover | null>(null)

  const progress =
    duration > 0
      ? Math.max(0, Math.min(100, (currentTime / duration) * 100))
      : 0

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'touch' || duration <= 0) return

    const rect = event.currentTarget.getBoundingClientRect()
    const percent = Math.max(
      0,
      Math.min(1, (event.clientX - rect.left) / rect.width),
    )

    setHover({ percent, seconds: percent * duration })
  }

  return (
    <div
      className={clsx('relative min-w-0', className)}
      onPointerLeave={() => setHover(null)}
      onPointerMove={handlePointerMove}
    >
      <input
        type="range"
        min={0}
        max={duration || 1}
        step={0.1}
        value={Math.min(currentTime, duration)}
        disabled={disabled || duration <= 0}
        onChange={(event) => onSeek(Number(event.target.value))}
        aria-label="Позиция воспроизведения"
        className="player-range block w-full"
        style={{ '--range-progress': `${progress}%` } as CSSProperties}
      />

      {hover && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-full mb-1 -translate-x-1/2 rounded-md bg-hover px-2 py-1 text-xs tabular-nums text-primary shadow-lg"
          style={{
            left: `clamp(24px, ${hover.percent * 100}%, calc(100% - 24px))`,
          }}
        >
          {formatDuration(hover.seconds * 1000)}
        </span>
      )}
    </div>
  )
}
