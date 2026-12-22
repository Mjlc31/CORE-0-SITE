import { Link } from 'react-router-dom';
import { PageHeader } from '../components/PageHeader';

// Exemplos de aplicação, não cases: nada aqui afirma cliente atendido.
const MARKETS = [
  {
    code: 'M—01',
    title: 'Construção e engenharia',
    pain: 'Orçamento numa planilha, compras no WhatsApp, medição no papel.',
    brain: 'Obra, estoque, compras e equipe num painel só. O alerta de material chega antes de a frente parar.',
  },
  {
    code: 'M—02',
    title: 'Energia solar',
    pain: 'Proposta montada à mão, CRM que ninguém atualiza, pós-venda sem histórico.',
    brain: 'Dimensionamento, proposta e acompanhamento ligados. O vendedor fecha mais rápido e o dono enxerga o funil.',
  },
  {
    code: 'M—03',
    title: 'Serviços e distribuição',
    pain: 'Pedido entra por cinco canais e ninguém sabe a margem do mês até fechar o caixa.',
    brain: 'Pedidos, entregas e financeiro no mesmo núcleo. A margem aparece no dia, não no mês seguinte.',
  },
];

export function Mercados() {
  return (
    <section className="pt-32 md:pt-40 pb-20 md:pb-28">
      <div className="container mx-auto px-4 md:px-6">
        <PageHeader
          meta="CR—040 · Mercados"
          title={<>Empresas que cresceram <span className="text-emerald">no improviso.</span></>}
          lead="O setor muda, o padrão se repete: ferramentas que não conversam e gente boa fazendo trabalho de cola. Alguns exemplos do que um Company Brain resolve."
        />

        <ul className="flex flex-col gap-4">
          {MARKETS.map((m) => (
            <li key={m.code} className="grid gap-6 rounded-[20px] border border-hairline bg-carbon p-6 md:p-8 md:grid-cols-[220px_1fr_1fr]">
              <div>
                <p className="meta">{m.code}</p>
                <h2 className="mt-3 font-display font-semibold text-2xl leading-tight">{m.title}</h2>
              </div>
              <div>
                <p className="meta">Hoje</p>
                <p className="mt-2 text-ash leading-relaxed">{m.pain}</p>
              </div>
              <div>
                <p className="meta">Com um Company Brain</p>
                <p className="mt-2 text-bone leading-relaxed">{m.brain}</p>
              </div>
            </li>
          ))}
        </ul>

        <p className="mt-10 text-ash">
          Seu setor não está aqui? O diagnóstico é o mesmo.{' '}
          <Link to="/diagnostico" className="text-bone underline underline-offset-4 decoration-hairline hover:decoration-mint">Agende o seu</Link>.
        </p>
      </div>
    </section>
  );
}
