import { createFileRoute } from '@tanstack/react-router';
import { ModulePage } from '@/components/expedition/module-page';
export const Route = createFileRoute('/pesquisa')({ head: () => ({ meta: [
  { title: 'Opium Bird · Low Island' }, { name: 'description', content: 'Descobertas, análises e arquivos da pesquisa.' },
  { property: 'og:title', content: 'Opium Bird · Low Island' }, { property: 'og:description', content: 'Descobertas, análises e arquivos da pesquisa.' },
  { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }
] }), component: Page });
function Page() { return <ModulePage title="Opium Bird" description="Descobertas, análises e arquivos da pesquisa." tab="bird"/>; }
