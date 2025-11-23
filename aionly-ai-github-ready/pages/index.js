import Link from 'next/link'
import { motion } from 'framer-motion'
export default function Home() {
  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <header className="flex justify-between mb-8">
        <h1 className="text-3xl font-bold text-amber-400">AIONLY.AI</h1>
        <nav className="flex gap-6">
          <Link href="/"><a>Home</a></Link>
          <Link href="/dashboard"><a>AI-OS</a></Link>
          <Link href="/agent-builder"><a>Agent Builder</a></Link>
          <Link href="/marketplace"><a>Marketplace</a></Link>
        </nav>
      </header>
      <main className="text-center">
        <motion.h2 initial={{opacity:0}} animate={{opacity:1}} className="text-5xl font-bold mb-6">
          Dark Luxury AI Powerhouse
        </motion.h2>
        <p className="text-gray-300 mb-8">
          Your AI-OS, multi-agent playground, marketplace and workflows — all in one platform.
        </p>
        <div className="flex justify-center gap-4">
          <Link href="/dashboard"><a className="px-6 py-3 bg-amber-600 rounded font-semibold">Launch AI-OS</a></Link>
          <Link href="/agent-builder"><a className="px-6 py-3 border border-gray-500 rounded">Build Agent</a></Link>
        </div>
      </main>
    </div>
  )
}
