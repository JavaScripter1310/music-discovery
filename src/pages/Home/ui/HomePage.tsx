import { Button } from '@/shared/ui/Button'
import { ArtistCard } from '@/entities/artist'
import { AlbumCard } from '@/entities/album'

export function HomePage() {
  return (
    <div>
      <h1>Главная</h1>
      <Button>Исследовать музыку</Button>
      <div className="mt-10 max-w-sm">
        <ArtistCard name="Тестовый исполнитель" />
      </div>
      <div className="mt-10 max-w-sm">
        <AlbumCard title="Тестовый альбом" artistName="Тестовый исполнитель" />
      </div>
    </div>
  )
}
