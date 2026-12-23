import { Link } from 'react-router-dom';
import { PageHeader } from '../components/PageHeader';

const VALUES = [
  ['Precisão', 'Engenharia de verdade, medida em números.'],
  ['Propriedade', 'O sistema é seu. Código, dados e regras.'],
  ['Clareza', 'Falamos de dinheiro e tempo, não de jargão.'],
  ['Calma', 'Operação que roda sem apagar incêndio.'],
];

export function Manifesto() {
  return (
    <section className="pt-32 md:pt-40 pb-20 md:pb-28">
      <div className="container mx-auto px-4 md:px-6">
        <PageHeader
          meta="01 — Ideia de marca · Company Brain"
          title={<>Mais uma ferramenta não resolve. <span className="text-emerald">Um cérebro, sim.</span></>}
          lead="Por que a CORE existe e como pensamos cada sistema que entregamos."
        />

        <div className="grid gap-12 lg:grid-cols-[1fr_1fr]">
          <div className="flex flex-col gap-6 text-lg leading-relaxed text-ash max-w-2xl">
            <p>
              A maioria das empresas cresce empilhando sistemas: um ERP, três planilhas, um CRM que ninguém usa e o WhatsApp segurando tudo. Nós chamamos isso de <strong className="text-bone font-medium">Efeito Frankenstein</strong>.
            </p>
            <p>
              Cada peça resolve um pedaço. Nenhuma conversa com a outra. O resultado é gente boa gastando horas copiando dados de um lugar para outro, e decisões tomadas em cima de números em que ninguém confia.
            </p>
            <p>
              Nós construímos o contrário: um <strong className="text-bone font-medium">sistema operacional próprio</strong>, nativo em IA, que junta dados, processos e decisões num lugar só — e pertence à empresa, não a um fornecedor.
            </p>
          </div>

          <ul className="grid gap-4 sm:grid-cols-2 content-start">
            {VALUES.map(([title, desc]) => (
              <li key={title} className="rounded-[20px] border border-hairline bg-carbon p-6">
                <p className="meta">{title}</p>
                <p className="mt-3 font-display font-semibold text-xl leading-snug">{desc}</p>
              </li>
            ))}
          </ul>
        </div>

        <Link to="/diagnostico" className="mt-16 inline-flex items-center h-12 px-6 rounded-full bg-emerald text-on-emerald font-medium hover:bg-emerald-deep hover:text-bone transition-colors">
          Agendar diagnóstico gratuito
        </Link>
      </div>
    </section>
  );
}
