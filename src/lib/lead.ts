const WHATSAPP = '5582993236678';

export const whatsappLink = (text?: string) =>
  `https://wa.me/${WHATSAPP}${text ? `?text=${encodeURIComponent(text)}` : ''}`;

// Liga o contato às respostas e evita linha duplicada quando a pessoa tenta de novo.
export const newLeadId = () => `${Date.now()}-${Math.random().toString(36).slice(2)}`;

/** Envia o lead ao webhook. Devolve false se não chegou, para a tela oferecer o WhatsApp em vez de perder o contato. */
export async function sendLead(tipo: string, lead: Record<string, string>): Promise<boolean> {
  const url = import.meta.env.VITE_LEAD_WEBHOOK_URL;
  if (!url) {
    console.warn('VITE_LEAD_WEBHOOK_URL não configurada: lead não enviado.');
    return false;
  }
  try {
    const res = await fetch(url, {
      method: 'POST',
      // text/plain porque o Apps Script não responde ao preflight que application/json exige.
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ tipo, ...lead }),
      keepalive: true,
      signal: AbortSignal.timeout(15000),
    });
    // O Apps Script responde 200 até quando falha; só o corpo diz se gravou.
    return (await res.json()).ok === true;
  } catch {
    console.error('Falha ao enviar lead ao webhook.');
    return false;
  }
}
