
function Page({ title, description }) {
  return (
    <div className="mx-auto max-w-7xl">

      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500">
        NEXORA WORKSPACE
      </p>

      <h1 className="mt-3 text-3xl font-bold text-white">
        {title}
      </h1>

      <p className="mt-3 text-sm text-neutral-400">
        {description}
      </p>

      <div className="mt-8 rounded-2xl border border-neutral-800 bg-[#171717] p-8">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-neutral-700 bg-neutral-800 text-xl text-white">
          ◇
        </div>

        <h2 className="mt-5 text-lg font-semibold text-white">
          Workspace Ready
        </h2>

        <p className="mt-2 text-sm leading-relaxed text-neutral-500">
          This section is ready for development.
          More features will be added soon.
        </p>
      </div>

    </div>
  )
}

export function Chat() {
  return (
    <Page
      title="AI Chat"
      description="Your intelligent conversation space."
    />
  )
}

export function History() {
  return (
    <Page
      title="Chat History"
      description="Manage and review your previous conversations."
    />
  )
}

export function Explore() {
  return (
    <Page
      title="Explore AI"
      description="Discover AI capabilities and tools."
    />
  )
}

export function Models() {
  return (
    <Page
      title="AI Models"
      description="Configure your preferred AI models."
    />
  )
}

export function Preferences() {
  return (
    <Page
      title="User Preferences"
      description="Personalize your workspace experience."
    />
  )
}

export function Profile() {
  return (
    <Page
      title="Profile"
      description="Manage your personal account information."
    />
  )
}

export function Settings() {
  return (
    <Page
      title="Settings"
      description="Manage your application settings."
    />
  )
}
