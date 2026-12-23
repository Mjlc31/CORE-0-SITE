import { test, expect, type Page } from '@playwright/test';

const WEBHOOK = '**/__lead';

async function preencherContato(page: Page) {
  await page.getByLabel('Nome', { exact: true }).fill('Ana Teste');
  await page.getByLabel('Empresa').fill('Empresa Teste');
  await page.getByLabel('WhatsApp com DDD').fill('(82) 90000-0000');
}

async function responder(page: Page, opcoes: string[]) {
  for (const [i, opcao] of opcoes.entries()) {
    await expect(page.getByText(`Pergunta ${i + 1} de 5`)).toBeVisible();
    await page.getByRole('button', { name: opcao }).click();
  }
}

test('diagnóstico envia contato e respostas, e leva o resultado ao WhatsApp', async ({ page }) => {
  const leads: Record<string, string>[] = [];
  await page.route(WEBHOOK, (route) => {
    leads.push(route.request().postDataJSON());
    return route.fulfill({ json: { ok: true } });
  });

  await page.goto('/diagnostico');
  await preencherContato(page);
  await page.getByLabel('Cargo').selectOption('Gerente');
  await page.getByRole('button', { name: 'Começar o diagnóstico' }).click();
  await responder(page, ['De R$ 200 mil', '6 a 20', 'Vários sistemas', 'redigitando', 'Organizar a casa']);

  await expect(page.getByRole('heading', { name: 'Efeito Frankenstein' })).toBeVisible();
  const href = await page.getByRole('link', { name: 'Conversar sobre o diagnóstico' }).getAttribute('href');
  expect(decodeURIComponent(href!)).toContain('Vários sistemas que não conversam entre si');

  await expect.poll(() => leads.map((l) => l.tipo)).toEqual(['lead_capturado', 'diagnostico_concluido']);
  expect(leads[0].id).toBeTruthy();
  expect(leads[1].id).toBe(leads[0].id);
  expect(leads[1]).toMatchObject({ nome: 'Ana Teste', resultado: 'Efeito Frankenstein', q2Equipe: '6 a 20 pessoas' });
});

test('diagnóstico: pontuação chega aos outros dois resultados', async ({ page }) => {
  await page.route(WEBHOOK, (route) => route.fulfill({ json: { ok: true } }));
  const casos = [
    { respostas: ['Acima de R$ 1 milhão', 'Mais de 50', 'Papel', 'risco jurídico', 'Crescer'], titulo: 'cresceu mais que o controle' },
    { respostas: ['Abaixo de R$ 50 mil', '1 a 5 pessoas', 'Papel', 'Informação que se perde', 'imagem mais profissional'], titulo: 'ainda não é a sua prioridade' },
  ];
  for (const { respostas, titulo } of casos) {
    await page.goto('/diagnostico');
    await preencherContato(page);
    await page.getByLabel('Cargo').selectOption('Gerente');
    await page.getByRole('button', { name: 'Começar o diagnóstico' }).click();
    await responder(page, respostas);
    await expect(page.getByRole('heading', { name: titulo })).toBeVisible();
  }
});

test('duplo clique não responde a pergunta seguinte', async ({ page }) => {
  await page.route(WEBHOOK, (route) => route.fulfill({ json: { ok: true } }));
  await page.goto('/diagnostico');
  await preencherContato(page);
  await page.getByLabel('Cargo').selectOption('Gerente');
  await page.getByRole('button', { name: 'Começar o diagnóstico' }).click();
  const box = (await page.getByRole('button', { name: 'a R$ 200 mil' }).boundingBox())!;
  await page.mouse.dblclick(box.x + 40, box.y + box.height / 2);
  await expect(page.getByText('Pergunta 2 de 5')).toBeVisible();
});

test('auditoria só libera o checklist quando o lead foi registrado', async ({ page }) => {
  // O Apps Script devolve 200 mesmo quando não grava.
  let ok = false;
  await page.route(WEBHOOK, (route) => route.fulfill({ json: { ok } }));

  await page.goto('/auditoria');
  await preencherContato(page);
  await page.getByLabel('E-mail').fill('ana@example.com');
  await page.getByLabel('Gasto alto').check();
  await page.getByRole('button', { name: 'Ver o checklist' }).click();
  await expect(page.getByRole('alert')).toContainText('peça pelo WhatsApp');

  ok = true;
  await page.getByRole('button', { name: 'Ver o checklist' }).click();
  await expect(page.getByRole('heading', { name: '10 perguntas' })).toBeVisible();
  await expect(page.getByText('Sim · Não')).toHaveCount(10);
});

test('endereço inexistente mostra 404 com volta ao início e título próprio', async ({ page }) => {
  await page.goto('/nao-existe');
  await expect(page.getByRole('heading', { name: 'Esta página não existe.' })).toBeVisible();
  await expect(page).toHaveTitle('Página não encontrada — CORE');
  await page.getByRole('link', { name: 'Voltar ao início' }).click();
  await expect(page).toHaveTitle('CORE — O cérebro operacional da sua empresa');
});
