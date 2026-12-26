import { createFileRoute } from '@tanstack/react-router';
import { ModulePage } from '@/components/expedition/module-page';
export const Route = createFileRoute('/fichas')({ head: () => ({ meta: [
  { title: 'Fichas de personagem · Low Island' }, { name: 'description', content: 'Atributos, habilidades e história. Sua identidade na expedição.' },
  { property: 'og:title', content: 'Fichas de personagem · Low Island' }, { property: 'og:description', content: 'Atributos, habilidades e história. Sua identidade na expedição.' },
  { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }
] }), component: Page });
function Page() { return <ModulePage title="Fichas de personagem" description="Atributos, habilidades e história. Sua identidade na expedição." tab="ficha"/>; }
