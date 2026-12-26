import { createFileRoute } from '@tanstack/react-router';
import { ModulePage } from '@/components/expedition/module-page';
export const Route = createFileRoute('/equipe')({ head: () => ({ meta: [
  { title: 'Equipe · Low Island' }, { name: 'description', content: 'Integrantes e funções na expedição.' },
  { property: 'og:title', content: 'Equipe · Low Island' }, { property: 'og:description', content: 'Integrantes e funções na expedição.' },
  { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }
] }), component: Page });
function Page() { return <ModulePage title="Equipe" description="Integrantes e funções na expedição." tab="equipe"/>; }
