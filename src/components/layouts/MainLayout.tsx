
import type { ReactNode } from 'react';
import type { PageName } from '../../types';
import Header from './Header';
import Footer from './Footer';

interface MainLayoutProps {
  children: ReactNode;
  activePage: PageName;
  onNavigate: (page: PageName) => void;
}

export default function MainLayout({
  children,
  activePage,
  onNavigate,
}: MainLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col bg-gray-900 text-slate-100">
      <Header
        activePage={activePage}
        onNavigate={onNavigate}
      />

      <main className="flex-1">
        {children}
      </main>

      <Footer />
    </div>
  );
}