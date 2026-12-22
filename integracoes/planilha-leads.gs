/**
 * Recebe os leads do site e grava na planilha "CORE — Leads do site".
 * Instalação: na planilha, Extensões > Apps Script, cole este arquivo e salve.
 * Implantar > Nova implantação > App da Web · Executar como: Eu · Quem pode acessar: Qualquer pessoa.
 * A URL que termina em /exec vai em VITE_LEAD_WEBHOOK_URL.
 * Ao mudar o código: Gerenciar implantações > Editar > Nova versão (a URL continua a mesma).
 */
const ABA = 'Leads';

const ETAPAS = {
  lead_capturado: 'Só contato',
  diagnostico_concluido: 'Diagnóstico completo',
  auditoria: 'Checklist',
};

// Campo enviado pelo site -> título da coluna. Data e Etapa vêm antes; a ordem aqui é a ordem na planilha.
const CAMPOS = {
  nome: 'Nome',
  cargo: 'Cargo',
  empresa: 'Empresa',
  whatsapp: 'WhatsApp',
  email: 'E-mail',
  instagramSite: 'Instagram/site',
  q1Faturamento: 'Faturamento',
  q2Equipe: 'Equipe',
  q3Controle: 'Controle hoje',
  q4Gargalo: 'Maior custo',
  q5Objetivo: 'Objetivo 6 meses',
  resultado: 'Resultado',
  desafio: 'Desafio (checklist)',
  id: 'ID',
};

function doPost(e) {
  const trava = LockService.getScriptLock();
  try {
    const lead = JSON.parse(e.postData.contents);
    if (!Object.hasOwn(ETAPAS, lead.tipo) || !lead.id || !lead.nome || !lead.whatsapp) return responder(false);

    trava.waitLock(10000);
    const aba = abrirAba();
    const chaves = Object.keys(CAMPOS);
    // O apóstrofo força texto: impede que um valor começando com "=" ou "+" vire fórmula.
    const valores = chaves.map((c) => (lead[c] ? "'" + String(lead[c]).slice(0, 500) : ''));

    // O mesmo lead (contato e depois respostas) ocupa uma linha só.
    const colunaId = chaves.length + 2;
    const total = aba.getLastRow() - 1;
    const ids = total > 0 ? aba.getRange(2, colunaId, total, 1).getValues() : [];
    const indice = ids.findIndex(([id]) => String(id) === String(lead.id).slice(0, 500));

    if (indice < 0) {
      aba.appendRow([new Date(), ETAPAS[lead.tipo], ...valores]);
    } else if (lead.tipo !== 'lead_capturado') {
      aba.getRange(indice + 2, 2, 1, valores.length + 1).setValues([[ETAPAS[lead.tipo], ...valores]]);
    }
    SpreadsheetApp.flush();
    return responder(true);
  } catch (erro) {
    console.error(erro);
    return responder(false);
  } finally {
    trava.releaseLock();
  }
}

function abrirAba() {
  const planilha = SpreadsheetApp.getActiveSpreadsheet();
  const existente = planilha.getSheetByName(ABA);
  if (existente) return existente;

  const aba = planilha.insertSheet(ABA, 0);
  aba.appendRow(['Data', 'Etapa', ...Object.values(CAMPOS)]);
  aba.setFrozenRows(1);
  aba.getRange('1:1').setFontWeight('bold');
  aba.getRange('A2:A').setNumberFormat('dd/MM/yyyy HH:mm');
  return aba;
}

function responder(ok) {
  return ContentService.createTextOutput(JSON.stringify({ ok })).setMimeType(ContentService.MimeType.JSON);
}
