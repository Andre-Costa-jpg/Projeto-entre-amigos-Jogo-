import { createFileRoute } from '@tanstack/react-router';
import { ModulePage } from '@/components/expedition/module-page';
export const Route = createFileRoute('/comunicacoes')({ head: () => ({ meta: [
  { title: 'Comunicações · Low Island' }, { name: 'description', content: 'Um ponto de conexão com toda a equipe.' },
  { property: 'og:title', content: 'Comunicações · Low Island' }, { property: 'og:description', content: 'Um ponto de conexão com toda a equipe.' },
  { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }
] }), component: Page });
function Page() { return <ModulePage title="Comunicações" description="Um ponto de conexão com toda a equipe." tab="com"/>; }
