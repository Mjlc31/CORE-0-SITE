import { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { CoreLogo } from './CoreLogo';

export function CleanLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-obsidian text-bone selection:bg-emerald selection:text-on-emerald flex flex-col">
      <header className="absolute top-0 inset-x-0 z-50">
        <div className="container mx-auto px-6 py-8 md:py-10">
          <Link to="/" aria-label="CORE — início" className="inline-block h-8 md:h-9">
            <CoreLogo withWordmark className="h-full" />
          </Link>
        </div>
      </header>
      <main className="relative flex-1 flex flex-col">{children}</main>
    </div>
  );
}
