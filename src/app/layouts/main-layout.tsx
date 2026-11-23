import { Outlet } from 'react-router'
import { Header } from '@/widgets/Header'
import { Sidebar } from '@/widgets/Sidebar'
import { Player } from '@/widgets/Player'
import { NowPlaying } from '@/widgets/NowPlaying'
import { useState } from 'react'
import { PanelRightClose, PanelRightOpen } from 'lucide-react'

export function MainLayout() {
  const [isPanelOpen, setIsPanelOpen] = useState(true)

  return (
    <div className="flex h-dvh overflow-hidden bg-app text-primary">
      <Sidebar />

      <div className="flex min-h-0 min-w-0 flex-1 flex-col">
        <div className="flex shrink-0 items-center border-b border-border">
          <div className="min-w-0 flex-1">
            <Header />
          </div>
          <button
            type="button"
            onClick={() => setIsPanelOpen((value) => !value)}
            aria-label={isPanelOpen ? 'Скрыть панель' : 'Показать панель'}
            aria-expanded={isPanelOpen}
            className="mr-6 hidden size-11 shrink-0 items-center justify-center rounded-xl text-secondary transition-colors duration-200 hover:bg-hover hover:text-primary focus-visible:outline-2 focus-visible:outline-accent motion-reduce:transition-none xl:inline-flex"
          >
            {isPanelOpen ? (
              <PanelRightClose
                size={22}
                strokeWidth={1.75}
                aria-hidden="true"
              />
            ) : (
              <PanelRightOpen size={22} strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>
        </div>

        <div className="flex min-h-0 min-w-0 flex-1 overflow-hidden">
          <main className="min-h-0 min-w-0 flex-1 overflow-y-auto p-4 md:p-6 xl:p-8">
            <Outlet />
          </main>

          {isPanelOpen && <NowPlaying />}
        </div>

        <div className="shrink-0">
          <Player />
          <Sidebar variant="mobile" />
        </div>
      </div>
    </div>
  )
}
