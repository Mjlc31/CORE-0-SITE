import { ChangeEvent, FormEvent, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Field, fieldClass, WHATSAPP_PATTERN } from '../components/Field';
import { newLeadId, sendLead, whatsappLink } from '../lib/lead';

const CONTATO_INICIAL = { nome: '', cargo: '', empresa: '', whatsapp: '', instagramSite: '' };

const CARGOS = ['Dono/Sócio', 'Diretor/C-Level', 'Gerente', 'Operacional'];

// Os ids A–D alimentam a pontuação em getResultType: ao mudar o sentido de uma opção, revise os pesos.
const QUESTIONS = [
  {
    field: 'q1Faturamento',
    title: 'Quanto sua empresa fatura por mês, em média?',
    subtitle: 'Serve para indicar um sistema do tamanho certo, não maior.',
    options: { A: 'Abaixo de R$ 50 mil', B: 'De R$ 50 mil a R$ 200 mil', C: 'De R$ 200 mil a R$ 1 milhão', D: 'Acima de R$ 1 milhão' },
  },
  {
    field: 'q2Equipe',
    title: 'Quantas pessoas trabalham na operação?',
    subtitle: 'Conte escritório e campo.',
    options: { A: '1 a 5 pessoas', B: '6 a 20 pessoas', C: '21 a 50 pessoas', D: 'Mais de 50 pessoas' },
  },
  {
    field: 'q3Controle',
    title: 'Como você controla vendas, entregas e caixa hoje?',
    subtitle: 'Escolha o que mais se parece com o seu dia a dia.',
    options: {
      A: 'Papel, anotações e mensagens no WhatsApp',
      B: 'Várias planilhas, que quebram com frequência',
      C: 'Vários sistemas que não conversam entre si',
      D: 'Um ERP que a equipe não usa direito',
    },
  },
  {
    field: 'q4Gargalo',
    title: 'O que mais custa tempo ou dinheiro hoje?',
    subtitle: 'Se for mais de um, escolha o que dói primeiro.',
    options: {
      A: 'Informação que se perde e perdas que ninguém mede',
      B: 'Relatório que demora dias para ficar pronto',
      C: 'Gente redigitando a mesma informação',
      D: 'Registros com falha e risco jurídico',
    },
  },
  {
    field: 'q5Objetivo',
    title: 'O que você quer resolver nos próximos 6 meses?',
    subtitle: 'Última pergunta.',
    options: {
      A: 'Crescer e pegar projetos maiores',
      B: 'Organizar a casa, cortar custo e melhorar a margem',
      C: 'Passar uma imagem mais profissional para vender melhor',
    },
  },
] as const;

type QuestionField = (typeof QUESTIONS)[number]['field'];
type Answers = Partial<Record<QuestionField, string>>;
type ResultType = 'alerta' | 'frankenstein' | 'posicionamento';

const RESULTS: Record<ResultType, { name: string; title: string; text: string; next: string; cta: string }> = {
  alerta: {
    name: 'Controle abaixo da operação',
    title: 'Sua operação cresceu mais que o controle.',
    text: 'Pelas suas respostas, o volume de trabalho já passou do que o controle atual aguenta. Contratar mais gente para preencher planilha aumenta o custo sem resolver a causa.',
    next: 'O caminho é escolher o ponto que mais dói e colocar um primeiro módulo no ar ali, antes de mexer no resto.',
    cta: 'Conversar sobre o diagnóstico',
  },
  frankenstein: {
    name: 'Efeito Frankenstein',
    title: 'Sua operação vive o Efeito Frankenstein.',
    text: 'Pelas suas respostas, as ferramentas existem, mas o trabalho de ligar uma na outra sobra para a equipe. É aí que entram o retrabalho e o relatório em que ninguém confia.',
    next: 'O caminho é juntar os dados num núcleo só, começando pela ligação que hoje consome mais horas.',
    cta: 'Conversar sobre o diagnóstico',
  },
  posicionamento: {
    name: 'Posicionamento antes de sistema',
    title: 'Um sistema próprio ainda não é a sua prioridade.',
    text: 'Pelas suas respostas, o tamanho atual da operação não justifica esse investimento agora. O ganho mais próximo está em como a sua empresa se apresenta e vende.',
    next: 'O caminho é arrumar site e marca primeiro, e voltar ao sistema quando o volume pedir.',
    cta: 'Conversar sobre site e marca',
  },
};

