
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function WelcomeNavbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: 'smooth',
    });
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/90 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center gap-2.5"
          aria-label="Konnect home"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-lg font-bold text-white">
            K
          </span>
          <span className="text-xl font-bold tracking-tight text-slate-950">
            konnect<span className="text-blue-600">.</span>
          </span>
        </button>

        <div className="hidden items-center gap-9 md:flex">
          <button onClick={() => scrollTo('features')} className="text-sm font-medium text-slate-600 hover:text-blue-600">
            Features
          </button>
          <button onClick={() => scrollTo('how-it-works')} className="text-sm font-medium text-slate-600 hover:text-blue-600">
            How it works
          </button>
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <button className="px-4 py-2 text-sm font-semibold text-slate-700 hover:text-blue-600">
            Log in
          </button>
          <button className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700">
            Get started
            <ArrowUpRight size={16} />
          </button>
        </div>

        <button
          className="rounded-lg p-2 text-slate-700 md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </nav>

      {menuOpen && (
        <div className="border-t border-slate-100 bg-white px-5 py-5 md:hidden">
          <div className="flex flex-col gap-4">
            <button onClick={() => scrollTo('features')} className="text-left text-sm font-medium text-slate-700">
              Features
            </button>
            <button onClick={() => scrollTo('how-it-works')} className="text-left text-sm font-medium text-slate-700">
              How it works
            </button>
            <button className="text-left text-sm font-semibold text-slate-700">
              Log in
            </button>
            <button className="rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white">
              Get started
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
