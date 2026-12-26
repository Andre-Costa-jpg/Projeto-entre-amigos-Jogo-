import { createFileRoute } from '@tanstack/react-router';
import { ModulePage } from '@/components/expedition/module-page';
export const Route = createFileRoute('/sistema')({ head: () => ({ meta: [
  { title: 'Sistema · Low Island' }, { name: 'description', content: 'Acesso, arquivos de segurança e versões da expedição.' },
  { property: 'og:title', content: 'Sistema · Low Island' }, { property: 'og:description', content: 'Acesso, arquivos de segurança e versões da expedição.' },
  { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }
] }), component: Page });
function Page() { return <ModulePage title="Sistema" description="Acesso, arquivos de segurança e versões da expedição." tab="sys"/>; }
