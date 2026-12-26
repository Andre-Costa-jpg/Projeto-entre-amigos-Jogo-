import { createFileRoute } from '@tanstack/react-router';
import { Overview } from '@/components/expedition/overview';
export const Route = createFileRoute('/')({
  head: () => ({ meta: [
    { title: 'Low Island · Estação de comando' },
    { name: 'description', content: 'Sua estação de RPG: fichas de personagem, mapa da ilha e pesquisa em um espaço confortável para sua expedição.' },
    { property: 'og:title', content: 'Low Island · Estação de comando' },
    { property: 'og:description', content: 'Prepare sua ficha, explore a ilha e acompanhe sua equipe.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }), component: Overview,
});
