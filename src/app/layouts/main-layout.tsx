import { Outlet } from 'react-router'

import { Header } from '@/widgets/Header'
import { Sidebar } from '@/widgets/Sidebar'

export function MainLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-black text-white">
      <Header />

      <div className="flex flex-1">
        <Sidebar />

        <main className="min-w-0 flex-1 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
