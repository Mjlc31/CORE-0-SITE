import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

// Método CORE: substitui prova social enquanto não há cases reais publicáveis.
const steps = [
  {
    number: '01',
    title: 'Diagnóstico',
    kpiLabel: 'Custo',
    kpi: 'Gratuito',
    desc: 'Mapeamos suas ferramentas, planilhas e onde o retrabalho custa horas e reais. Você sai com o mapa, contratando ou não.',
  },
  {
    number: '02',
    title: 'Módulo piloto',
    kpiLabel: 'Prazo',
    kpi: '4 semanas',
    desc: 'Escolhemos o ponto que mais dói e colocamos o primeiro módulo no ar, rodando com os dados reais da sua operação.',
  },
  {
    number: '03',
    title: 'Validação',
    kpiLabel: 'Decisão',
    kpi: 'Sua',
    desc: 'Seu time usa no dia a dia. Você vê funcionando antes de pagar o resto do projeto.',
  },
  {
    number: '04',
    title: 'Company Brain',
    kpiLabel: 'Expansão',
    kpi: 'Módulo a módulo',
    desc: 'Os próximos módulos entram no mesmo núcleo: dados, processos e decisões num lugar só. Código, dados e regras são seus.',
  },
];

export function ProcessSteps() {
  return (
    <section className="py-20 md:py-32 border-t border-hairline">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex justify-between meta mb-10">
          <span>CR—020 · Método</span>
          <span className="hidden sm:inline">4 etapas</span>
        </div>

        <div className="grid gap-8 lg:grid-cols-2 lg:items-end mb-12 md:mb-16">
          <h2 className="font-display font-semibold tracking-tight text-4xl md:text-6xl leading-[1.05]">
            Você vê <span className="text-emerald">funcionando</span> antes de pagar o resto.
          </h2>
          <p className="text-ash text-lg leading-relaxed max-w-xl">
            Sem projeto de um ano nem escopo infinito. Começamos por um módulo, provamos na sua operação e só então expandimos.
          </p>
        </div>

        <ol className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {steps.map((step, i) => (
            <motion.li
              key={step.number}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col rounded-[20px] border border-hairline bg-carbon p-6"
            >
              <span className="meta">{step.number}</span>
              <h3 className="font-display font-semibold text-xl mt-6">{step.title}</h3>
              <div className="mt-6 pt-6 border-t border-hairline">
                <p className="meta">{step.kpiLabel}</p>
                <p className="font-display font-semibold text-3xl text-mint mt-1">{step.kpi}</p>
              </div>
              <p className="text-ash text-[15px] leading-[22px] mt-6">{step.desc}</p>
            </motion.li>
          ))}
        </ol>

        <Link to="/diagnostico" className="group mt-10 inline-flex items-center gap-2 text-bone font-medium hover:text-mint transition-colors">
          Começar pelo diagnóstico
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>
    </section>
  );
}