function getResultType(data: Answers): ResultType {
  const scores: Record<ResultType, number> = { alerta: 0, frankenstein: 0, posicionamento: 0 };

  if (data.q1Faturamento === 'A') scores.posicionamento += 2;
  if (data.q1Faturamento === 'B') { scores.posicionamento += 1; scores.frankenstein += 1; scores.alerta += 1; }
  if (data.q1Faturamento === 'C') { scores.frankenstein += 2; scores.alerta += 2; }
  if (data.q1Faturamento === 'D') { scores.frankenstein += 2; scores.alerta += 3; }

  if (data.q2Equipe === 'A') scores.posicionamento += 2;
  if (data.q2Equipe === 'B') { scores.posicionamento += 1; scores.frankenstein += 2; scores.alerta += 1; }
  if (data.q2Equipe === 'C') { scores.frankenstein += 1; scores.alerta += 2; }
  if (data.q2Equipe === 'D') { scores.frankenstein += 1; scores.alerta += 3; }

  if (data.q3Controle === 'A') { scores.posicionamento += 1; scores.alerta += 3; }
  if (data.q3Controle === 'B') { scores.posicionamento += 1; scores.frankenstein += 1; scores.alerta += 2; }
  if (data.q3Controle === 'C') { scores.frankenstein += 3; scores.alerta += 1; }
  if (data.q3Controle === 'D') { scores.frankenstein += 3; scores.alerta += 1; }

  if (data.q4Gargalo === 'A') { scores.posicionamento += 1; scores.frankenstein += 1; scores.alerta += 2; }
  if (data.q4Gargalo === 'B') { scores.frankenstein += 2; scores.alerta += 2; }
  if (data.q4Gargalo === 'C') { scores.posicionamento += 1; scores.frankenstein += 3; scores.alerta += 1; }
  if (data.q4Gargalo === 'D') { scores.frankenstein += 1; scores.alerta += 3; }

  if (data.q5Objetivo === 'A') { scores.posicionamento += 1; scores.frankenstein += 1; scores.alerta += 2; }
  if (data.q5Objetivo === 'B') { scores.frankenstein += 3; scores.alerta += 1; }
  if (data.q5Objetivo === 'C') scores.posicionamento += 3;

  // Empate: vence a primeira da ordem alerta, frankenstein, posicionamento.
  return (Object.keys(scores) as ResultType[]).reduce((best, key) => (scores[key] > scores[best] ? key : best));
}

const answerLabel = (q: (typeof QUESTIONS)[number], answers: Answers) =>
  (q.options as Record<string, string>)[answers[q.field] ?? ''] ?? '';

