
function Page({ title, description }) {
  return (
    <div className="min-h-screen bg-[#111111] p-8 text-white">
      <div className="mx-auto max-w-7xl">
        <p className="text-sm text-gray-500">NEXORA / WORKSPACE</p>

        <h1 className="mt-6 text-3xl font-semibold">{title}</h1>

        <p className="mt-3 text-gray-400">{description}</p>

        <div className="mt-10 rounded-2xl border border-[#333333] bg-[#1b1b1b] p-8">
          <p className="text-gray-300">
            Welcome to {title}.
          </p>
          <p className="mt-2 text-sm text-gray-500">
            This workspace is currently under development.
          </p>
        </div>
      </div>
    </div>
  );
}

export function Chat() {
  return <Page title="AI Chat" description="Start a conversation with your AI assistant." />;
}

export function History() {
  return <Page title="Chat History" description="Access your previous conversations." />;
}

export function Explore() {
  return <Page title="Explore AI" description="Discover AI tools and possibilities." />;
}

export function Models() {
  return <Page title="AI Models" description="Manage your preferred AI models." />;
}

export function Preferences() {
  return <Page title="Preferences" description="Customize your NEXORA experience." />;
}

export function Profile() {
  return <Page title="Profile" description="Manage your personal profile." />;
}

export function Settings() {
  return <Page title="Settings" description="Configure your workspace." />;
}
