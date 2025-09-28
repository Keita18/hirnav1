import Link from 'next/link';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-[240px_1fr]">
      <aside className="bg-white border-r border-slate-300 p-4 md:sticky md:top-0 md:h-screen">
        <div className="text-indigo-900 font-semibold text-lg">HIRNA</div>
        <nav className="mt-6 space-y-2 text-sm">
          <Link href="/dashboard" className="block px-3 py-2 rounded hover:bg-slate-300/30">Overview</Link>
          <Link href="/dashboard/recommended" className="block px-3 py-2 rounded hover:bg-slate-300/30">Recommended</Link>
          <Link href="/dashboard/applications" className="block px-3 py-2 rounded hover:bg-slate-300/30">Applications</Link>
          <Link href="/dashboard/calendar" className="block px-3 py-2 rounded hover:bg-slate-300/30">Calendar</Link>
          <Link href="/dashboard/messages" className="block px-3 py-2 rounded hover:bg-slate-300/30">Messages</Link>
          <Link href="/dashboard/profile" className="block px-3 py-2 rounded hover:bg-slate-300/30">Profile</Link>
        </nav>
      </aside>
      <main className="p-6">{children}</main>
    </div>
  );
}

