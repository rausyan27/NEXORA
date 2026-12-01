
import { useLocation } from 'react-router'

const pageNames = {
  '/': 'Dashboard',
  '/chat': 'AI Chat',
  '/history': 'Chat History',
  '/explore': 'Explore AI',
  '/models': 'AI Models',
  '/preferences': 'User Preferences',
  '/profile': 'Profile',
  '/settings': 'Settings',
}

export default function Header() {
  const location = useLocation()
  const title = pageNames[location.pathname] || 'NEXORA'

  return (
    <header className="flex h-20 items-center justify-between border-b border-neutral-800 px-8">
      <div>
        <p className="text-xs text-neutral-500">
          Workspace / {title}
        </p>

        <h2 className="mt-1 text-lg font-semibold text-white">
          {title}
        </h2>
      </div>

      <div className="flex items-center gap-4">
        <span className="hidden text-xs text-neutral-400 sm:block">
          ● System Online
        </span>

        <div className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-700 bg-neutral-800 font-semibold text-white">
          R
        </div>
      </div>
    </header>
  )
}
