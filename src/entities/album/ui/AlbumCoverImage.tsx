import { useState, useEffect } from 'react'

type AlbumCoverImageProps = {
  src: string
  title: string
}

export function AlbumCoverImage({ src, title }: AlbumCoverImageProps) {
  const [hasError, setHasError] = useState(false)
  const [isLoaded, setIsLoaded] = useState(false)
  useEffect(() => {
    if (isLoaded || hasError) {
      return
    }

    const timer = window.setTimeout(() => {
      setHasError(true)
    }, 10000)

    return () => {
      window.clearTimeout(timer)
    }
  }, [isLoaded, hasError])

  if (hasError) {
    return (
      <div className="flex aspect-square items-center justify-center rounded-xl bg-surface p-4 text-center text-sm text-secondary">
        Обложка пока недоступна
      </div>
    )
  }
  return (
    <img
      src={src}
      alt={`Обложка альбома ${title}`}
      width={500}
      height={500}
      className="aspect-square w-full rounded-xl object-cover"
      onLoad={() => setIsLoaded(true)}
      onError={() => setHasError(true)}
    />
  )
}
