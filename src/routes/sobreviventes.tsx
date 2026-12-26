import { createFileRoute } from '@tanstack/react-router';
import { ModulePage } from '@/components/expedition/module-page';
export const Route = createFileRoute('/sobreviventes')({ head: () => ({ meta: [
  { title: 'Sobreviventes · Low Island' }, { name: 'description', content: 'Acompanhamento de saúde e recursos da equipe.' },
  { property: 'og:title', content: 'Sobreviventes · Low Island' }, { property: 'og:description', content: 'Acompanhamento de saúde e recursos da equipe.' },
  { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }
] }), component: Page });
function Page() { return <ModulePage title="Sobreviventes" description="Acompanhamento de saúde e recursos da equipe." tab="sobr"/>; }
