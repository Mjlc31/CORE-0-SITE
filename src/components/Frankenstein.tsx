// A dor da marca: o Efeito Frankenstein (5–10 ferramentas + Excel + papel + WhatsApp).
const TOOLS = ['ERP', 'Planilha de custos', 'Planilha de estoque', 'CRM', 'WhatsApp', 'Papel', 'E-mail'];

const COSTS = [
  ['Retrabalho', 'Seu gerente abre 8 abas para montar um relatório. Isso é tempo pago para copiar dado.'],
  ['Decisão no escuro', 'Margem, estoque e prazo só aparecem quando alguém fecha a planilha. Às vezes, tarde demais.'],
  ['Dependência de pessoas', 'O processo vive na cabeça de quem faz. Se essa pessoa sai, a operação trava.'],
];

export function Frankenstein() {
  return (
    <section className="py-20 md:py-32 border-t border-hairline">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex justify-between meta mb-10">
          <span>CR—014 · Efeito Frankenstein</span>
          <span className="hidden sm:inline">O problema</span>
        </div>

        <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
          <div>
            <h2 className="font-display font-semibold tracking-tight text-4xl md:text-6xl leading-[1.05]">
              Sua empresa roda com 7 ferramentas. <span className="text-emerald">Nenhuma conversa com a outra.</span>
            </h2>
            <ul className="mt-10 flex flex-wrap gap-2" aria-label="Ferramentas típicas">
              {TOOLS.map((t) => (
                <li key={t} className="rounded-full border border-hairline px-4 py-2 text-sm text-ash">{t}</li>
              ))}
            </ul>
          </div>

          <ul className="flex flex-col divide-y divide-hairline border-y border-hairline">
            {COSTS.map(([title, desc], i) => (
              <li key={title} className="grid grid-cols-[48px_1fr] gap-4 py-6">
                <span className="meta pt-1">0{i + 1}</span>
                <div>
                  <h3 className="font-display font-semibold text-xl">{title}</h3>
                  <p className="mt-2 text-ash leading-relaxed">{desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
