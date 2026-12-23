import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export function MidPageCTA() {
  return (
    <section className="py-20 md:py-32 border-t border-hairline">
      <div className="container mx-auto px-4 md:px-6">
        <div className="rounded-[32px] border border-hairline bg-carbon p-8 md:p-16 grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-end">
          <div>
            <p className="meta mb-6">Diagnóstico gratuito</p>
            <h2 className="font-display font-semibold tracking-tight text-3xl md:text-5xl leading-[1.08]">
              Quanto o improviso custa para a sua operação <span className="text-emerald">por mês?</span>
            </h2>
            <p className="mt-6 text-ash text-lg leading-relaxed max-w-xl">
              Responda algumas perguntas sobre como sua empresa funciona hoje. Você recebe uma leitura do cenário e, se fizer sentido, conversamos sobre o primeiro módulo.
            </p>
          </div>
          <div className="flex flex-col gap-4 lg:items-end">
            <Link to="/diagnostico" className="group inline-flex items-center justify-center gap-2 h-14 px-7 rounded-full bg-emerald text-on-emerald font-medium hover:bg-emerald-deep hover:text-bone transition-colors">
              Fazer o diagnóstico
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <p className="meta">Gratuito · Sem compromisso</p>
          </div>
        </div>
      </div>
    </section>
  );
}
