import { useEffect, useRef, useState } from 'react'
import type { ComponentPropsWithRef } from 'react'

import {
  getAudiusStreamUrl,
  usePlayerStore,
  type AudiusTrack,
} from '@/entities/recording'

type TrackSeconds = { trackId: string; seconds: number }

const isAbortError = (error: unknown) =>
  error instanceof DOMException && error.name === 'AbortError'

/**
 * Связывает <audio> с store плеера: выполняет команды play/pause из store
 * и хранит локальное состояние воспроизведения (позиция, длительность,
 * громкость, загрузка, ошибка) для текущего трека.
 */
export function useAudioPlayer(track: AudiusTrack | null) {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const handledRequestIdRef = useRef(0)

  const isPlaying = usePlayerStore((state) => state.isPlaying)
  const setIsPlaying = usePlayerStore((state) => state.setIsPlaying)
  const playTrack = usePlayerStore((state) => state.playTrack)
  const pauseTrack = usePlayerStore((state) => state.pauseTrack)
  const nextTrack = usePlayerStore((state) => state.nextTrack)
  const playbackRequestId = usePlayerStore((state) => state.playbackRequestId)
  const playbackCommand = usePlayerStore((state) => state.playbackCommand)

  // Состояния привязаны к ID трека, чтобы при смене трека
  // не показывать позицию или ошибку предыдущего.
  const [failedTrackId, setFailedTrackId] = useState<string | null>(null)
  const [loadingTrackId, setLoadingTrackId] = useState<string | null>(null)
  const [position, setPosition] = useState<TrackSeconds>({
    trackId: '',
    seconds: 0,
  })
  const [mediaDuration, setMediaDuration] = useState<TrackSeconds>({
    trackId: '',
    seconds: 0,
  })
  const [volume, setVolume] = useState(1)

  const trackId = track?.id

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume
    }
  }, [volume, trackId])

  // Выполняем каждую новую команду из store ровно один раз.
  useEffect(() => {
    const audio = audioRef.current

    if (!audio || !trackId) return
    if (playbackRequestId === handledRequestIdRef.current) return

    handledRequestIdRef.current = playbackRequestId

    if (playbackCommand === 'pause') {
      audio.pause()
      return
    }

    void audio.play().catch((error: unknown) => {
      if (audioRef.current !== audio || isAbortError(error)) return

      setFailedTrackId(trackId)
    })
  }, [trackId, playbackRequestId, playbackCommand])

  const hasError = trackId !== undefined && failedTrackId === trackId
  const isLoading =
    !hasError && trackId !== undefined && loadingTrackId === trackId
  const currentTime = position.trackId === trackId ? position.seconds : 0
  const duration = mediaDuration.trackId === trackId ? mediaDuration.seconds : 0

  const togglePlayback = () => {
    if (!track) return

    if (isPlaying) {
      pauseTrack()
    } else {
      playTrack(track)
    }
  }

  const retry = async () => {
    const audio = audioRef.current

    if (!audio || !trackId) return

    setFailedTrackId(null)
    setLoadingTrackId(trackId)

    try {
      audio.load()
      await audio.play()
    } catch (error: unknown) {
      if (audioRef.current !== audio || isAbortError(error)) return

      setLoadingTrackId(null)
      setFailedTrackId(trackId)
    }
  }

  const seek = (seconds: number) => {
    const audio = audioRef.current

    if (!audio || !trackId) return
    if (!Number.isFinite(audio.duration) || audio.duration <= 0) return

    audio.currentTime = Math.max(0, Math.min(seconds, audio.duration))
    setPosition({ trackId, seconds: audio.currentTime })
  }

  const syncPlaybackState = (audio: HTMLAudioElement) => {
    if (audioRef.current !== audio) return

    setIsPlaying(!audio.paused && !audio.ended)
  }

  const audioProps: ComponentPropsWithRef<'audio'> | null = track
    ? {
        ref: audioRef,
        preload: 'none',
        src: getAudiusStreamUrl(track.id),
        onWaiting: (event) => {
          if (audioRef.current !== event.currentTarget) return
          if (!event.currentTarget.paused) {
            setLoadingTrackId(track.id)
          }
        },
        onCanPlay: () => setLoadingTrackId(null),
        onPlay: (event) => syncPlaybackState(event.currentTarget),
        onPlaying: (event) => {
          setLoadingTrackId(null)
          syncPlaybackState(event.currentTarget)
        },
        onPause: (event) => {
          setLoadingTrackId(null)
          syncPlaybackState(event.currentTarget)
        },
        onEnded: () => {
          setLoadingTrackId(null)
          setIsPlaying(false)
          nextTrack({ autoplay: true })
        },
        onVolumeChange: (event) => setVolume(event.currentTarget.volume),
        onDurationChange: (event) => {
          const seconds = event.currentTarget.duration

          setMediaDuration({
            trackId: track.id,
            seconds: Number.isFinite(seconds) && seconds > 0 ? seconds : 0,
          })
        },
        onTimeUpdate: (event) =>
          setPosition({
            trackId: track.id,
            seconds: event.currentTarget.currentTime,
          }),
        onError: (event) => {
          if (audioRef.current !== event.currentTarget) return

          event.currentTarget.pause()
          setIsPlaying(false)
          setLoadingTrackId(null)
          setFailedTrackId(track.id)
        },
        onLoadStart: (event) => {
          setFailedTrackId(null)
          setLoadingTrackId(event.currentTarget.paused ? null : track.id)
          syncPlaybackState(event.currentTarget)
        },
      }
    : null

  return {
    audioProps,
    isPlaying,
    isLoading,
    hasError,
    currentTime,
    duration,
    volume,
    setVolume,
    togglePlayback,
    retry,
    seek,
  }
}
