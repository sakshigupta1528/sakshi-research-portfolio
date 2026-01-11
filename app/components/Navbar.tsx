import Link from 'next/link';

export default function Navbar() {
  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Research', path: '/publications' },
    { name: 'Blogs', path: '/blogs' },
    { name: 'Roadmap', path: '/roadmap' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-4 py-6">
      <div className="max-w-6xl mx-auto flex justify-between items-center glass-morphism px-8 py-4 rounded-2xl shadow-xl shadow-blue-500/5">
        <Link href="/" className="text-2xl font-black tracking-tighter text-slate-900 group">
          SG<span className="text-blue-600 transition-all duration-300 group-hover:pl-1">.</span>
        </Link>
        <div className="flex gap-8">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.path}
              className="text-sm font-bold text-slate-600 hover:text-blue-600 transition-colors duration-300 uppercase tracking-widest"
            >
              {item.name}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}