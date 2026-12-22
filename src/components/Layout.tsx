import { ReactNode, useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { TerminalFooter } from './TerminalFooter';
import { CoreLogo } from './CoreLogo';

const NAV = [
  { to: '/manifesto', label: 'Manifesto' },
  { to: '/chassi', label: 'Chassi' },
  { to: '/mercados', label: 'Mercados' },
];

export function Layout({ children }: { children: ReactNode }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    setMobileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileMenuOpen]);

  const navClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-medium transition-colors ${isActive ? 'text-bone' : 'text-ash hover:text-bone'}`;

  return (
    <div className="min-h-screen bg-obsidian text-bone selection:bg-emerald selection:text-on-emerald">
      <header className="fixed top-0 inset-x-0 z-50 glass-panel border-b border-hairline">
        <div className="container mx-auto px-4 md:px-6 h-16 md:h-[72px] flex items-center justify-between">
          <Link to="/" aria-label="CORE — início" className="h-8 md:h-9 relative z-50">
            <CoreLogo withWordmark className="h-full" />
          </Link>

          <nav className="hidden md:flex items-center gap-8" aria-label="Principal">
            {NAV.map((n) => <NavLink key={n.to} to={n.to} className={navClass}>{n.label}</NavLink>)}
            <Link to="/diagnostico" className="inline-flex items-center h-10 px-5 rounded-full bg-emerald text-on-emerald text-sm font-medium hover:bg-emerald-deep hover:text-bone transition-colors">
              Agendar diagnóstico gratuito
            </Link>
          </nav>

          <button
            className="md:hidden text-bone p-2 relative z-50"
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-40 bg-obsidian pt-24 px-6 flex flex-col">
          <nav className="flex flex-col gap-2" aria-label="Principal">
            {NAV.map((n) => (
              <NavLink key={n.to} to={n.to} className={({ isActive }) => `font-display text-2xl font-semibold py-4 border-b border-hairline ${isActive ? 'text-emerald' : 'text-bone'}`}>
                {n.label}
              </NavLink>
            ))}
            <Link to="/diagnostico" className="mt-8 flex items-center justify-center h-14 rounded-full bg-emerald text-on-emerald font-medium">
              Agendar diagnóstico gratuito
            </Link>
          </nav>
        </div>
      )}

      <main className="relative">{children}</main>
      <TerminalFooter />
    </div>
  );
}
