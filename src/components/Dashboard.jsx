
import { Link } from 'react-router'

const statistics = [
  {
    title: 'Total Conversations',
    value: '0',
    description: 'Your conversation activity',
  },
  {
    title: 'Active AI Models',
    value: '0',
    description: 'Available AI configurations',
  },
  {
    title: 'Saved Prompts',
    value: '0',
    description: 'Your saved instructions',
  },
]

export default function Dashboard() {
  return (
    <div className="mx-auto max-w-7xl">

      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500">
          Overview
        </p>

        <h1 className="mt-3 text-3xl font-bold tracking-tight text-white">
          Welcome back to NEXORA.
        </h1>

        <p className="mt-3 text-sm text-neutral-400">
          Your personal AI workspace is ready.
        </p>
      </div>

      <div className="mt-9 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {statistics.map((item) => (
          <div
            key={item.title}
            className="rounded-2xl border border-neutral-800 bg-[#171717] p-6 transition hover:border-neutral-600"
          >
            <p className="text-sm text-neutral-400">
              {item.title}
            </p>

            <h2 className="mt-5 text-3xl font-semibold text-white">
              {item.value}
            </h2>

            <p className="mt-2 text-xs text-neutral-500">
              {item.description}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-8 rounded-2xl border border-neutral-800 bg-[#171717] p-7 md:p-9">
        <p className="text-xs font-semibold uppercase tracking-widest text-neutral-500">
          Get Started
        </p>

        <h2 className="mt-4 text-2xl font-semibold text-white">
          What would you like to work on?
        </h2>

        <p className="mt-3 max-w-xl text-sm leading-relaxed text-neutral-400">
          Start a conversation, explore ideas, or organize your
          workflow with your personal AI assistant.
        </p>

        <Link
          to="/chat"
          className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-black transition hover:bg-neutral-200"
        >
          Start a conversation
          <span>→</span>
        </Link>
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-2">

        <Link
          to="/history"
          className="rounded-2xl border border-neutral-800 p-6 transition hover:bg-neutral-900"
        >
          <h3 className="font-semibold text-white">
            Recent Conversations
          </h3>

          <p className="mt-2 text-sm text-neutral-500">
            Review your previous AI conversations.
          </p>
        </Link>

        <Link
          to="/models"
          className="rounded-2xl border border-neutral-800 p-6 transition hover:bg-neutral-900"
        >
          <h3 className="font-semibold text-white">
            AI Configuration
          </h3>

          <p className="mt-2 text-sm text-neutral-500">
            Manage your preferred AI models.
          </p>
        </Link>

      </div>
    </div>
  )
}
