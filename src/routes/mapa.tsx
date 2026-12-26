import { createFileRoute } from '@tanstack/react-router';
import { ModulePage } from '@/components/expedition/module-page';
export const Route = createFileRoute('/mapa')({ head: () => ({ meta: [
  { title: 'Mapa da ilha · Low Island' }, { name: 'description', content: 'Conheça o território. Encontre seu caminho.' },
  { property: 'og:title', content: 'Mapa da ilha · Low Island' }, { property: 'og:description', content: 'Conheça o território. Encontre seu caminho.' },
  { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }
] }), component: Page });
function Page() { return <ModulePage title="Mapa da ilha" description="Conheça o território. Encontre seu caminho." tab="mapa"/>; }
