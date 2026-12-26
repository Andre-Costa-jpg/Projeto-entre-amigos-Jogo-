import { describe, expect, it } from 'vitest';
import core from '@/game/core.js?raw';
import sheets from '@/game/fichas.js?raw';
import originalCore from '../../.lovable/migrate-external-project/original-core.txt?raw';
import originalSheets from '../../.lovable/migrate-external-project/original-sheets.txt?raw';

function functionBlock(source: string, start: string, end: string) { const a=source.indexOf(start); const b=source.indexOf(end,a); if(a<0||b<0) throw new Error(`Missing original block ${start}`); return source.slice(a,b); }
describe('Preservação da lógica original de Low Island', () => {
  it('preserves attribute bonus and old character conversion without changes', () => {
    expect(functionBlock(sheets,'const bonus=','const get=')).toBe(functionBlock(originalSheets,'const bonus=','const get='));
  });
  it('preserves Supabase merge, private-data synchronization and developer authorization', () => {
    expect(functionBlock(core,'const PRIV=','if(CFG.url){const t=')).toBe(functionBlock(originalCore,'const PRIV=','if(CFG.url){const t='));
  });
  it('preserves character open and save RPCs and the developer-only edit guard', () => {
    expect(functionBlock(sheets,'A.fabrir=','render();\n})();')).toBe(functionBlock(originalSheets,'A.fabrir=','render();\n})();'));
  });
});
