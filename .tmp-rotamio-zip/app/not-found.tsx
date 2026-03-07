import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-stone-50">
      <h2 className="text-4xl font-serif text-slate-900 mb-4">Page Not Found</h2>
      <p className="text-slate-600 mb-8">Could not find requested resource</p>
      <Link href="/" className="bg-slate-900 text-white px-6 py-3 rounded-full hover:bg-slate-800 transition-colors">
        Return Home
      </Link>
    </div>
  );
}
