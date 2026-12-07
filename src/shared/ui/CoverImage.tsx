import { useState } from 'react'
import { Music2 } from 'lucide-react'

type CoverImageProps = {
  src?: string | null
  alt: string
  className?: string
}

export function CoverImage({ src, alt, className = '' }: CoverImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null)

  return (
    <div
      className={`aspect-square overflow-hidden rounded-xl bg-surface ${className}`}
    >
      {src && src !== failedSrc ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className="size-full object-cover"
          onError={() => setFailedSrc(src)}
        />
      ) : (
        <div className="flex size-full items-center justify-center text-secondary">
          <Music2 size={32} aria-hidden="true" />
          <span className="sr-only">Изображение недоступно</span>
        </div>
      )}
    </div>
  )
}
