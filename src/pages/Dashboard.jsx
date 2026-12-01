
export default function Dashboard() {
  return (
    <div className="min-h-screen bg-[#111111] p-8 text-white">
      <div className="mx-auto max-w-7xl">
        <p className="text-sm text-gray-500">NEXORA / WORKSPACE</p>

        <h1 className="mt-6 text-3xl font-semibold">
          Welcome to NEXORA.
        </h1>

        <p className="mt-2 text-gray-400">
          Your personal AI workspace.
        </p>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          <div className="rounded-2xl border border-[#333333] bg-[#1b1b1b] p-6">
            <p className="text-sm text-gray-400">Total Conversations</p>
            <h2 className="mt-3 text-3xl font-semibold">0</h2>
          </div>

          <div className="rounded-2xl border border-[#333333] bg-[#1b1b1b] p-6">
            <p className="text-sm text-gray-400">Saved Prompts</p>
            <h2 className="mt-3 text-3xl font-semibold">0</h2>
          </div>

          <div className="rounded-2xl border border-[#333333] bg-[#1b1b1b] p-6">
            <p className="text-sm text-gray-400">AI Models</p>
            <h2 className="mt-3 text-3xl font-semibold">0</h2>
          </div>
        </div>

        <div className="mt-8 rounded-2xl border border-[#333333] bg-[#1b1b1b] p-8">
          <h2 className="text-xl font-semibold">Start a conversation</h2>
          <p className="mt-2 text-gray-400">
            Your ideas start here. Explore what AI can help you accomplish.
          </p>
        </div>
      </div>
    </div>
  );
}
