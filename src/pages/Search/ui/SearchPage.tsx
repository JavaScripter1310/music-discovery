import { Input } from '@/shared/ui/Input'
import { ArtistCard } from '@/entities/artist'

const demoArtists = [
  { id: 'demo-1', name: 'Тестовый исполнитель 1' },
  { id: 'demo-2', name: 'Тестовый исполнитель 2' },
  { id: 'demo-3', name: 'Тестовый исполнитель 3' },
]

export function SearchPage() {
  return (
    <div>
      <h1 className="text-[32px] font-bold">Что будем искать?</h1>
      <div className="mt-8 max-w-xl">
        <label
          htmlFor="music-search"
          className="mb-2 block text-sm text-secondary"
        >
          Поиск музыки
        </label>
        <Input
          id="music-search"
          type="search"
          placeholder="Исполнитель, альбом или композиция..."
        />
      </div>
      <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-3">
        {demoArtists.map((artist) => (
          <ArtistCard key={artist.id} name={artist.name} />
        ))}
      </div>
    </div>
  )
}
