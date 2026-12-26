import { createFileRoute } from '@tanstack/react-router';
import { ModulePage } from '@/components/expedition/module-page';
export const Route = createFileRoute('/bases')({ head: () => ({ meta: [
  { title: 'Bases & instalações · Low Island' }, { name: 'description', content: 'Suprimentos, energia e informações de cada instalação.' },
  { property: 'og:title', content: 'Bases & instalações · Low Island' }, { property: 'og:description', content: 'Suprimentos, energia e informações de cada instalação.' },
  { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }
] }), component: Page });
function Page() { return <ModulePage title="Bases & instalações" description="Suprimentos, energia e informações de cada instalação." tab="bases"/>; }
