import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export function Navbar() {
  return (
    <header className="bg-white/90 backdrop-blur border-b border-slate-300 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 text-indigo-900">
          <span className="font-display text-2xl">hirna</span>
          <span className="sr-only">HIRNA</span>
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm text-slate-700">
          <Link href="/explore" className="hover:text-indigo-900">Explore</Link>
          <Link href="/coaches" className="hover:text-indigo-900">Coaches</Link>
          <Link href="/programs" className="hover:text-indigo-900">Programs</Link>
          <Link href="/offers" className="hover:text-indigo-900">Offers</Link>
        </nav>
        <div className="flex items-center gap-3">
          <Link href="/login" className="text-sm text-indigo-900 hidden sm:inline">Log in</Link>
          <Link href="/dashboard">
            <Button size="sm">Get started</Button>
          </Link>
        </div>
      </div>
    </header>
  );
}

