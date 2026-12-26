import { describe, expect, it } from 'vitest';
import { memberStatusClass, memberStatusTone } from '@/components/expedition/member-status';

describe('Cores dos estados da equipe', () => {
  it.each(['Desaparecido', 'Falecido', 'Em Sobrecarga Cognitiva'])('usa vermelho para %s', status => {
    expect(memberStatusTone(status)).toBe('red');
    expect(memberStatusClass(status)).toBe(' team-red');
  });

  it.each(['Incomunicável', 'Incomunicavel', 'Ferido'])('usa laranja para %s', status => {
    expect(memberStatusTone(status)).toBe('orange');
    expect(memberStatusClass(status)).toBe(' team-orange');
  });

  it('usa verde claro para Em atividade', () => {
    expect(memberStatusTone('Em atividade')).toBe('green');
    expect(memberStatusClass('Em atividade')).toBe(' team-green');
  });

  it('não aplica cor a estados neutros', () => {
    expect(memberStatusTone('Descansando')).toBeNull();
    expect(memberStatusClass('Descansando')).toBe('');
  });
});
