import { createFileRoute } from '@tanstack/react-router';
import { ModulePage } from '@/components/expedition/module-page';
export const Route = createFileRoute('/alertas')({ head: () => ({ meta: [
  { title: 'Ocorrências · Low Island' }, { name: 'description', content: 'Acompanhe os acontecimentos e as tarefas da expedição.' },
  { property: 'og:title', content: 'Ocorrências · Low Island' }, { property: 'og:description', content: 'Acompanhe os acontecimentos e as tarefas da expedição.' },
  { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }
] }), component: Page });
function Page() { return <ModulePage title="Ocorrências" description="Acompanhe os acontecimentos e as tarefas da expedição." tab="alert"/>; }
