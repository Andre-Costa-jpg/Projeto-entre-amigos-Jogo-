import { describe, expect, it, vi } from 'vitest';
import core from '@/game/core.js?raw';
import sheets from '@/game/fichas.js?raw';
import { renderSheet } from '@/components/expedition/sheet-layout';
const character = { v:2,nome:'Personagem de teste',profissao:'Cientista',origem:'Expedição',base:[6,9,12],bonus:[null,null,null],lista:[[['Liderança',1]],[['Ciências',2]],[['Furtividade',0]]],saude:{},moral:3,consc:1,fad:0,esp:'Análise',ativa:'',pas:'',qual:'',def:'',hist:'História de teste',itens:'Rádio',espacos:'2',estado:'Saudável',notas:'' };
function setup(developer:boolean) {
 document.body.innerHTML='<div id="dev"><div id="nav"></div><div id="hud"></div><div id="main"></div></div><div id="toast"></div>';
 window.SUPA = {};
 window.renderSheet = renderSheet;
 const rpc=vi.fn(async (name:string)=>({ data:name==='abrir_ficha'?structuredClone(character):name==='listar_fichas_dev'?[]:true, error:null }));
 const code = `${core}\nuser={id:'test-user'};dev=${developer};db=mockDb;\n${sheets}\nreturn {open:A.fabrir,save:A.fsalvar,navigate:window.LowIsland.navigate};`;
 const api = new Function('mockDb','setInterval','setTimeout',code)({rpc},()=>0,()=>0);
 api.navigate('ficha');
 return {api,rpc};
}
declare global { interface Window { SUPA: Record<string, unknown> } }
describe('Character presentation with original access rules',()=>{
 it('renders the character sections after the original open RPC',async()=>{
  const {api,rpc}=setup(false);
  const field=document.getElementById('fc') as HTMLInputElement;field.value='test';api.open();await Promise.resolve();await Promise.resolve();
  expect(rpc).toHaveBeenCalledWith('abrir_ficha',{p_code:'TEST'});
  expect(document.querySelector('[data-character-sheet]')).not.toBeNull();
  expect(document.querySelector('[data-sheet-section="health"]')?.textContent).toContain('Cabeça: 37 / 37');
  expect(document.querySelector('[data-sheet-section="inventory"]')?.textContent).toContain('Rádio');
  expect(document.querySelector('[data-a="fsalvar"]')).toBeNull();
 });
 it('keeps developer save through the original RPC and shows the saved feedback',async()=>{
  const {api,rpc}=setup(true);
  const field=document.getElementById('fc') as HTMLInputElement;field.value='test';api.open();await Promise.resolve();await Promise.resolve();
  api.save();await Promise.resolve();await Promise.resolve();
  expect(rpc).toHaveBeenCalledWith('salvar_ficha_dev',{p_code:'TEST',p_data:character});
  expect(document.getElementById('toast')?.textContent).toBe('Ficha salva.');
 });
});
