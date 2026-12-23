import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { test, expect } from '@playwright/test';

// Roda o script da planilha contra uma aba em memória, com as mesmas chamadas do Google.
function carregar() {
  let linhas: unknown[][] | null = null;
  const aba = {
    appendRow: (l: unknown[]) => linhas!.push(l),
    setFrozenRows: () => {},
    getLastRow: () => linhas!.length,
    getRange: (r: number | string, c = 1, n = 1, w = 1) => ({
      setFontWeight: () => {},
      setNumberFormat: () => {},
      // O Sheets guarda "'abc" e devolve "abc".
      getValues: () => linhas!.slice(+r - 1, +r - 1 + n).map((l) => l.slice(c - 1, c - 1 + w).map((v) => String(v).replace(/^'/, ''))),
      setValues: (v: unknown[][]) => v.forEach((l, i) => linhas![+r - 1 + i].splice(c - 1, w, ...l)),
    }),
  };
  const contexto: Record<string, any> = {
    console: { error: () => {} },
    LockService: { getScriptLock: () => ({ waitLock: () => {}, releaseLock: () => {} }) },
    SpreadsheetApp: {
      flush: () => {},
      getActiveSpreadsheet: () => ({ getSheetByName: () => linhas && aba, insertSheet: () => { linhas = []; return aba; } }),
    },
    ContentService: { MimeType: {}, createTextOutput: (t: string) => ({ setMimeType: () => t }) },
  };
  runInNewContext(readFileSync('integracoes/planilha-leads.gs', 'utf8'), contexto);
  const post = (corpo: unknown) =>
    JSON.parse(contexto.doPost({ postData: { contents: typeof corpo === 'string' ? corpo : JSON.stringify(corpo) } })).ok;
  return { post, linhas: () => linhas ?? [] };
}

const contato = { id: 'a1', nome: 'Ana', empresa: 'Empresa Teste', whatsapp: '+55 82 90000-0000' };

test('contato e respostas do mesmo lead ficam em uma linha', () => {
  const { post, linhas } = carregar();
  expect(post({ tipo: 'lead_capturado', ...contato })).toBe(true);
  expect(post({ tipo: 'lead_capturado', ...contato, id: 'b2', nome: 'Bia' })).toBe(true);
  expect(post({ tipo: 'diagnostico_concluido', ...contato, resultado: 'Efeito Frankenstein' })).toBe(true);
  // Contato atrasado não rebaixa um diagnóstico já completo.
  expect(post({ tipo: 'lead_capturado', ...contato })).toBe(true);

  const [titulos, ana, bia] = linhas();
  expect(linhas()).toHaveLength(3);
  expect(ana).toHaveLength(titulos.length);
  expect(ana[titulos.indexOf('Etapa')]).toBe('Diagnóstico completo');
  expect(ana[titulos.indexOf('Resultado')]).toBe("'Efeito Frankenstein");
  expect(bia[titulos.indexOf('Etapa')]).toBe('Só contato');
});

test('valor com fórmula vira texto e entrada inválida é recusada', () => {
  const { post, linhas } = carregar();
  post({ tipo: 'auditoria', ...contato, nome: '=IMPORTXML("http://x")' });
  expect(linhas()[1][2]).toBe(`'=IMPORTXML("http://x")`);
  expect(post('não é json')).toBe(false);
  expect(post({ tipo: 'outro', ...contato })).toBe(false);
  expect(post({ tipo: 'auditoria', id: 'c3' })).toBe(false);
  expect(linhas()).toHaveLength(2);
});
