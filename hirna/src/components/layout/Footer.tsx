export function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-300 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 text-sm text-slate-600 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <div>
          <div className="text-indigo-900 font-semibold text-lg">HIRNA</div>
          <p className="mt-3 max-w-xs">From learning to landing the role—Hirna guides every step.</p>
        </div>
        <div>
          <div className="font-medium text-slate-800">Explore</div>
          <ul className="mt-3 space-y-2">
            <li><a className="hover:text-indigo-900" href="#">Offers</a></li>
            <li><a className="hover:text-indigo-900" href="#">Coaches</a></li>
            <li><a className="hover:text-indigo-900" href="#">Programs</a></li>
          </ul>
        </div>
        <div>
          <div className="font-medium text-slate-800">Company</div>
          <ul className="mt-3 space-y-2">
            <li><a className="hover:text-indigo-900" href="#">About</a></li>
            <li><a className="hover:text-indigo-900" href="#">Blog</a></li>
            <li><a className="hover:text-indigo-900" href="#">Careers</a></li>
          </ul>
        </div>
        <div>
          <div className="font-medium text-slate-800">Legal</div>
          <ul className="mt-3 space-y-2">
            <li><a className="hover:text-indigo-900" href="#">Terms</a></li>
            <li><a className="hover:text-indigo-900" href="#">Privacy</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-200 py-4 text-center text-xs text-slate-500">© {new Date().getFullYear()} HIRNA. All rights reserved.</div>
    </footer>
  );
}

