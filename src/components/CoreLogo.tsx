// Geometria oficial do brand book (03 — Construção): anel hexagonal H/17 + cubo isométrico 5H/8.
// Faces: topo emerald, esquerda emerald-deep, direita mint. Nunca girar, contornar ou sombrear.
const CUBE = (
  <>
    <path d="M800,321.5 L952.1,401.4 L800,481.3 L647.9,401.4 Z" fill="#10B981" stroke="#10B981" strokeWidth="10.2" strokeLinejoin="round" />
    <path d="M638.6,417.6 L783.8,509.4 L790.6,681 L645.4,589.2 Z" fill="#0A7A56" stroke="#0A7A56" strokeWidth="10.2" strokeLinejoin="round" />
    <path d="M816.2,509.4 L961.4,417.6 L954.6,589.2 L809.4,681 Z" fill="#6EE7B7" stroke="#6EE7B7" strokeWidth="10.2" strokeLinejoin="round" />
  </>
);

export function CoreLogo({ className = "", withWordmark = false }: { className?: string; withWordmark?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <svg viewBox="510 168 580 664" role="img" aria-label="CORE" className="h-full w-auto">
        <path d="M800,187.2 L1070.9,343.6 L1070.9,656.4 L800,812.8 L529.1,656.4 L529.1,343.6 Z" fill="none" stroke="var(--color-bone)" strokeWidth="37.4" strokeLinejoin="round" />
        {CUBE}
      </svg>
      {withWordmark && <span className="font-display font-semibold tracking-[-0.01em] text-bone leading-none text-[1.35em]">CORE</span>}
    </span>
  );
}
