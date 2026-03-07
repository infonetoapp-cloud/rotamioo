import Link from 'next/link';
import {Plane, Search, Bell} from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between py-6 px-8 bg-stone-50/80 backdrop-blur-md sticky top-0 z-50">
      <Link href="/" className="flex items-center gap-2 text-2xl font-serif font-bold text-slate-900 tracking-tight">
        <Plane className="w-6 h-6 text-orange-500" />
        Rotamio
      </Link>
      <div className="flex items-center gap-6 text-sm font-medium text-slate-700">
        <Link href="/deals" className="flex items-center gap-1 hover:text-orange-600 transition-colors">
          <Search className="w-4 h-4" /> Deals
        </Link>
        <Link href="/destinations" className="hover:text-orange-600 transition-colors">Destinations</Link>
        <Link href="/alerts" className="flex items-center gap-2 bg-slate-900 text-white px-4 py-2 rounded-full hover:bg-slate-800 transition-colors">
          <Bell className="w-4 h-4" /> Get Alerts
        </Link>
      </div>
    </nav>
  );
}
