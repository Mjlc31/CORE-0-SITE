import { ChangeEvent, FormEvent, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Printer } from 'lucide-react';
import { Field, WHATSAPP_PATTERN } from '../components/Field';
import { newLeadId, sendLead, whatsappLink } from '../lib/lead';

const DESAFIOS = [
  'Um sistema antigo ou lento que atrasa a equipe',
  'Tarefas repetidas que poderiam ser automáticas',
  'Um processo que precisa de um sistema que não existe pronto',
  'Gasto alto com licenças de vários sistemas',
];

const CHECKLIST = [
  {
    title: 'Dados',
    questions: [
      'Você sabe a margem deste mês sem esperar o fechamento?',
      'Cada informação é digitada uma única vez?',
      'Duas pessoas que buscam o mesmo número encontram o mesmo valor?',
    ],
  },
  {
    title: 'Processos',
    questions: [
      'Se a pessoa que mais conhece a operação sair de férias, tudo continua rodando?',
      'Dá para ver quem aprovou cada compra, desconto ou mudança?',
      'Os atrasos aparecem antes de o cliente reclamar?',
    ],
  },
  {
    title: 'Ferramentas',
    questions: [
      'Você sabe quanto paga por mês somando todas as licenças?',
      'Se trocar de fornecedor, consegue levar seus dados embora?',
    ],
  },
  {
    title: 'Automação e IA',
    questions: [
      'Você sabe quantas horas por semana vão para tarefas repetidas?',
      'Essas tarefas seguem uma regra clara, que dá para escrever em uma frase?',
    ],
  },
];

const FORM_INICIAL = { nome: '', whatsapp: '', email: '', empresa: '', desafio: '' };

