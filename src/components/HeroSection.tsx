import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, AlertTriangle } from 'lucide-react';

// Painel ilustrativo no padrão "09 — Aplicação em produto" do brand book.
function OperationPanel() {
  const bars = [38, 52, 46, 61, 58, 72, 80];
  return (
    <div className="rounded-[20px] border border-hairline bg-carbon p-5 md:p-6">
      <div className="flex items-center justify-between pb-4 border-b border-hairline">
        <span className="font-display font-semibold">Painel da operação</span>
        <span className="meta">Dados ilustrativos</span>
      </div>

      <div className="grid grid-cols-2 gap-3 py-5">
        {[['Pedidos hoje', '128'], ['Margem do mês', '23%']].map(([label, value]) => (
          <div key={label} className="rounded-[10px] bg-graphite p-4">
            <p className="meta">{label}</p>
            <p className="font-display font-semibold text-3xl text-mint mt-1">{value}</p>
          </div>
        ))}
      </div>

      <p className="meta mb-3">Entregas por semana</p>
      <div className="flex items-end gap-2 h-24" aria-hidden>
        {bars.map((h, i) => (
          <div key={i} className={`flex-1 rounded-t-[4px] ${i === bars.length - 1 ? 'bg-emerald' : 'bg-graphite'}`} style={{ height: `${h}%` }} />
        ))}
      </div>

      <ul className="mt-5 flex flex-col gap-2">
        <li className="flex items-start gap-3 rounded-[10px] bg-graphite p-3">
          <CheckCircle2 className="w-4 h-4 text-emerald mt-0.5 shrink-0" />
          <div className="flex-1 text-sm"><p className="text-bone">Orçamento aprovado</p><p className="text-ash">Obra Ponta Verde · etapa 3 liberada</p></div>
          <span className="meta">agora</span>
        </li>
        <li className="flex items-start gap-3 rounded-[10px] bg-graphite p-3">
          <AlertTriangle className="w-4 h-4 text-[#FBBF24] mt-0.5 shrink-0" />
          <div className="flex-1 text-sm"><p className="text-bone">Estoque abaixo do mínimo</p><p className="text-ash">Cimento CP-II · 3 dias de cobertura</p></div>
          <span className="meta">12 min</span>
        </li>
      </ul>
    </div>
  );
}

export function HeroSection() {
  const fade = (delay: number) => ({
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <section className="relative overflow-hidden pt-28 md:pt-36 pb-20 md:pb-28">
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" aria-hidden />

      <div className="container mx-auto px-4 md:px-6 relative">
        <div className="flex justify-between meta mb-10 md:mb-14">
          <span>CR—001 · Company Brain</span>
          <span className="hidden sm:inline">Operação · IA</span>
        </div>

        <div className="grid gap-14 lg:grid-cols-[1.15fr_1fr] lg:items-center">
          <div>
            <motion.h1 {...fade(0)} className="font-display font-semibold tracking-[-0.03em] text-[2.75rem] leading-[1.02] sm:text-6xl md:text-7xl xl:text-[5.5rem]">
              O cérebro operacional da sua <span className="text-emerald">empresa.</span>
            </motion.h1>

            <motion.p {...fade(0.1)} className="mt-6 text-lg md:text-xl text-ash max-w-xl leading-relaxed">
              Sistemas próprios, nativos em IA, para quem cansou de operar no improviso. Dados, processos e decisões num lugar só — e o sistema é seu.
            </motion.p>

            <motion.div {...fade(0.2)} className="mt-10 flex flex-col sm:flex-row gap-3">
              <Link to="/diagnostico" className="group inline-flex items-center justify-center gap-2 h-14 px-7 rounded-full bg-emerald text-on-emerald font-medium hover:bg-emerald-deep hover:text-bone transition-colors">
                Agendar diagnóstico gratuito
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link to="/manifesto" className="inline-flex items-center justify-center h-14 px-7 rounded-full border border-hairline text-bone font-medium hover:bg-graphite transition-colors">
                Como trabalhamos
              </Link>
            </motion.div>

            <motion.p {...fade(0.3)} className="mt-8 meta">Integrar · Automatizar · Escalar</motion.p>
          </div>

          <motion.div {...fade(0.2)}>
            <OperationPanel />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
