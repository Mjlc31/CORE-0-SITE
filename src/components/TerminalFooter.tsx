import { Link } from 'react-router-dom';
import { CoreLogo } from './CoreLogo';
import { whatsappLink } from '../lib/lead';

// Encerramento do brand book: frase de assinatura + metadados em mono entre hairlines.
export function TerminalFooter() {
  return (
    <footer className="border-t border-hairline bg-obsidian">
      <div className="container mx-auto px-4 md:px-6 py-20 md:py-28">
        <div className="flex justify-between text-hairline text-xl leading-none select-none" aria-hidden><span>+</span><span>+</span></div>

        <div className="py-12 md:py-16 grid gap-12 md:grid-cols-2 md:items-end">
          <h2 className="font-display font-semibold tracking-tight text-4xl md:text-6xl leading-[1.05]">
            Pare de remendar.<br /><span className="text-emerald">Comece a construir.</span>
          </h2>
          <div className="flex flex-col gap-4 md:items-end">
            <Link to="/diagnostico" className="inline-flex items-center justify-center h-12 px-6 rounded-full bg-emerald text-on-emerald font-medium hover:bg-emerald-deep hover:text-bone transition-colors">
              Agendar diagnóstico gratuito
            </Link>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="text-bone hover:text-mint transition-colors">WhatsApp +55 82 99323-6678</a>
            <a href="mailto:operacoes@core.dev" className="text-ash hover:text-bone transition-colors">operacoes@core.dev</a>
            <a href="https://www.instagram.com/core.iafb/" target="_blank" rel="noopener noreferrer" className="meta hover:text-bone transition-colors">@core.iafb</a>
          </div>
        </div>

        <div className="flex justify-between text-hairline text-xl leading-none select-none" aria-hidden><span>+</span><span>+</span></div>
        <div className="mt-6 pt-6 border-t border-hairline flex flex-col md:flex-row gap-4 justify-between items-start md:items-center">
          <CoreLogo withWordmark className="h-7" />
          <p className="meta">CORE Sistemas Tecnológicos · Maceió, AL · © {new Date().getFullYear()}</p>
        </div>
      </div>
    </footer>
  );
}
