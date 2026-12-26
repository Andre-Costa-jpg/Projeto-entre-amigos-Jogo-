export type MemberStatusTone = 'red' | 'orange' | 'green' | null;

function normalizeStatus(status: string): string {
  return status
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
    .toLowerCase();
}

export function memberStatusTone(status: string): MemberStatusTone {
  const normalized = normalizeStatus(status);
  if (['desaparecido', 'falecido', 'em sobrecarga cognitiva'].includes(normalized)) return 'red';
  if (['incomunicavel', 'ferido'].includes(normalized)) return 'orange';
  if (normalized === 'em atividade') return 'green';
  return null;
}

export function memberStatusClass(status: string): string {
  const tone = memberStatusTone(status);
  return tone ? ` team-${tone}` : '';
}
