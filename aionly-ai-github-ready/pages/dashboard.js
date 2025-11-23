import Link from 'next/link'
export default function Dashboard() {
  return (
    <div className="min-h-screen bg-black text-cyan-100 p-8">
      <header className="flex justify-between mb-8">
        <h2 className="text-2xl font-bold">AI-OS Dashboard</h2>
        <nav className="flex gap-4">
          <Link href="/"><a>Home</a></Link>
          <Link href="/agent-builder"><a>Agent Builder</a></Link>
          <Link href="/marketplace"><a>Marketplace</a></Link>
        </nav>
      </header>
      <main className="grid md:grid-cols-3 gap-6">
        <div className="p-6 bg-black/50 rounded border border-cyan-700">AI Agent Builder</div>
        <div className="p-6 bg-black/50 rounded border border-cyan-700">Workflow Studio</div>
        <div className="p-6 bg-black/50 rounded border border-cyan-700">Real-Time Console</div>
      </main>
    </div>
  )
}