export function Auditoria() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [form, setForm] = useState(FORM_INICIAL);
  const [id] = useState(newLeadId);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (status !== 'success') return;
    window.scrollTo(0, 0);
    headingRef.current?.focus({ preventScroll: true });
  }, [status]);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setStatus((await sendLead('auditoria', { id, ...form })) ? 'success' : 'error');
  };

  if (status === 'success') {
    return (
      <div className="container mx-auto max-w-4xl px-4 md:px-6 pt-28 md:pt-36 pb-16 animate-fade-in">
        <p className="meta mb-6">Checklist · Auditoria da operação</p>
        <h1 ref={headingRef} tabIndex={-1} className="font-display font-semibold tracking-[-0.02em] text-4xl md:text-5xl leading-[1.08] outline-none">
          10 perguntas para auditar a sua operação
        </h1>
        <p className="mt-6 text-ash text-lg leading-relaxed max-w-2xl">
          Responda sim ou não, de preferência com quem está na operação todo dia. Cada “não” é um ponto que hoje depende de improviso.
        </p>

        <ol className="mt-12 flex flex-col gap-4">
          {CHECKLIST.map(({ title, questions }) => (
            <li key={title} className="rounded-[20px] border border-hairline bg-carbon p-6 md:p-8 break-inside-avoid">
              <h2 className="font-display font-semibold text-xl">{title}</h2>
              <ul className="mt-4 divide-y divide-hairline">
                {questions.map((q) => (
                  <li key={q} className="flex items-baseline justify-between gap-6 py-4">
                    <span className="leading-relaxed">{q}</span>
                    <span className="meta shrink-0">Sim · Não</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        <p className="mt-10 text-lg leading-relaxed max-w-2xl">
          Por onde começar: entre os “não”, escolha o que consome mais horas por semana. É ele que paga a mudança primeiro.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row gap-3 print:hidden">
          <Link to="/diagnostico" className="inline-flex items-center justify-center gap-2 h-14 px-7 rounded-full bg-emerald text-on-emerald font-medium hover:bg-emerald-deep hover:text-bone transition-colors">
            Fazer o diagnóstico gratuito <ArrowRight className="w-4 h-4" aria-hidden />
          </Link>
          <button type="button" onClick={() => window.print()} className="inline-flex items-center justify-center gap-2 h-14 px-7 rounded-full border border-hairline font-medium hover:bg-graphite transition-colors">
            <Printer className="w-4 h-4" aria-hidden /> Imprimir ou salvar em PDF
          </button>
        </div>
      </div>
    );
  }

  const loading = status === 'loading';

  return (
    <div className="container mx-auto px-4 md:px-6 pt-28 md:pt-36 pb-16 grid gap-12 lg:grid-cols-2 lg:gap-20 lg:items-center flex-1">
      <div>
        <p className="meta mb-6">Checklist gratuito · 10 perguntas</p>
        <h1 className="font-display font-semibold tracking-[-0.02em] text-4xl md:text-6xl leading-[1.05]">
          Descubra onde a sua operação <span className="text-emerald">depende de improviso.</span>
        </h1>
        <p className="mt-6 text-ash text-lg leading-relaxed max-w-xl">
          Um checklist de sim ou não para responder com a sua equipe antes de contratar, trocar ou construir qualquer sistema.
        </p>
        <ul className="mt-10 border-y border-hairline divide-y divide-hairline">
          {CHECKLIST.map(({ title, questions }) => (
            <li key={title} className="flex items-baseline justify-between py-4">
              <span className="font-display font-semibold text-lg">{title}</span>
              <span className="meta">{questions.length} perguntas</span>
            </li>
          ))}
        </ul>
      </div>

      <form onSubmit={handleSubmit} className="rounded-[20px] border border-hairline bg-carbon p-6 md:p-8">
        <h2 className="font-display font-semibold text-2xl">Receba o checklist</h2>
        <p className="mt-2 text-ash">Ele abre nesta página assim que você enviar.</p>

        <fieldset disabled={loading} className="mt-8 grid gap-5 md:grid-cols-2">
          <Field label="Nome" name="nome" required autoComplete="name" value={form.nome} onChange={handleChange} />
          <Field label="Empresa" name="empresa" required autoComplete="organization" value={form.empresa} onChange={handleChange} />
          <Field label="WhatsApp com DDD" name="whatsapp" type="tel" required pattern={WHATSAPP_PATTERN} title="Informe o DDD e o número" autoComplete="tel" placeholder="(82) 90000-0000" value={form.whatsapp} onChange={handleChange} />
          <Field label="E-mail" name="email" type="email" required autoComplete="email" placeholder="voce@empresa.com.br" value={form.email} onChange={handleChange} />

          <fieldset className="md:col-span-2">
            <legend className="text-sm font-medium text-ash mb-3">O que mais pesa hoje?</legend>
            <div className="flex flex-col gap-2">
              {DESAFIOS.map((d) => (
                <label key={d} className="flex items-center gap-3 rounded-[10px] border border-hairline p-4 cursor-pointer transition-colors hover:bg-graphite has-checked:border-emerald has-checked:bg-emerald-subtle">
                  <input type="radio" name="desafio" value={d} required checked={form.desafio === d} onChange={handleChange} className="accent-emerald" />
                  {d}
                </label>
              ))}
            </div>
          </fieldset>

          <div className="md:col-span-2 flex flex-col gap-4">
            <button type="submit" className="h-14 px-7 rounded-full bg-emerald text-on-emerald font-medium hover:bg-emerald-deep hover:text-bone transition-colors disabled:opacity-60">
              {loading ? 'Enviando…' : 'Ver o checklist'}
            </button>
            {status === 'error' && (
              <p role="alert" className="rounded-[10px] border border-hairline bg-graphite p-4 text-sm leading-relaxed">
                Não conseguimos registrar seu pedido agora. Tente de novo ou{' '}
                <a
                  href={whatsappLink(`Olá, sou ${form.nome}, da ${form.empresa}. Quero receber o checklist de auditoria. O que mais pesa hoje: ${form.desafio}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-mint underline underline-offset-4"
                >
                  peça pelo WhatsApp
                </a>.
              </p>
            )}
            <p className="text-sm text-faint">Usamos seus dados para entrar em contato sobre a sua operação.</p>
          </div>
        </fieldset>
      </form>
    </div>
  );
}
