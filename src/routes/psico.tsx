import { createFileRoute } from '@tanstack/react-router';
import { ModulePage } from '@/components/expedition/module-page';
export const Route = createFileRoute('/psico')({ head: () => ({ meta: [
  { title: 'Psico & sobrevivência · Low Island' }, { name: 'description', content: 'Saúde, moral e cuidado com cada integrante da equipe.' },
  { property: 'og:title', content: 'Psico & sobrevivência · Low Island' }, { property: 'og:description', content: 'Saúde, moral e cuidado com cada integrante da equipe.' },
  { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }
] }), component: Page });
function Page() { return <ModulePage title="Psico & sobrevivência" description="Saúde, moral e cuidado com cada integrante da equipe." tab="sobr"/>; }
