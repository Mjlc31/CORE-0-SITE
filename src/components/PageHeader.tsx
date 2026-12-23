import { ReactNode } from 'react';

// Cabeçalho padrão das páginas internas: metadado mono + título Poppins + lead.
export function PageHeader({ meta, title, lead }: { meta: string; title: ReactNode; lead: string }) {
  return (
    <header className="mb-14 md:mb-20">
      <p className="meta mb-8">{meta}</p>
      <h1 className="font-display font-semibold tracking-[-0.02em] text-4xl md:text-6xl leading-[1.05] max-w-4xl">{title}</h1>
      <p className="mt-6 text-ash text-lg md:text-xl leading-relaxed max-w-2xl">{lead}</p>
    </header>
  );
}
