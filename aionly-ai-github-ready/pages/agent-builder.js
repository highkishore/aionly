import Link from 'next/link'
export default function AgentBuilder() {
  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <header className="flex justify-between mb-8">
        <h2 className="text-2xl font-bold">Agent Builder</h2>
        <nav className="flex gap-4">
          <Link href="/"><a>Home</a></Link>
          <Link href="/dashboard"><a>AI-OS</a></Link>
        </nav>
      </header>
      <main className="bg-gray-800 p-6 rounded">
        <h3 className="text-amber-300 font-semibold mb-2">Create Agent (Stub)</h3>
        <p className="text-gray-300 mb-4">Add personality, memory and skills.</p>
      </main>
    </div>
  )
}
