# MelodyHub — Architecture

## FSD layers
`app` → `pages` → `widgets` → `features` → `entities` → `shared`. Higher layers can depend on lower layers, not vice versa. Avoid cross-slice imports within the same layer; use public entrypoints as the app grows. No premature abstraction.

## Target structure (create incrementally)
```text
src/
  app/
    providers/QueryProvider.tsx
    providers/RouterProvider.tsx
    styles/index.css
    App.tsx
  pages/
    home/ui/HomePage.tsx
    search/ui/SearchPage.tsx
    artist/ui/ArtistPage.tsx
    album/ui/AlbumPage.tsx
    favorites/ui/FavoritesPage.tsx
    not-found/ui/NotFoundPage.tsx
  widgets/
    header/ui/Header.tsx
    sidebar/ui/Sidebar.tsx
    search-results/ui/SearchResults.tsx
    album-grid/ui/AlbumGrid.tsx
  features/
    search-music/model/useMusicSearch.ts
    search-music/ui/SearchInput.tsx
    toggle-favorite/model/favoritesStore.ts
    toggle-favorite/ui/FavoriteButton.tsx
    search-history/model/historyStore.ts
    theme-switcher/model/themeStore.ts
    theme-switcher/ui/ThemeSwitcher.tsx
  entities/
    artist/api/artistApi.ts
    artist/model/types.ts
    artist/ui/ArtistCard.tsx
    album/api/albumApi.ts
    album/model/types.ts
    album/ui/AlbumCard.tsx
    recording/api/recordingApi.ts
    recording/model/types.ts
    recording/ui/RecordingCard.tsx
  shared/
    api/musicbrainz.ts
    api/coverArt.ts
    ui/Button.tsx
    ui/Input.tsx
    ui/Loader.tsx
    ui/ErrorMessage.tsx
    ui/EmptyState.tsx
    hooks/useDebounce.ts
    lib/formatDuration.ts
    config/routes.ts
```

## Data flow
SearchInput → debounced query and URL state → TanStack Query hook → entity API function → shared Axios client → MusicBrainz JSON → typed UI cards.

Use TanStack Query for remote state and Zustand for local user state (favorites, theme). Avoid duplicating remote data in Zustand. Encode search term and selected category in the URL. Model loading/error/empty states explicitly. Cover Art Archive requests can fail or return 404; display a placeholder. Prefer robust IDs and normalized API models.

## Quality gates
No TypeScript errors, no lint errors, responsive layouts, accessible controls, meaningful empty/error states, no unsupported playback, and no secrets in client bundles.
