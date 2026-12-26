(()=>{
const SOB="Em Sobrecarga Cognitiva";
let sel=null,aberta=null,ult={l:null,t:0};
const pend=p=>{try{return JSON.parse(p.pend||"null")}catch(_){return null}};
const online=()=>S.tower=="Online";

// Sinal de volta: entrega as mudanças que o desenvolvedor fez enquanto a torre estava fora.
window.entregar=()=>{if(!dev||!online())return;S.m.forEach(p=>{const n=pend(p);if(n&&livre(p,n)){p.l=n.l;p.pos=n.pos;p.pend=""}})};

// Troca de localização pela aba Equipe.
window.moverLocal=(i,l)=>{const p=S.m[i];if(livre(p,{l,pos:null})){p.l=l;p.pos=null;p.pend=""}else{p.pend=JSON.stringify({l,pos:null});toast("Sem sinal: a equipe só verá quando o sinal voltar.")}return true};

const base=l=>{const b=B.find(b=>b[0]==l);return b?[b[1],b[2]]:l=="Em campo"?[400,390]:[120,670]};

// Alcance de cada torre (raio do círculo).
const RAIO={Alpha:140,Delta:140,Omega:200,Gamma:140,Zeta:140,Epsilon:140},RAIO_PRINCIPAL=170;
const torres=()=>[...RL.map((t,i)=>({x:t[0],y:t[1],r:RAIO[t[2]],falha:(S.rl[i]||"Funcionando")!="Funcionando"})),
 {x:TX,y:TY,r:RAIO_PRINCIPAL,falha:S.gen.st!="Funcionando"}];
// Sem sinal: está só em região de torre com falha. Qualquer torre funcionando devolve o sinal.
function mudo(p){
 if(!online())return true;
 if(!p.pos&&p.l=="Desconhecida")return false;
 const[x,y]=p.pos?[p.pos.x,p.pos.y]:base(p.l),perto=torres().filter(t=>Math.hypot(t.x-x,t.y-y)<=t.r);
 return perto.length>0&&perto.every(t=>t.falha);
}
// A mudança aparece para a equipe se havia sinal na saída ou se há na chegada.
const livre=(p,n)=>!mudo(p)||!mudo(n);
// Círculos visíveis só no modo desenvolvedor.
const divisorias=()=>`<g pointer-events="none">`+torres().map(t=>`<circle cx="${t.x}" cy="${t.y}" r="${t.r}" fill="${t.falha?LAR:"none"}" fill-opacity=".12" style="stroke:${t.falha?LAR:"#2b4c6f"};stroke-width:2.5;stroke-dasharray:8 6"/>`).join("")+"</g>";

window.marks=()=>{
 const off=!online(),soltos=[],filas={};
 S.m.forEach((p,i)=>{const n=dev?pend(p):null,l=n?n.l:p.l,pos=n?n.pos:p.pos,it={p,i,n};
  if(pos)soltos.push([it,pos.x,pos.y]);else(filas[l]=filas[l]||[]).push(it)});
 const cor=p=>off||p.s==SOB?VER:p.s=="Desaparecido"?"#8e44ad":mudo(p)||p.s=="Incomunicável"||p.s=="Ferido"?LAR:p.s=="Em atividade"?"var(--member-active)":null,mudos=S.m.filter(p=>off||p.s==SOB||p.s=="Desaparecido"||mudo(p)||p.s=="Incomunicável");
 const um=({p,i,n},x,y,pilha,seta=true)=>{
  const k=cor(p),c=k||(dev&&sel===i?"#2b6cb0":"var(--ink)");
  const foto=p.img?`<image href="${e(p.img)}" x="${x-13}" y="${y-36}" width="26" height="26" preserveAspectRatio="xMidYMid slice" style="clip-path:circle(50%)"/>`
   :`<text x="${x}" y="${y-18}" text-anchor="middle" font-size="14" fill="var(--ink)">${e((p.n||"?")[0])}</text>`;
  return `<g data-mk="${i}"${pilha!=null?` data-pilha="${e(pilha)}"`:""} style="cursor:pointer"><title>${e(p.n)}${k?" · Incomunicável":""}</title>
<circle cx="${x}" cy="${y-23}" r="14" fill="var(--bg)"/>${foto}
<circle cx="${x}" cy="${y-23}" r="14" fill="${k||"none"}" fill-opacity="${k?.35:0}" stroke="${c}" stroke-width="${dev&&sel===i?4:2.5}"${n?' stroke-dasharray="4 3"':""}/>
${seta?`<polygon points="${x-6},${y-8} ${x+6},${y-8} ${x},${y}" fill="${c}"/>`:""}</g>`};
 let h=(dev?divisorias():"")+soltos.map(([it,x,y])=>um(it,x,y)).join("");
 let tabela="";
 if(aberta&&!filas[aberta])filas[aberta]=[];
 Object.entries(filas).forEach(([l,g])=>{
  const bi=B.findIndex(b=>b[0]==l),[bx,by]=base(l);
  if(bi<0){ // em campo ou desconhecida: continuam como fotos no mapa
   g.forEach((it,k)=>h+=um(it,bx+(k%5)*31,by-12-Math.floor(k/5)*40));return}
  // Na base: só um número ao lado da bolinha
  const gk=g.map(it=>cor(it.p)).find(Boolean);
  if(g.length)h+=`<g data-pilha="${e(l)}" style="cursor:pointer"><circle cx="${bx+17}" cy="${by-15}" r="11" fill="${gk||"var(--bg)"}" stroke="var(--ink)"/><text x="${bx+17}" y="${by-10}" text-anchor="middle" font-size="14" font-weight="bold" fill="${gk?"#fff":"var(--ink)"}">${g.length}</text></g>`;
  if(aberta!==l)return;
  const W=210,H=40+Math.max(1,g.length)*28,x=bx+30+W>795?bx-30-W:bx+30,y=Math.max(5,Math.min(695-H,by-H/2));
  tabela=`<g data-tabela><rect x="${x}" y="${y}" width="${W}" height="${H}" rx="8" fill="var(--bg)" stroke="var(--ink)"/>
<text x="${x+10}" y="${y+20}" font-size="15" font-weight="bold" fill="var(--ink)">${e(l)}</text>`+
  g.map(({p,i,n},k)=>{const ry=y+30+k*28,m=cor(p),c=m||"var(--ink)";
   return `<g data-mk="${i}" style="cursor:pointer"><rect x="${x+4}" y="${ry}" width="${W-8}" height="27" fill="${m||"transparent"}" fill-opacity="${m?.15:0}"/>
<circle cx="${x+20}" cy="${ry+13}" r="11" fill="none" stroke="${c}"${n?' stroke-dasharray="3 2"':""}/>${p.img?`<image href="${e(p.img)}" x="${x+10}" y="${ry+3}" width="20" height="20" preserveAspectRatio="xMidYMid slice" style="clip-path:circle(50%)"/>`:""}
<text x="${x+38}" y="${ry+18}" font-size="14" fill="${c}">${e(String(p.n).slice(0,18))}</text></g>`+(dev?`<g data-tirar="${i}" style="cursor:pointer"><rect x="${x+W-56}" y="${ry+3}" width="50" height="21" rx="5" fill="var(--bg)" stroke="var(--ink)"/><text x="${x+W-31}" y="${ry+18}" text-anchor="middle" font-size="13" fill="var(--ink)">Tirar</text></g>`:"")}).join("")+
  (g.length?"":`<text x="${x+10}" y="${y+48}" font-size="14" fill="var(--ink)">Ninguém aqui.</text>`)+"</g>";
 });
 h+=tabela;
 h+=(S.birds||[]).map(b=>{const x=+b.x,y=+b.y,img=window.OPIUM_BIRD_IMAGE||"",selected=dev&&birdSel&&birdSel===b.id;
  return `<g data-bird="${e(b.id||"")}" style="cursor:${dev?"pointer":"default"}"><title>Opium Bird identificado · ${e(b.loc)}${dev?" · Toque para selecionar":""}</title><circle cx="${x}" cy="${y}" r="13.5" fill="var(--bg)"/>${img?`<image href="${e(img)}" x="${x-11}" y="${y-11}" width="22" height="22" preserveAspectRatio="xMidYMid slice" style="clip-path:circle(50%)"/>`:`<text x="${x}" y="${y+4}" text-anchor="middle" font-size="10" font-weight="bold" fill="${VER}">OB</text>`}<circle cx="${x}" cy="${y}" r="13.5" fill="none" stroke="${selected?"#fff":VER}" stroke-width="${selected?3:1.5}"/></g>`}).join("");
 return h+(off?`<text x="400" y="30" text-anchor="middle" font-size="20" font-weight="bold" fill="${VER}">⚠ Todos incomunicáveis</text>`:mudos.length?`<text x="400" y="30" text-anchor="middle" font-size="17" font-weight="bold" fill="${LAR}">⚠ Incomunicáveis: ${e(mudos.map(p=>p.n).join(", "))}</text>`:"")
  +(dev&&sel!==null?`<text x="400" y="692" text-anchor="middle" font-size="17" fill="var(--ink)">Toque na base ou no local para ${e(S.m[sel]?.n||"")}</text>`:"");
};

// Toque na base abre a tabela. Desenvolvedor: toque no personagem e depois na base (ou em outro ponto).
document.addEventListener("click",ev=>{
 const map=ev.target.closest("#map");
 if(!map){sel=null;aberta=null;return}
 const bird=ev.target.closest("[data-bird]");
 if(bird&&dev){
  ev.stopPropagation();birdSel=bird.dataset.bird||null;birdMode=false;sel=null;aberta=null;return render();
 }
 if(dev&&birdMode){
  ev.stopPropagation();
  const surface=map.firstElementChild?.tagName.toLowerCase()=="g"?map.firstElementChild:map,ctm=surface.getScreenCTM();
  if(!ctm)return;
  const q=new DOMPoint(ev.clientX,ev.clientY).matrixTransform(ctm.inverse()),x=Math.max(20,Math.min(780,Math.round(q.x))),y=Math.max(20,Math.min(680,Math.round(q.y)));
  const bs=ev.target.closest('[data-a="base"]'),chosen=bs?B[+bs.dataset.v]:null,nearest=B.reduce((n,b)=>Math.hypot(b[1]-x,b[2]-y)<Math.hypot(n[1]-x,n[2]-y)?b:n,B[0]);
  const loc=chosen?chosen[0]:Math.hypot(nearest[1]-x,nearest[2]-y)<=70?nearest[0]:"Em campo";
  S.birds=S.birds||[];S.birds.push({id:crypto.randomUUID(),x,y,loc});
  alerta("Opium Bird identificado","Opium Bird identificado. Chamar equipe para realizar pesquisa.",loc,"Alta");
  birdMode=false;sel=null;aberta=null;save();render();return;
 }
 const sair=ev.target.closest("[data-tirar]");
 if(sair&&dev){ev.stopPropagation();
  const i=+sair.dataset.tirar,p=S.m[i],[bx,by]=base(aberta);
  const n={l:"Em campo",pos:{x:Math.max(20,Math.min(780,bx-30+(i%4)*30)),y:Math.min(690,by+80)}};
  if(livre(p,n)){p.l=n.l;p.pos=n.pos;p.pend=""}else{p.pend=JSON.stringify(n);toast("Sem sinal: a equipe só verá quando o sinal voltar.")}
  sel=i;aberta=null;save();return render()}
 const mk=ev.target.closest("[data-mk]");
 if(mk){ev.stopPropagation();
  if(dev){const i=+mk.dataset.mk;sel=sel===i?null:i;aberta=null}
  return render()}
 const marca=ev.target.closest("[data-pilha]"),bs=ev.target.closest('[data-a="base"]');
 if(!dev||sel===null){
  const l=marca?marca.dataset.pilha:bs?B[+bs.dataset.v][0]:null;
  if(l){
   const duplo=bs&&ult.l===l&&Date.now()-ult.t<400;
   ult={l,t:Date.now()};
   if(duplo){aberta=null;ult.l=null;return} // dois toques: segue para a aba da base
   ev.stopPropagation();aberta=aberta===l?null:l;return render()}
  if(ev.target.closest("[data-tabela]"))return ev.stopPropagation();
  if(aberta!==null){aberta=null;render()}
  return}
 ev.stopPropagation();
 const b=bs||(marca&&{dataset:{v:B.findIndex(x=>x[0]==marca.dataset.pilha)}}),p=S.m[sel];
 let n;
 if(b)n={l:B[+b.dataset.v][0],pos:null};
 else{const q=new DOMPoint(ev.clientX,ev.clientY).matrixTransform(map.getScreenCTM().inverse());n={l:"Em campo",pos:{x:Math.round(q.x),y:Math.round(q.y)}}}
 if(livre(p,n)){p.l=n.l;p.pos=n.pos;p.pend=""}else{p.pend=JSON.stringify(n);toast("Sem sinal: a equipe só verá quando o sinal voltar.")}
 sel=null;aberta=null;save();render();
},true);
// Estado que todos veem: a perda de sinal vale como "Incomunicável".
window.estadoDe=p=>p.s=="Em atividade"&&mudo(p)?"Incomunicável":p.s;

// Aviso em cada aparelho quando alguém fica incomunicável ou desaparecido.
const CHAVE="li_estados";
let vistos={};
try{vistos=JSON.parse(localStorage.getItem(CHAVE))||{}}catch(_){}
let eu="";
try{eu=localStorage.getItem("li_eu")||""}catch(_){}
function seletor(){
 let s=document.getElementById("eu");
 if(!s){s=document.createElement("select");s.id="eu";s.setAttribute("aria-label","Quem é você");
  s.style.cssText="position:fixed;right:8px;bottom:8px;z-index:98;max-width:60vw";
  s.onchange=()=>{eu=s.value;try{localStorage.setItem("li_eu",eu)}catch(_){}
   S.m.forEach((p,i)=>{if(p.s==SOB)delete vistos[i]});vigiar()};
  document.body.append(s)}
 const h=`<option value="">Eu sou…</option>`+S.m.map((p,i)=>`<option value="${i}">${e(p.n)} · ${e(p.r)}</option>`).join("");
 if(s.dataset.h!==h&&document.activeElement!==s){s.dataset.h=h;s.innerHTML=h;s.value=eu}
}
function avisar(txt,cor="#b45309"){
 let cx=document.getElementById("avisos");
 if(!cx){cx=document.createElement("div");cx.id="avisos";cx.style.cssText="position:fixed;top:8px;left:8px;right:8px;z-index:99;max-height:60vh;overflow:auto";document.body.append(cx)}
 const d=document.createElement("div");d.setAttribute("role","alert");
 d.style.cssText=`background:${cor};color:#fff;padding:10px 12px;margin-bottom:6px;border-radius:8px;display:flex;gap:12px;justify-content:space-between;align-items:center`;
 const t=document.createElement("b");t.textContent="⚠ "+txt;
 const b=document.createElement("button");b.textContent="OK";b.onclick=()=>d.remove();
 d.append(t,b);cx.append(d);
}
function vigiar(){
 if(window.SUPA&&SUPA.url&&!user)return;
 seletor();
 let mudou=false;const novos={};
 S.m.forEach((p,i)=>{const est=estadoDe(p);if(vistos[i]===est)return;vistos[i]=est;mudou=true;
  if(est=="Incomunicável"||est=="Desaparecido")(novos[est]=novos[est]||[]).push(p.n)});
 Object.entries(novos).forEach(([est,n])=>avisar(est+": "+n.join(", "),undefined));
 if(mudou){try{localStorage.setItem(CHAVE,JSON.stringify(vistos))}catch(_){} if(!/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName))render()}
}
setInterval(vigiar,1000);
document.head.insertAdjacentHTML("beforeend","<style>#map{touch-action:manipulation;user-select:none}</style>");
render();
})();
