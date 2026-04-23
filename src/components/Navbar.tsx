'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Navbar() {
  const pathname = usePathname()

  const linkClass = (path: string) =>
    `px-4 py-2 rounded-md ${
      pathname === path ? 'bg-white/20' : 'hover:bg-white/10'
    }`

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur bg-white/10 border-b border-white/20">
      <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
        <Link href="/" className="text-2xl font-bold text-white">GlassUI</Link>
        <div className="flex space-x-4 text-white text-lg">
          <Link href="/" className={linkClass('/')}>Home</Link>
          <Link href="/about" className={linkClass('/about')}>About</Link>
          <Link href="/contact" className={linkClass('/contact')}>Contact</Link>
        </div>
      </div>
    </nav>
  )
}
