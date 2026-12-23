import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

// Módulos do Company Brain, na ordem da navegação da página "Interface" do brand book.
const MODULES = [
  ['Integração', 'Puxamos os dados de onde eles já estão: planilhas, ERP, WhatsApp. Ninguém redigita nada.'],
  ['Dashboards', 'Os números que você usa para decidir, atualizados sozinhos, num lugar só.'],
  ['Automação', 'Tarefas repetidas viram regra do sistema: cobranças, alertas, relatórios, aprovações.'],
  ['IA aplicada', 'Resumos, previsões e respostas a partir dos dados da sua própria operação.'],
];

export function Modules() {
  return (
    <section className="py-20 md:py-32 border-t border-hairline">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex justify-between meta mb-10">
          <span>CR—015 · Company Brain</span>
          <span className="hidden sm:inline">A solução</span>
        </div>

        <div className="grid gap-8 lg:grid-cols-2 lg:items-end mb-12 md:mb-16">
          <h2 className="font-display font-semibold tracking-tight text-4xl md:text-6xl leading-[1.05]">
            Um sistema próprio no lugar <span className="text-emerald">do remendo.</span>
          </h2>
          <p className="text-ash text-lg leading-relaxed max-w-xl">
            Dados, processos e decisões num núcleo só, construído para o jeito que a sua operação funciona. E o sistema é seu: código, dados e regras.
          </p>
        </div>

        <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {MODULES.map(([title, desc], i) => (
            <li key={title} className="rounded-[20px] border border-hairline bg-carbon p-6">
              <span className="meta">0{i + 1}</span>
              <h3 className="mt-6 font-display font-semibold text-xl">{title}</h3>
              <p className="mt-3 text-ash text-[15px] leading-[22px]">{desc}</p>
            </li>
          ))}
        </ul>

        <Link to="/chassi" className="group mt-10 inline-flex items-center gap-2 text-bone font-medium hover:text-mint transition-colors">
          O que vem em todo sistema CORE
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>
    </section>
  );
}
