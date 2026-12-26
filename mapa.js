(()=>{
let sel=null,aberta=null;
const pend=p=>{try{return JSON.parse(p.pend||"null")}catch(_){return null}};
const online=()=>S.tower=="Online";

// Sinal de volta: entrega as mudanças que o desenvolvedor fez enquanto a torre estava fora.
window.entregar=()=>{if(!dev||!online())return;S.m.forEach(p=>{const n=pend(p);if(n){p.l=n.l;p.pos=n.pos;p.pend=""}})};

// Troca de localização pela aba Equipe.
window.moverLocal=(i,l)=>{const p=S.m[i];if(online()){p.l=l;p.pos=null;p.pend=""}else{p.pend=JSON.stringify({l,pos:null});toast("Sem sinal: a equipe só verá quando o sinal voltar.")}return true};

const base=l=>{const b=B.find(b=>b[0]==l);return b?[b[1],b[2]]:l=="Em campo"?[400,390]:[120,670]};

window.marks=()=>{
 const off=!online(),soltos=[],filas={};
 S.m.forEach((p,i)=>{const n=dev?pend(p):null,l=n?n.l:p.l,pos=n?n.pos:p.pos,it={p,i,n};
  if(pos)soltos.push([it,pos.x,pos.y]);else(filas[l]=filas[l]||[]).push(it)});
 const um=({p,i,n},x,y,pilha,seta=true)=>{
  const c=off?VER:dev&&sel===i?LAR:"var(--ink)";
  const foto=p.img?`<image href="${e(p.img)}" x="${x-13}" y="${y-36}" width="26" height="26" preserveAspectRatio="xMidYMid slice" style="clip-path:circle(50%)"/>`
   :`<text x="${x}" y="${y-18}" text-anchor="middle" font-size="14" fill="var(--ink)">${e((p.n||"?")[0])}</text>`;
  return `<g data-mk="${i}"${pilha!=null?` data-pilha="${e(pilha)}"`:""} style="cursor:pointer"><title>${e(p.n)}${off?" · Incomunicável":""}</title>
<circle cx="${x}" cy="${y-23}" r="14" fill="var(--bg)"/>${foto}
<circle cx="${x}" cy="${y-23}" r="14" fill="${off?VER:"none"}" fill-opacity="${off?.3:0}" stroke="${c}" stroke-width="${dev&&sel===i?4:2.5}"${n?' stroke-dasharray="4 3"':""}/>
${seta?`<polygon points="${x-6},${y-8} ${x+6},${y-8} ${x},${y}" fill="${c}"/>`:""}</g>`};
 let h=soltos.map(([it,x,y])=>um(it,x,y)).join("");
 let tabela="";
 Object.entries(filas).forEach(([l,g])=>{
  const bi=B.findIndex(b=>b[0]==l),[bx,by]=base(l);
  if(bi<0){ // em campo ou desconhecida: continuam como fotos no mapa
   g.forEach((it,k)=>h+=um(it,bx+(k%5)*31,by-12-Math.floor(k/5)*40));return}
  // Na base: só um número ao lado da bolinha
  h+=`<g data-pilha="${e(l)}" style="cursor:pointer"><circle cx="${bx+17}" cy="${by-15}" r="11" fill="${off?VER:"var(--bg)"}" stroke="var(--ink)"/><text x="${bx+17}" y="${by-10}" text-anchor="middle" font-size="14" font-weight="bold" fill="${off?"#fff":"var(--ink)"}">${g.length}</text></g>`;
  if(aberta!==l)return;
  const W=190,H=58+g.length*28,x=Math.max(5,Math.min(795-W,bx+30)),y=Math.max(5,Math.min(695-H,by-H/2));
  tabela=`<g data-tabela><rect x="${x}" y="${y}" width="${W}" height="${H}" rx="8" fill="var(--bg)" stroke="var(--ink)"/>
<text x="${x+10}" y="${y+20}" font-size="15" font-weight="bold" fill="var(--ink)">${e(l)}</text>`+
  g.map(({p,i,n},k)=>{const ry=y+30+k*28,c=off?VER:"var(--ink)";
   return `<g data-mk="${i}" style="cursor:pointer"><rect x="${x+4}" y="${ry}" width="${W-8}" height="27" fill="${off?VER:"transparent"}" fill-opacity="${off?.15:0}"/>
<circle cx="${x+20}" cy="${ry+13}" r="11" fill="none" stroke="${c}"${n?' stroke-dasharray="3 2"':""}/>${p.img?`<image href="${e(p.img)}" x="${x+10}" y="${ry+3}" width="20" height="20" preserveAspectRatio="xMidYMid slice" style="clip-path:circle(50%)"/>`:""}
<text x="${x+38}" y="${ry+18}" font-size="14" fill="${c}">${e(String(p.n).slice(0,20))}</text></g>`}).join("")+
  `<g data-a="base" data-v="${bi}" data-abrir style="cursor:pointer"><rect x="${x+4}" y="${y+H-26}" width="${W-8}" height="22" fill="transparent"/><text x="${x+10}" y="${y+H-10}" font-size="13" fill="var(--ink)" text-decoration="underline">Abrir base ›</text></g></g>`;
 });
 h+=tabela;
 return h+(off?`<text x="400" y="30" text-anchor="middle" font-size="20" font-weight="bold" fill="${VER}">⚠ Todos incomunicáveis</text>`:"")
  +(dev&&sel!==null?`<text x="400" y="692" text-anchor="middle" font-size="17" fill="var(--ink)">Toque na base ou no local para ${e(S.m[sel]?.n||"")}</text>`:"");
};

// Toque na base abre a tabela. Desenvolvedor: toque no personagem e depois na base (ou em outro ponto).
document.addEventListener("click",ev=>{
 const map=ev.target.closest("#map");
 if(!map){sel=null;aberta=null;return}
 const mk=ev.target.closest("[data-mk]");
 if(mk){ev.stopPropagation();
  if(dev){const i=+mk.dataset.mk;sel=sel===i?null:i;aberta=null}
  return render()}
 if(ev.target.closest("[data-abrir]")){sel=null;aberta=null;return}
 const marca=ev.target.closest("[data-pilha]"),bs=ev.target.closest('[data-a="base"]');
 if(!dev||sel===null){
  const l=marca?marca.dataset.pilha:bs?B[+bs.dataset.v][0]:null;
  const gente=l&&S.m.some(p=>{const n=dev?pend(p):null;return(n?n.l:p.l)===l&&!(n?n.pos:p.pos)});
  if(gente){ev.stopPropagation();aberta=aberta===l?null:l;return render()}
  if(ev.target.closest("[data-tabela]"))return ev.stopPropagation();
  if(aberta!==null){aberta=null;render()}
  return}
 ev.stopPropagation();
 const b=bs||(marca&&{dataset:{v:B.findIndex(x=>x[0]==marca.dataset.pilha)}}),p=S.m[sel];
 let n;
 if(b)n={l:B[+b.dataset.v][0],pos:null};
 else{const q=new DOMPoint(ev.clientX,ev.clientY).matrixTransform(map.getScreenCTM().inverse());n={l:"Em campo",pos:{x:Math.round(q.x),y:Math.round(q.y)}}}
 if(online()){p.l=n.l;p.pos=n.pos;p.pend=""}else{p.pend=JSON.stringify(n);toast("Sem sinal: a equipe só verá quando o sinal voltar.")}
 sel=null;aberta=null;save();render();
},true);
render();
})();
