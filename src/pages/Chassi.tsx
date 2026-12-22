import { Link } from 'react-router-dom';
import { KeyRound, ShieldCheck, Smartphone, Sparkles, Plug, LineChart } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';

// Base comum de todo sistema CORE, em linguagem de dono (sem jargão técnico, regra de voz da marca).
const FEATURES = [
  { icon: KeyRound, title: 'O sistema é seu', desc: 'Código, dados e regras ficam com a sua empresa. Sem licença por usuário e sem ficar refém de fornecedor.' },
  { icon: Plug, title: 'Conversa com o que já existe', desc: 'WhatsApp, planilhas, ERP e banco: puxamos os dados de onde eles estão em vez de pedir para o time redigitar.' },
  { icon: LineChart, title: 'Números em tempo real', desc: 'Margem, pedidos, estoque e prazos num painel só. Sem montar relatório em oito abas no fim do mês.' },
  { icon: Sparkles, title: 'IA onde economiza tempo', desc: 'Alertas, resumos e tarefas repetitivas feitas pelo sistema. A IA trabalha nos bastidores, não vira mais uma tela.' },
  { icon: Smartphone, title: 'Funciona no celular', desc: 'Equipe de campo, obra ou loja usa no telefone. Quem está no escritório vê a mesma informação na hora.' },
  { icon: ShieldCheck, title: 'Cada um vê o que precisa', desc: 'Permissões por pessoa e por função, histórico de quem mudou o quê e cópias de segurança automáticas.' },
];

export function Chassi() {
  return (
    <section className="pt-32 md:pt-40 pb-20 md:pb-28">
      <div className="container mx-auto px-4 md:px-6">
        <PageHeader
          meta="CR—030 · Chassi"
          title={<>A mesma base em <span className="text-emerald">todo sistema</span> que entregamos.</>}
          lead="Cada operação é diferente, mas o chassi é o mesmo: o que todo sistema CORE já traz antes do primeiro módulo específico do seu negócio."
        />

        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({ icon: Icon, title, desc }) => (
            <li key={title} className="rounded-[20px] border border-hairline bg-carbon p-6">
              <Icon className="w-6 h-6 text-mint" strokeWidth={1.5} aria-hidden />
              <h2 className="mt-6 font-display font-semibold text-xl">{title}</h2>
              <p className="mt-3 text-ash text-[15px] leading-[22px]">{desc}</p>
            </li>
          ))}
        </ul>

        <Link to="/diagnostico" className="mt-16 inline-flex items-center h-12 px-6 rounded-full bg-emerald text-on-emerald font-medium hover:bg-emerald-deep hover:text-bone transition-colors">
          Agendar diagnóstico gratuito
        </Link>
      </div>
    </section>
  );
}
