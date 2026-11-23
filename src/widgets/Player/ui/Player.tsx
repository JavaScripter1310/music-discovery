import { usePlayerStore, getAudiusStreamUrl } from '@/entities/recording'
import { useEffect, useRef, useState } from 'react'
import {
  Play,
  Pause,
  SkipForward,
  SkipBack,
  ListMusic,
  ChevronUp,
} from 'lucide-react'
import { formatDuration } from '@/shared/lib/formatDuration'
import { ScrollingText } from '@/shared/ui/ScrollingText'
import { PlayerQueue } from './PlayerQueue'
import { Button } from '@/shared/ui/Button'

export const Player = () => {
  const currentTrack = usePlayerStore((state) => state.currentTrack)
  const [failedTrackId, setFailedTrackId] = useState<string | null>(null)
  const [loadingTrackId, setLoadingTrackId] = useState<string | null>(null)
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const isPlaying = usePlayerStore((state) => state.isPlaying)
  const setIsPlaying = usePlayerStore((state) => state.setIsPlaying)
  const [position, setPosition] = useState({
    trackId: '',
    seconds: 0,
  })

  const [mediaDuration, setMediaDuration] = useState({
    trackId: '',
    seconds: 0,
  })

  const [volume, setVolume] = useState(1)
  const resumeTrackIdRef = useRef<string | null>(null)
  const previousTrack = usePlayerStore((state) => state.previousTrack)
  const queuePanelRef = useRef<HTMLDivElement | null>(null)
  const setTrack = usePlayerStore((state) => state.setTrack)
  const playbackRequestId = usePlayerStore((state) => state.playbackRequestId)
  const handledPlayRequestRef = useRef(0)
  const playbackCommand = usePlayerStore((state) => state.playbackCommand)
  const mobilePlayerRef = useRef<HTMLDialogElement | null>(null)

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume
    }
  }, [volume, currentTrack?.id])

  const [failedCoverUrl, setFailedCoverUrl] = useState<string | null>(null)

  const queue = usePlayerStore((state) => state.queue)
  const nextTrack = usePlayerStore((state) => state.nextTrack)

  useEffect(() => {
    const audio = audioRef.current
    const trackId = currentTrack?.id

    if (!audio || !trackId) return

    const hasNewRequest = playbackRequestId !== handledPlayRequestRef.current
    const shouldResume = resumeTrackIdRef.current === trackId

    if (!hasNewRequest && !shouldResume) return

    handledPlayRequestRef.current = playbackRequestId
    resumeTrackIdRef.current = null

    if (hasNewRequest && playbackCommand === 'pause') {
      audio.pause()
      return
    }

    void audio.play().catch((error: unknown) => {
      if (audioRef.current !== audio) return
      if (error instanceof DOMException && error.name === 'AbortError') return

      setFailedTrackId(trackId)
    })
  }, [currentTrack?.id, playbackRequestId, playbackCommand])

  if (!currentTrack) {
    return null
  }

  const currentIndex = queue.findIndex((track) => track.id === currentTrack.id)
  const canGoNext = currentIndex >= 0 && currentIndex < queue.length - 1
  const canGoPrevious = currentIndex > 0

  const coverUrl =
    currentTrack.artwork?.['480x480']?.trim() ||
    currentTrack.artwork?.['1000x1000']?.trim() ||
    currentTrack.artwork?.['150x150']?.trim()

  const currentTime =
    position.trackId === currentTrack.id ? position.seconds : 0

  const duration =
    mediaDuration.trackId === currentTrack.id ? mediaDuration.seconds : 0

  const syncPlaybackState = (audio: HTMLAudioElement) => {
    if (audioRef.current !== audio) return

    setIsPlaying(!audio.paused && !audio.ended)
  }

  const handleTogglePlayback = async () => {
    const audio = audioRef.current

    if (!audio) {
      return
    }
    try {
      if (audio.paused) {
        await audio.play()
      } else {
        audio.pause()
      }
    } catch {
      setFailedTrackId(currentTrack.id)
    }
  }

  const handleRetryPlayback = async () => {
    const audio = audioRef.current

    if (!audio) {
      return
    }
    setFailedTrackId(null)
    setLoadingTrackId(currentTrack.id)

    try {
      audio.load()
      await audio.play()
    } catch (error: unknown) {
      if (audioRef.current !== audio) return
      if (error instanceof DOMException && error.name === 'AbortError') return

      setLoadingTrackId(null)
      setFailedTrackId(currentTrack.id)
    }
  }

  const handleSeek = (seconds: number) => {
    const audio = audioRef.current
    if (!audio || !Number.isFinite(audio.duration) || audio.duration <= 0) {
      return
    }
    const clampedSeconds = Math.max(0, Math.min(seconds, audio.duration))
    audio.currentTime = clampedSeconds

    setPosition({
      trackId: currentTrack.id,
      seconds: audio.currentTime,
    })
  }

  const handleNextTrack = () => {
    if (!canGoNext) {
      return
    }

    const nextTrackItem = queue[currentIndex + 1]

    if (!nextTrackItem) {
      return
    }

    const audio = audioRef.current
    if (audio && !audio.paused) {
      resumeTrackIdRef.current = nextTrackItem.id
    } else {
      resumeTrackIdRef.current = null
    }
    nextTrack()
  }

  const handlePreviousTrack = () => {
    if (!canGoPrevious) {
      return
    }

    const previousTrackItem = queue[currentIndex - 1]

    if (!previousTrackItem) {
      return
    }

    const audio = audioRef.current
    if (audio && !audio.paused) {
      resumeTrackIdRef.current = previousTrackItem.id
    } else {
      resumeTrackIdRef.current = null
    }
    previousTrack()
  }

  const handleQueueSelect = (trackId: string) => {
    const track = queue.find((item) => item.id === trackId)

    if (!track) {
      return
    }

    queuePanelRef.current?.hidePopover()

    if (track.id === currentTrack?.id) {
      const audio = audioRef.current
      if (audio && audio.paused) {
        void handleTogglePlayback()
      }
      return
    }
    resumeTrackIdRef.current = track.id
    setTrack(track)
  }

  return (
    <div className="border-t border-border bg-surface p-3 lg:p-4">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)_180px]">
        <div className="flex min-w-0 items-center gap-3">
          {coverUrl && failedCoverUrl !== coverUrl ? (
            <img
              src={coverUrl}
              alt={`Обложка трека ${currentTrack.title}`}
              width={64}
              height={64}
              className="size-12 lg:size-16 shrink-0 rounded-xl object-cover"
              onError={() => setFailedCoverUrl(coverUrl)}
            />
          ) : (
            <div
              aria-hidden="true"
              className="flex size-12 lg:size-16 shrink-0 items-center justify-center rounded-xl bg-card"
            >
              ♪
            </div>
          )}
          <div className="min-w-0">
            <div className="font-medium">
              <ScrollingText text={currentTrack.title} />
            </div>

            <div className="truncate text-sm text-secondary">
              {currentTrack.user.name}
            </div>
          </div>
        </div>

        <div className="contents lg:block lg:text-center">
          <div className="flex items-center justify-self-end gap-1 lg:justify-center">
            <button
              type="button"
              onClick={handlePreviousTrack}
              disabled={!canGoPrevious}
              aria-label="Предыдущий трек"
              className="hidden md:inline-flex size-11 shrink-0 items-center justify-center rounded-full text-primary hover:bg-hover disabled:cursor-not-allowed disabled:opacity-40"
            >
              <SkipBack size={20} aria-hidden="true" />
            </button>

            <button
              type="button"
              className="inline-flex size-11 shrink-0 items-center justify-center  rounded-full bg-accent text-app transition-colors duration-200 hover:bg-accent-soft motion-reduce:transition-none "
              onClick={() => void handleTogglePlayback()}
              aria-label={
                isPlaying ? 'Приостановить трек' : 'Воспроизвести трек'
              }
            >
              {isPlaying ? (
                <Pause size={20} aria-hidden="true" />
              ) : (
                <Play size={20} aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => mobilePlayerRef.current?.showModal()}
              aria-label="Открыть полный плеер"
              aria-haspopup="dialog"
              className="inline-flex size-11 shrink-0 items-center justify-center rounded-full text-secondary hover:bg-hover md:hidden"
            >
              <ChevronUp size={22} aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={handleNextTrack}
              disabled={!canGoNext}
              aria-label="Следующий трек"
              className="hidden md:inline-flex size-11 shrink-0 items-center justify-center rounded-full text-primary hover:bg-hover disabled:cursor-not-allowed disabled:opacity-40"
            >
              <SkipForward size={20} aria-hidden="true" />
            </button>

            <button
              type="button"
              popoverTarget="player-queue"
              aria-label="Открыть очередь"
              className="hidden size-11 shrink-0 items-center justify-center rounded-full text-primary hover:bg-hover md:inline-flex"
            >
              <ListMusic size={20} aria-hidden="true" />
            </button>
          </div>

          <div className="col-span-2 hidden min-w-0 items-center gap-2 md:flex lg:mt-2">
            <p className="shrink-0 text-xs tabular-nums text-secondary">
              {formatDuration(currentTime * 1000)} /{' '}
              {formatDuration((duration || currentTrack.duration) * 1000)}
            </p>

            <input
              type="range"
              min={0}
              max={duration || 1}
              step={0.1}
              value={Math.min(currentTime, duration)}
              disabled={duration <= 0 || failedTrackId === currentTrack.id}
              onChange={(event) => handleSeek(Number(event.target.value))}
              aria-label="Позиция воспроизведения"
              className="min-h-11 min-w-0 flex-1 accent-accent"
            />
          </div>
        </div>
        <label className="hidden min-w-0 text-sm text-secondary lg:block">
          Громкость: {Math.round(volume * 100)}%
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={volume}
            onChange={(event) => setVolume(Number(event.target.value))}
            className="min-h-11 w-full accent-accent"
          />
        </label>
      </div>

      <div
        id="player-queue"
        ref={queuePanelRef}
        popover="auto"
        className="m-auto max-h-[60dvh] w-[calc(100vw-2rem)] max-w-sm overflow-y-auto rounded-2xl border border-border bg-surface p-4 text-primary shadow-xl"
      >
        <button
          type="button"
          popoverTarget="player-queue"
          popoverTargetAction="hide"
          className="mb-3 min-h-11 rounded-lg px-3 hover:bg-hover"
        >
          Закрыть очередь
        </button>

        <PlayerQueue onSelect={handleQueueSelect} />
      </div>

      <dialog
        ref={mobilePlayerRef}
        aria-labelledby="mobile-player-heading"
        className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-app p-6 text-primary backdrop:bg-black/60"
      >
        <form method="dialog" className="flex justify-end">
          <Button type="submit">Закрыть</Button>
        </form>

        <div className="mx-auto mt-6 aspect-square w-full max-w-sm overflow-hidden rounded-2xl bg-surface">
          {coverUrl && failedCoverUrl !== coverUrl ? (
            <img
              src={coverUrl}
              alt={`Обложка трека ${currentTrack.title}`}
              className="size-full object-cover"
              onError={() => setFailedCoverUrl(coverUrl)}
            />
          ) : (
            <div className="flex size-full items-center justify-center text-secondary">
              Обложка недоступна
            </div>
          )}
        </div>

        <h2
          id="mobile-player-heading"
          className="mt-6 break-words text-2xl font-bold"
        >
          {currentTrack.title}
        </h2>
        <p className="mt-2 break-words text-secondary">
          {currentTrack.user.name}
        </p>

        <div className="mt-6">
          <input
            type="range"
            min={0}
            max={duration || 1}
            step={0.1}
            value={Math.min(currentTime, duration)}
            disabled={duration <= 0 || failedTrackId === currentTrack.id}
            onChange={(event) => handleSeek(Number(event.target.value))}
            aria-label="Позиция воспроизведения"
            className="min-h-11 w-full accent-accent"
          />

          <div className="flex justify-between text-xs tabular-nums text-secondary">
            <span>{formatDuration(currentTime * 1000)}</span>
            <span>
              {formatDuration((duration || currentTrack.duration) * 1000)}
            </span>
          </div>
        </div>

        <div className="mt-8 flex items-center justify-center gap-6">
          <button
            type="button"
            onClick={handlePreviousTrack}
            disabled={!canGoPrevious}
            aria-label="Предыдущий трек"
            className="inline-flex size-11 shrink-0 items-center justify-center rounded-full text-primary hover:bg-hover disabled:cursor-not-allowed disabled:opacity-40"
          >
            <SkipBack size={20} aria-hidden="true" />
          </button>

          <button
            type="button"
            className="inline-flex size-16 shrink-0 items-center justify-center  rounded-full bg-accent text-app transition-colors duration-200 hover:bg-accent-soft motion-reduce:transition-none "
            onClick={() => void handleTogglePlayback()}
            aria-label={isPlaying ? 'Приостановить трек' : 'Воспроизвести трек'}
          >
            {isPlaying ? (
              <Pause size={28} aria-hidden="true" />
            ) : (
              <Play size={28} aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={handleNextTrack}
            disabled={!canGoNext}
            aria-label="Следующий трек"
            className="inline-flex size-11 shrink-0 items-center justify-center rounded-full text-primary hover:bg-hover disabled:cursor-not-allowed disabled:opacity-40"
          >
            <SkipForward size={20} aria-hidden="true" />
          </button>
        </div>

        {loadingTrackId === currentTrack.id &&
          failedTrackId !== currentTrack.id && (
            <p role="status" className="mt-2 text-sm text-secondary">
              Загружаем трек…
            </p>
          )}

        {failedTrackId === currentTrack.id && (
          <div role="alert" className="mt-2 space-y-2">
            <p className="text-sm text-error">
              Не удалось воспроизвести трек. Проверь соединение и попробуй
              снова.
            </p>
            <Button type="button" onClick={() => void handleRetryPlayback()}>
              Попробовать снова
            </Button>
          </div>
        )}
      </dialog>

      <audio
        key={currentTrack.id}
        preload="none"
        src={getAudiusStreamUrl(currentTrack.id)}
        aria-label={`Прослушивание: ${currentTrack.title}`}
        className="hidden"
        ref={audioRef}
        onWaiting={(event) => {
          if (audioRef.current !== event.currentTarget) return
          if (!event.currentTarget.paused) {
            setLoadingTrackId(currentTrack.id)
          }
        }}
        onCanPlay={() => setLoadingTrackId(null)}
        onPlay={(event) => syncPlaybackState(event.currentTarget)}
        onPlaying={(event) => {
          setLoadingTrackId(null)
          syncPlaybackState(event.currentTarget)
        }}
        onPause={(event) => {
          setLoadingTrackId(null)
          syncPlaybackState(event.currentTarget)
        }}

        onEnded={() => {
          setLoadingTrackId(null)
          setIsPlaying(false)
          resumeTrackIdRef.current = null

          if (!canGoNext) return

          const next = queue[currentIndex + 1]
          if (!next) return

          resumeTrackIdRef.current = next.id
          nextTrack()
        }}

        onVolumeChange={(event) => setVolume(event.currentTarget.volume)}
        onDurationChange={(event) => {
          const seconds = event.currentTarget.duration

          setMediaDuration({
            trackId: currentTrack.id,
            seconds: Number.isFinite(seconds) && seconds > 0 ? seconds : 0,
          })
        }}
        onTimeUpdate={(event) =>
          setPosition({
            trackId: currentTrack.id,
            seconds: event.currentTarget.currentTime,
          })
        }
        onError={() => {
          setLoadingTrackId(null)
          setFailedTrackId(currentTrack.id)
        }}
        onLoadStart={(event) => {
          setFailedTrackId(null)
          setLoadingTrackId(event.currentTarget.paused ? null : currentTrack.id)
          syncPlaybackState(event.currentTarget)
        }}
      />

      {loadingTrackId === currentTrack.id &&
        failedTrackId !== currentTrack.id && (
          <p role="status" className="mt-2 text-sm text-secondary">
            Загружаем трек…
          </p>
        )}

      {failedTrackId === currentTrack.id && (
        <div role="alert" className="mt-2 space-y-2">
          <p className="text-sm text-error">
            Не удалось воспроизвести трек. Проверь соединение и попробуй снова.
          </p>
          <Button type="button" onClick={() => void handleRetryPlayback()}>
            Попробовать снова
          </Button>
        </div>
      )}
    </div>
  )
}
