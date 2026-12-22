/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Layout } from './components/Layout';
import { CleanLayout } from './components/CleanLayout';
import { Home } from './pages/Home';
import { Manifesto } from './pages/Manifesto';
import { Chassi } from './pages/Chassi';
import { Mercados } from './pages/Mercados';
import { Auditoria } from './pages/Auditoria';
import { Diagnostico } from './pages/Diagnostico';
import { PageHeader } from './components/PageHeader';

// Título da aba por rota: cada página aparece com nome próprio no Google e no histórico.
const TITLES: Record<string, string> = {
  '/': 'CORE — O cérebro operacional da sua empresa',
  '/manifesto': 'Manifesto — CORE',
  '/chassi': 'Chassi — CORE',
  '/mercados': 'Mercados — CORE',
  '/auditoria': 'Checklist da operação — CORE',
  '/diagnostico': 'Diagnóstico gratuito — CORE',
};

function RouteTitle() {
  const { pathname } = useLocation();
  useEffect(() => { document.title = TITLES[pathname] ?? 'Página não encontrada — CORE'; }, [pathname]);
  return null;
}

function NotFound() {
  return (
    <section className="container mx-auto px-4 md:px-6 pt-32 pb-24">
      <PageHeader meta="ERRO 404" title="Esta página não existe." lead="O endereço pode ter mudado. Volte ao início ou faça o diagnóstico da sua operação." />
      <Link to="/" className="inline-flex items-center h-12 px-6 rounded-full bg-emerald text-on-emerald font-medium hover:bg-emerald-deep hover:text-bone transition-colors">Voltar ao início</Link>
    </section>
  );
}

export default function App() {
  return (
    <Router>
      <RouteTitle />
      <Routes>
        {/* Institucional (Com Header e Footer) */}
        <Route path="/" element={<Layout><Home /></Layout>} />
        <Route path="/manifesto" element={<Layout><Manifesto /></Layout>} />
        <Route path="/chassi" element={<Layout><Chassi /></Layout>} />
        <Route path="/mercados" element={<Layout><Mercados /></Layout>} />
        
        {/* Landing Pages (Sem menus superiores ou distrações) */}
        <Route path="/auditoria" element={<CleanLayout><Auditoria /></CleanLayout>} />
        <Route path="/diagnostico" element={<CleanLayout><Diagnostico /></CleanLayout>} />
        <Route path="*" element={<Layout><NotFound /></Layout>} />
      </Routes>
    </Router>
  );
}
