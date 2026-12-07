import {
  usePlayerStore,
  getAudiusStreamUrl,
  FavoriteTrackButton,
} from '@/entities/recording'
import { useEffect, useRef, useState } from 'react'
import {
  Play,
  Pause,
  SkipForward,
  SkipBack,
  ListMusic,
  ChevronUp,
  Volume2,
} from 'lucide-react'
import { formatDuration } from '@/shared/lib/formatDuration'
import { ScrollingText } from '@/shared/ui/ScrollingText'
import { PlayerQueue } from './PlayerQueue'
import { Button } from '@/shared/ui/Button'
import type { CSSProperties } from 'react'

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
  const fullPlayerRef = useRef<HTMLDialogElement | null>(null)
  const [seekHover, setSeekHover] = useState<{
    percent: number
    seconds: number
  } | null>(null)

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
    <div className="relative isolate mx-3 mb-3 rounded-[24px] border border-white/10 bg-surface/70 p-3 shadow-xl backdrop-blur-2xl lg:mx-5 lg:px-6 lg:py-2">
      {coverUrl && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-[24px]"
        >
          <div
            className="absolute inset-0 scale-150 bg-cover bg-center opacity-25 blur-3xl saturate-150"
            style={{ backgroundImage: `url("${coverUrl}")` }}
          />
        </div>
      )}
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-4">
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            onClick={() => fullPlayerRef.current?.showModal()}
            aria-label={`Открыть полный плеер: ${currentTrack.title}`}
            aria-haspopup="dialog"
            aria-controls="full-player"
            className="size-12 shrink-0 rounded-xl transition-opacity hover:opacity-80 motion-reduce:transition-none"
          >
            {coverUrl && failedCoverUrl !== coverUrl ? (
              <img
                src={coverUrl}
                alt=""
                width={48}
                height={48}
                className="size-12 shrink-0 rounded-xl object-cover"
                onError={() => setFailedCoverUrl(coverUrl)}
              />
            ) : (
              <div
                aria-hidden="true"
                className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-card text-secondary"
              >
                ♪
              </div>
            )}
          </button>
          <div className="min-w-0">
            <div className="text-sm font-medium">
              <ScrollingText text={currentTrack.title} />
            </div>

            <div className="truncate text-xs text-secondary">
              {currentTrack.user.name}
            </div>
          </div>
          <div className="hidden shrink-0 md:block">
            <FavoriteTrackButton track={currentTrack} />
          </div>
        </div>

        <div className="contents lg:block lg:w-full lg:max-w-[560px] lg:justify-self-center">
          <div className="flex items-center justify-self-end gap-1 lg:w-full lg:justify-self-stretch lg:justify-center">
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
              className="group inline-flex size-11 shrink-0 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-accent"
              onClick={() => void handleTogglePlayback()}
              aria-label={
                isPlaying ? 'Приостановить трек' : 'Воспроизвести трек'
              }
            >
              <span className="inline-flex size-8 items-center justify-center rounded-full bg-accent text-app transition-colors duration-200 group-hover:bg-accent-soft motion-reduce:transition-none">
                {isPlaying ? (
                  <Pause size={18} aria-hidden="true" />
                ) : (
                  <Play size={18} aria-hidden="true" />
                )}
              </span>
            </button>

            <button
              type="button"
              onClick={() => fullPlayerRef.current?.showModal()}
              aria-label="Открыть полный плеер"
              aria-haspopup="dialog"
              aria-controls="full-player"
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
              className="hidden size-11 shrink-0 items-center justify-center rounded-full text-primary hover:bg-hover md:inline-flex lg:hidden"
            >
              <ListMusic size={20} aria-hidden="true" />
            </button>
          </div>

          <div className="col-span-2 hidden min-w-0 items-center gap-2 md:flex">
            <p className="w-12 shrink-0 text-center text-xs tabular-nums text-secondary">
              {formatDuration(currentTime * 1000)}
            </p>

            <div
              className="relative min-w-0 flex-1"
              onPointerLeave={() => setSeekHover(null)}
              onPointerMove={(event) => {
                if (event.pointerType === 'touch' || duration <= 0) return

                const rect = event.currentTarget.getBoundingClientRect()
                const percent = Math.max(
                  0,
                  Math.min(1, (event.clientX - rect.left) / rect.width),
                )

                setSeekHover({
                  percent,
                  seconds: percent * duration,
                })
              }}
            >
              <input
                type="range"
                min={0}
                max={duration || 1}
                step={0.1}
                value={Math.min(currentTime, duration)}
                disabled={duration <= 0 || failedTrackId === currentTrack.id}
                onChange={(event) => handleSeek(Number(event.target.value))}
                aria-label="Позиция воспроизведения"
                className="player-range block w-full"
                style={
                  {
                    '--range-progress': `${
                      duration > 0
                        ? Math.max(
                            0,
                            Math.min(100, (currentTime / duration) * 100),
                          )
                        : 0
                    }%`,
                  } as CSSProperties
                }
              />

              {seekHover && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-full mb-1 -translate-x-1/2 rounded-md bg-hover px-2 py-1 text-xs tabular-nums text-primary shadow-lg"
                  style={{
                    left: `clamp(24px, ${seekHover.percent * 100}%, calc(100% - 24px))`,
                  }}
                >
                  {formatDuration(seekHover.seconds * 1000)}
                </span>
              )}
            </div>

            <p className="w-12 shrink-0 text-center text-xs tabular-nums text-secondary">
              {formatDuration((duration || currentTrack.duration) * 1000)}
            </p>
          </div>
        </div>
        <div className="hidden min-w-0 items-center justify-end gap-2 lg:flex">
          <button
            type="button"
            popoverTarget="player-queue"
            aria-label="Открыть очередь"
            className="inline-flex size-11 shrink-0 items-center justify-center rounded-full text-secondary hover:bg-hover hover:text-primary"
          >
            <ListMusic size={20} aria-hidden="true" />
          </button>
          <label className="hidden min-w-0 items-center justify-end gap-2 text-secondary lg:flex">
            <Volume2 size={18} aria-hidden="true" />
            <span className="sr-only">Громкость</span>
            <input
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={volume}
              onChange={(event) => setVolume(Number(event.target.value))}
              className="player-range w-24"
              style={
                {
                  '--range-progress': `${volume * 100}%`,
                } as CSSProperties
              }
            />
          </label>
        </div>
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
        id="full-player"
        ref={fullPlayerRef}
        aria-labelledby="full-player-heading"
        className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-app p-6 text-primary backdrop:bg-black/60 md:m-auto md:h-auto md:max-h-[calc(100dvh-3rem)] md:w-[calc(100vw-3rem)] md:max-w-4xl md:rounded-3xl md:border md:border-border"
      >
        <form method="dialog" className="flex justify-end">
          <Button type="submit">Закрыть</Button>
        </form>

        <div className="grid min-w-0 gap-6 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
          <div className="min-w-0">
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
              id="full-player-heading"
              className="mt-6 break-words text-2xl font-bold"
            >
              {currentTrack.title}
            </h2>
            <p className="mt-2 break-words text-secondary">
              {currentTrack.user.name}
            </p>
            <div className="mt-2 flex justify-end">
              <FavoriteTrackButton track={currentTrack} />
            </div>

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
                aria-label={
                  isPlaying ? 'Приостановить трек' : 'Воспроизвести трек'
                }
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
                <Button
                  type="button"
                  onClick={() => void handleRetryPlayback()}
                >
                  Попробовать снова
                </Button>
              </div>
            )}
          </div>
          <section className="mt-8 min-w-0 border-t border-border pt-6 md:mt-6 md:border-t-0 md:border-l md:pl-6 md:pt-0">
            <PlayerQueue onSelect={handleQueueSelect} />
          </section>
        </div>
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
        onError={(event) => {
          if (audioRef.current !== event.currentTarget) return

          event.currentTarget.pause()
          setIsPlaying(false)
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
          <p
            role="status"
            className="pointer-events-none absolute bottom-full left-4 z-20 mb-2 rounded-lg bg-surface px-3 py-2 text-xs text-secondary shadow-lg"
          >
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
