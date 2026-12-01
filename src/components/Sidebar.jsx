
import { NavLink } from 'react-router'

const navigation = [
  { name: 'Dashboard', path: '/', icon: '◫' },
  { name: 'AI Chat', path: '/chat', icon: '◉' },
  { name: 'Chat History', path: '/history', icon: '◷' },
  { name: 'Explore AI', path: '/explore', icon: '⌕' },
]

const workspace = [
  { name: 'AI Models', path: '/models', icon: '⬡' },
  { name: 'Preferences', path: '/preferences', icon: '⚙' },
]

const account = [
  { name: 'Profile', path: '/profile', icon: '○' },
  { name: 'Settings', path: '/settings', icon: '⚙' },
]

function NavigationGroup({ title, items }) {
  return (
    <div className="mb-7">
      <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-widest text-neutral-600">
        {title}
      </p>

      <div className="space-y-1">
        {items.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/'}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-3 py-3 text-sm transition-colors ${
                isActive
                  ? 'bg-neutral-800 text-white'
                  : 'text-neutral-400 hover:bg-neutral-800 hover:text-white'
              }`
            }
          >
            <span className="w-5 text-center text-lg">
              {item.icon}
            </span>

            {item.name}
          </NavLink>
        ))}
      </div>
    </div>
  )
}

export default function Sidebar() {
  return (
    <aside className="flex h-screen w-64 shrink-0 flex-col border-r border-neutral-800 bg-[#111111] p-5">
      <div className="mb-12 flex items-center gap-3 px-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-xl font-bold text-black">
          N
        </div>

        <div>
          <h1 className="text-xl font-bold tracking-wide text-white">
            NEXORA
          </h1>

          <p className="text-xs text-neutral-500">
            AI Workspace
          </p>
        </div>
      </div>

      <NavigationGroup
        title="Workspace"
        items={navigation}
      />

      <NavigationGroup
        title="Configuration"
        items={workspace}
      />

      <NavigationGroup
        title="Account"
        items={account}
      />

      <div className="mt-auto rounded-2xl border border-neutral-800 bg-[#171717] p-4">
        <p className="text-sm font-semibold text-white">
          NEXORA AI
        </p>

        <p className="mt-1 text-xs leading-relaxed text-neutral-500">
          Your personal intelligence workspace.
        </p>

        <div className="mt-4 flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-neutral-400" />
          <span className="text-xs text-neutral-400">
            Workspace active
          </span>
        </div>
      </div>
    </aside>
  )
}
