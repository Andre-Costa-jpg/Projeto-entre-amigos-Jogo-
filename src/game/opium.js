// Avistamentos do Opium Bird: só o desenvolvedor coloca e remove.
(()=>{
const TIPO="Opium Bird identificado";
let modo=false;
const aves=()=>S.aves||{};
const local=(x,y)=>{const d=b=>Math.hypot(b[1]-x,b[2]-y),b=B.reduce((m,b)=>d(b)<d(m)?b:m);return d(b)<=45?b[0]:"Perto de "+b[0]};

// Quem não é desenvolvedor sempre recebe os pássaros do banco.
const proteger=guard;
guard=(m,r)=>{const x=proteger(m,r);x.aves=r.aves;return x};

// Tarefas da ocorrência
const partes=parts;
parts=a=>a.type==TIPO?[["Cientista","Pesquisar o Opium Bird e anotar as descobertas."],["Comandante de Campo","Levar a equipe até o local com segurança."],["Agente de Campo","Proteger o cientista durante a pesquisa."]]:partes(a);

const marcas=window.marks;
window.marks=()=>marcas()+Object.entries(aves()).map(([id,a])=>`<g><title>Opium Bird</title><image href="opium-bird-map.jpg" x="${a.x-14}" y="${a.y-14}" width="28" height="28" style="clip-path:circle(50%)"/>${dev?`<g data-ave="${id}" style="cursor:pointer" aria-label="Remover Opium Bird"><rect x="${a.x+6}" y="${a.y-24}" width="20" height="20" rx="10" fill="#c81e1e"/><text x="${a.x+16}" y="${a.y-9}" text-anchor="middle" font-size="16" style="fill:#fff;stroke:none">×</text></g>`:""}</g>`).join("");

const mapa=V.mapa[1];
V.mapa[1]=()=>(dev?`<div class="r"><button data-por-ave aria-pressed="${modo}">${modo?"Toque no mapa (cancelar)":"Colocar Opium Bird"}</button></div>`:"")+mapa();

// Na janela, para rodar antes dos cliques do mapa.
window.addEventListener("click",ev=>{
 if(!dev){modo=false;return}
 const fim=()=>{ev.stopPropagation();save();render()};
 if(ev.target.closest("[data-por-ave]")){modo=!modo;ev.stopPropagation();return render()}
 const x=ev.target.closest("[data-ave]");
 if(x){
  const id=x.dataset.ave,a=aves()[id];
  S.al.forEach(al=>{if(al.id==a.al)al.s=OS[2]});
  delete S.aves[id];log("Opium Bird removido do mapa");return fim();
 }
 const m=ev.target.closest("#map");
 if(!modo||!m)return;
 const q=new DOMPoint(ev.clientX,ev.clientY).matrixTransform((m.dataset.zoomReady?m.firstElementChild:m).getScreenCTM().inverse()),px=Math.round(q.x),py=Math.round(q.y),loc=local(px,py);
 alerta(TIPO,"",loc,"Alta");
 S.al[0].desc="Opium Bird identificado. Chamar a equipe para realizar a pesquisa.";
 S.aves={...aves(),[crypto.randomUUID()]:{x:px,y:py,al:S.al[0].id}};
 modo=false;fim();
},true);
render();
})();