export function Diagnostico() {
  const [step, setStep] = useState(0); // 0 = contato, 1–5 = perguntas, 6 = resultado
  const [contato, setContato] = useState(CONTATO_INICIAL);
  const [answers, setAnswers] = useState<Answers>({});
  const [id] = useState(newLeadId);
  const headingRef = useRef<HTMLHeadingElement>(null);

  // Leva teclado e leitor de tela ao título da nova etapa.
  useEffect(() => {
    if (step === 0) return;
    window.scrollTo(0, 0);
    headingRef.current?.focus({ preventScroll: true });
  }, [step]);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setContato({ ...contato, [e.target.name]: e.target.value });

  const start = (e: FormEvent) => {
    e.preventDefault();
    void sendLead('lead_capturado', { id, ...contato });
    setStep(1);
  };

  const answer = (field: QuestionField, option: string) => {
    const next = { ...answers, [field]: option };
    setAnswers(next);
    setStep(step + 1);
    if (step < QUESTIONS.length) return;
    void sendLead('diagnostico_concluido', {
      id,
      ...contato,
      ...Object.fromEntries(QUESTIONS.map((q) => [q.field, answerLabel(q, next)])),
      resultado: RESULTS[getResultType(next)].name,
    });
  };

  const question = QUESTIONS[step - 1];
  const result = step > QUESTIONS.length ? RESULTS[getResultType(answers)] : null;

  return (
    <div className="flex-1 flex flex-col justify-center px-4 pt-28 md:pt-36 pb-16">
      <div key={step} className="w-full max-w-3xl mx-auto animate-fade-in">
        {step === 0 && (
          <>
            <p className="meta mb-6">Diagnóstico gratuito · 5 perguntas</p>
            <h1 className="font-display font-semibold tracking-[-0.02em] text-4xl md:text-6xl leading-[1.05]">
              Onde a sua operação <span className="text-emerald">perde tempo e dinheiro?</span>
            </h1>
            <p className="mt-6 text-ash text-lg leading-relaxed max-w-xl">
              Responda 5 perguntas e veja na hora uma leitura do seu cenário, com o próximo passo que faz sentido.
            </p>

            <form onSubmit={start} className="mt-10 rounded-[20px] border border-hairline bg-carbon p-6 md:p-8 grid gap-5 md:grid-cols-2">
              <Field label="Nome" name="nome" required autoComplete="name" value={contato.nome} onChange={handleChange} />
              <div>
                <label htmlFor="cargo" className="block text-sm font-medium text-ash mb-2">Cargo</label>
                <select id="cargo" name="cargo" required value={contato.cargo} onChange={handleChange} className={fieldClass}>
                  <option value="">Selecione</option>
                  {CARGOS.map((c) => <option key={c}>{c}</option>)}
                </select>
              </div>
              <Field label="Empresa" name="empresa" required autoComplete="organization" value={contato.empresa} onChange={handleChange} />
              <Field label="WhatsApp com DDD" name="whatsapp" type="tel" required pattern={WHATSAPP_PATTERN} title="Informe o DDD e o número" autoComplete="tel" placeholder="(82) 90000-0000" value={contato.whatsapp} onChange={handleChange} />
              <div className="md:col-span-2">
                <Field label="Instagram ou site (opcional)" name="instagramSite" placeholder="@suaempresa" value={contato.instagramSite} onChange={handleChange} />
              </div>
              <div className="md:col-span-2 flex flex-col gap-4 pt-2">
                <button type="submit" className="inline-flex items-center justify-center gap-2 h-14 px-7 rounded-full bg-emerald text-on-emerald font-medium hover:bg-emerald-deep hover:text-bone transition-colors">
                  Começar o diagnóstico <ArrowRight className="w-4 h-4" aria-hidden />
                </button>
                <p className="text-sm text-faint">Usamos seus dados para entrar em contato sobre este diagnóstico.</p>
              </div>
            </form>
          </>
        )}

        {question && (
          <>
            <p className="meta">Pergunta {step} de {QUESTIONS.length}</p>
            <div className="mt-4 mb-10 flex gap-2" aria-hidden>
              {QUESTIONS.map((q, i) => <div key={q.field} className={`h-1 flex-1 rounded-full ${i < step ? 'bg-emerald' : 'bg-graphite'}`} />)}
            </div>
            <h1 ref={headingRef} tabIndex={-1} className="font-display font-semibold tracking-tight text-3xl md:text-4xl leading-tight outline-none">{question.title}</h1>
            <p className="mt-3 text-ash text-lg">{question.subtitle}</p>

            <div className="mt-8 flex flex-col gap-3">
              {Object.entries(question.options).map(([id, label]) => {
                const selected = answers[question.field] === id;
                return (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={selected}
                    // Ignora o 2º clique de um duplo clique, que cairia na pergunta seguinte.
                    onClick={(e) => { if (e.detail < 2) answer(question.field, id); }}
                    className={`flex items-center gap-5 rounded-[10px] border p-5 text-left text-lg transition-colors ${selected ? 'border-emerald bg-emerald-subtle' : 'border-hairline bg-carbon hover:border-faint hover:bg-graphite'}`}
                  >
                    <span className="meta" aria-hidden>{id}</span>
                    {label}
                  </button>
                );
              })}
            </div>

            <button type="button" onClick={() => setStep(step - 1)} className="mt-8 inline-flex items-center gap-2 py-2 text-ash hover:text-bone transition-colors">
              <ArrowLeft className="w-4 h-4" aria-hidden /> Voltar
            </button>
          </>
        )}

        {result && (
          <>
            <p className="meta mb-6">Resultado · {result.name}</p>
            <h1 ref={headingRef} tabIndex={-1} className="font-display font-semibold tracking-[-0.02em] text-4xl md:text-5xl leading-[1.08] outline-none">{result.title}</h1>
            <p className="mt-6 text-ash text-lg leading-relaxed">{result.text}</p>
            <p className="mt-4 text-bone text-lg leading-relaxed">{result.next}</p>

            <dl className="mt-10 rounded-[20px] border border-hairline bg-carbon p-6 grid gap-6 md:grid-cols-2">
              <div><dt className="meta">Como você controla hoje</dt><dd className="mt-2">{answerLabel(QUESTIONS[2], answers)}</dd></div>
              <div><dt className="meta">O que mais custa</dt><dd className="mt-2">{answerLabel(QUESTIONS[3], answers)}</dd></div>
            </dl>

            <a
              href={whatsappLink([
                `Olá, sou ${contato.nome}, da ${contato.empresa}. Fiz o diagnóstico no site.`,
                `Resultado: ${result.name}`,
                ...QUESTIONS.map((q) => `- ${q.title} ${answerLabel(q, answers)}`),
              ].join('\n'))}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-10 inline-flex items-center justify-center gap-2 h-14 px-7 rounded-full bg-emerald text-on-emerald font-medium hover:bg-emerald-deep hover:text-bone transition-colors"
            >
              {result.cta} <ArrowRight className="w-4 h-4" aria-hidden />
            </a>
            <p className="mt-4 text-sm text-faint">Abre o WhatsApp com as suas respostas já escritas. Você revisa antes de enviar.</p>
          </>
        )}
      </div>
    </div>
  );
}
