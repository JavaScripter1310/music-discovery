import { useAlbumCover } from '../api/useAlbumCover'
import { AlbumCoverImage } from './AlbumCoverImage'

type AlbumCoverProps = {
  id: string
  title: string
  artistName: string
}

export function AlbumCover({ artistName, title }: AlbumCoverProps) {
  const { data: coverUrl } = useAlbumCover(artistName, title)

  if (!coverUrl) {
    return (
      <div className="flex aspect-square items-center justify-center rounded-xl bg-surface p-4 text-center text-sm text-secondary">
        Обложка пока недоступна
      </div>
    )
  }
  return <AlbumCoverImage key={coverUrl} src={coverUrl} title={title} />
}
