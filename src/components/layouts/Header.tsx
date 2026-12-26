
import { useState } from 'react';
import type { PageName } from '../../types';

interface HeaderProps {
  activePage: PageName;
  onNavigate: (page: PageName) => void;
}

const navigation: { label: string; page: PageName }[] = [
  { label: 'Home', page: 'home' },
  { label: 'Skills', page: 'skills' },
  { label: 'Projects', page: 'projects' },
  { label: 'Experience', page: 'experience' },
  { label: 'About', page: 'about' },
  { label: 'Contact', page: 'contact' },
];

export default function Header({
  activePage,
  onNavigate,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  function navigate(page: PageName) {
    onNavigate(page);
    setMenuOpen(false);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/90 backdrop-blur-md">
      <nav className="relative mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <a
          href="#home"
          onClick={() => navigate('home')}
          className="flex items-center gap-3"
        >
          <img
            src="/images/logo.png"
            alt="Yesuf Esmael logo"
            className="h-10 w-10 rounded-full object-cover"
          />

          <span className="text-xl font-bold">
            Yesuf Esmael
          </span>
        </a>

        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          className="text-2xl text-slate-300 lg:hidden"
        >
          <i
            className={`fa-solid ${menuOpen ? 'fa-xmark' : 'fa-bars'}`}
          />
        </button>

        <div
          className={`${
            menuOpen ? 'flex' : 'hidden'
          } absolute left-0 top-full w-full flex-col gap-4 border-t border-white/10 bg-slate-950 px-6 py-6 lg:static lg:flex lg:w-auto lg:flex-row lg:items-center lg:gap-6 lg:border-0 lg:bg-transparent lg:p-0`}
        >
          {navigation.map(({ label, page }) => (
            <a
              key={page}
              href={`#${page}`}
              onClick={() => navigate(page)}
              className={`text-sm font-medium transition hover:text-cyan-400 ${
                activePage === page
                  ? 'text-cyan-400'
                  : 'text-slate-300'
              } ${
                page === 'contact'
                  ? 'rounded-full bg-cyan-400 px-5 py-2 text-center font-semibold text-slate-950 hover:bg-cyan-300 hover:text-slate-950'
                  : ''
              }`}
            >
              {label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}