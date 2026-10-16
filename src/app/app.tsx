import { Route, Routes } from 'react-router'

import { HomePage } from '@/pages/Home'
import { SearchPage } from '@/pages/Search'
import { FavoritesPage } from '@/pages/Favorites'
import { ArtistPage } from '@/pages/Artist'
import { AlbumPage } from '@/pages/Album'
import { NotFoundPage } from '@/pages/NotFound'

import { MainLayout } from './layouts/main-layout'

export function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<HomePage />} />
        <Route path="search" element={<SearchPage />} />
        <Route path="favorites" element={<FavoritesPage />} />
        <Route path="artist/:artistId" element={<ArtistPage />} />
        <Route path="album/:albumId" element={<AlbumPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
