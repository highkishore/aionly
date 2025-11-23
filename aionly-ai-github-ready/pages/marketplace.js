import Link from 'next/link'
export default function Marketplace() {
  return (
    <div className="min-h-screen bg-gray-800 text-white p-8">
      <header className="flex justify-between mb-8">
        <h2 className="text-2xl font-bold">Marketplace</h2>
        <nav className="flex gap-4">
          <Link href="/"><a>Home</a></Link>
          <Link href="/dashboard"><a>AI-OS</a></Link>
        </nav>
      </header>
      <main className="grid md:grid-cols-3 gap-6">
        <div className="p-6 bg-gray-700 rounded">Agent Template</div>
        <div className="p-6 bg-gray-700 rounded">Prompt Pack</div>
        <div className="p-6 bg-gray-700 rounded">Workflow Template</div>
      </main>
    </div>
  )
}
