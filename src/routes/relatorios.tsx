import { createFileRoute } from '@tanstack/react-router';
import { ModulePage } from '@/components/expedition/module-page';
export const Route = createFileRoute('/relatorios')({ head: () => ({ meta: [
  { title: 'Relatórios & textos · Low Island' }, { name: 'description', content: 'Registre descobertas e consulte as histórias da sessão.' },
  { property: 'og:title', content: 'Relatórios & textos · Low Island' }, { property: 'og:description', content: 'Registre descobertas e consulte as histórias da sessão.' },
  { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }
] }), component: Page });
function Page() { return <ModulePage title="Relatórios & textos" description="Registre descobertas e consulte as histórias da sessão." tab="rel"/>; }
