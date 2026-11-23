# MelodyHub — Product specification

## Goal
Music Discovery — музыкальное приложение на русском языке для личного использования и портфолио.
Цель — поиск музыки и воспроизведение доступных полных треков с очередью, плейлистами и избранным.
Audius проверяем как основной источник аудио; приложение ограничено его каталогом и доступностью треков.

## Stack
React, TypeScript, Vite, Tailwind CSS v4, React Router, Axios, TanStack Query, Lucide React. Add Zustand for favorites/settings and React Hook Form + Zod only when a form benefits from them. `clsx` optional. ESLint, Prettier, Vitest, Testing Library for development.

## MVP
- Search artists by name; artist cards and details.
- Browse artist discography.
- Search albums and tracks; album details and track list.
- Responsive navigation and graceful loading/empty/error states.
- Cover artwork where available, otherwise a placeholder.

## Later
Favorites (localStorage), search history, theme switching, pagination, filters, tests, deployment.

## Pages
- `/` curated editorial selections based on verified MusicBrainz records, not fabricated charts.
- `/search?q=...&type=artist|album|track`
- `/artist/:id` artist information and releases.
- `/album/:id` release-group album details; choose a concrete release to fetch recordings/tracklist.
- `/favorites` locally saved artists and albums.
- `*` not-found.

## APIs
- MusicBrainz: https://musicbrainz.org/doc/MusicBrainz_API
  - artists `/ws/2/artist/?query=Coldplay&fmt=json&limit=10`
  - albums `/ws/2/release-group/?query=Parachutes&fmt=json&limit=10`
  - recordings `/ws/2/recording/?query=Yellow&fmt=json&limit=10`
- TheAudioDB — источник обложек:
  https://www.theaudiodb.com/free_music_api
  - Поиск по исполнителю и названию альбома.
  - Публичный бесплатный ключ v1: 123.
  - Перед использованием изображения проверять соответствие результата
    исполнителю и альбому.
  - При отсутствии обложки или ошибке показывать заглушку.
  

Respect MusicBrainz rate limits (typically ~1 request/second/IP), identify the application with a proper User-Agent where supported, use caching and debounced searches. Browsers cannot reliably set User-Agent; consider a compliant backend proxy before public production use. Confirm CORS and API behavior in practice. Don't assume artist images or audio files are supplied by MusicBrainz. For artist hero visuals use licensed assets or a typographic/gradient fallback.

## Copy tone
Russian, concise, editorial, clear. Never show fake play buttons without playable licensed audio. Use “Открыть альбом”, “Подробнее”, “Посмотреть треки”.
