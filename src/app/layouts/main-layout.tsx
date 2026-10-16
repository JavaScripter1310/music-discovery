import { Outlet } from 'react-router'

import { Header } from '@/widgets/Header'
import { Sidebar } from '@/widgets/Sidebar'

export function MainLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-app text-primary">
      <Header />

      <div className="flex flex-1 flex-col md:flex-row">
        <Sidebar />

        <main className="min-w-0 flex-1 p-4 md:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
