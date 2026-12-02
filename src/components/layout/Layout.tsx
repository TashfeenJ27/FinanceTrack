import type { ReactNode } from 'react';
import Header from './Header';

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="page-shell flex-1 py-6 sm:py-9">
        {children}
      </main>
      <footer className="app-footer py-5 text-center text-xs">
        Original tracker by{' '}
        <a href="https://serkanbayraktar.com/" target="_blank" rel="noopener noreferrer" className="font-semibold hover:underline">
          Serkanby
        </a>
        {' ? '}
        <a href="https://github.com/Serkanbyx" target="_blank" rel="noopener noreferrer" className="font-semibold hover:underline">
          GitHub
        </a>
      </footer>
    </div>
  );
}
