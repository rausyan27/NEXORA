
import { Outlet } from 'react-router'
import Sidebar from './Sidebar'
import Header from './Header'

export default function Layout() {
  return (
    <div className="flex min-h-screen bg-[#0A0A0A]">
      <Sidebar />

      <div className="min-w-0 flex-1">
        <Header />

        <main className="p-5 md:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
