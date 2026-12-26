(()=>{
let sel=null,aberta=null,ult={l:null,t:0};
const pend=p=>{try{return JSON.parse(p.pend||"null")}catch(_){return null}};
const online=()=>S.tower=="Online";

// Sinal de volta: entrega as mudanças que o desenvolvedor fez enquanto a torre estava fora.
window.entregar=()=>{if(!dev||!online())return;S.m.forEach(p=>{const n=pend(p);if(n&&!mudo(p)){p.l=n.l;p.pos=n.pos;p.pend=""}})};

// Troca de localização pela aba Equipe.
window.moverLocal=(i,l)=>{const p=S.m[i];if(!mudo(p)){p.l=l;p.pos=null;p.pend=""}else{p.pend=JSON.stringify({l,pos:null});toast("Sem sinal: a equipe só verá quando o sinal voltar.")}return true};

const base=l=>{const b=B.find(b=>b[0]==l);return b?[b[1],b[2]]:l=="Em campo"?[400,390]:[120,670]};

// Regiões de sinal: cada ponto do mapa pertence à torre mais próxima.
const torres=()=>[...RL.map((t,i)=>[t[0],t[1],S.rl[i]!="Funcionando"]),[TX,TY,S.gen.st!="Funcionando"]];
function mudo(p){
 if(!online())return true;
 if(!p.pos&&p.l=="Desconhecida")return false;
 const[x,y]=p.pos?[p.pos.x,p.pos.y]:base(p.l),d=t=>Math.hypot(t[0]-x,t[1]-y);
 return torres().reduce((m,t)=>d(t)<d(m)?t:m)[2];
}
const ILHA="M150 130L290 60 430 80 560 45 740 70 760 190 670 260 720 400 690 540 560 590 500 670 370 660 270 600 90 620 60 500 130 390 80 260Z";
function divisorias(){
 const T=torres();
 return `<clipPath id="ilha"><path d="${ILHA}"/></clipPath><g clip-path="url(#ilha)" pointer-events="none">`+T.map((a,i)=>{
  let pol=[[0,0],[800,0],[800,700],[0,700]];
  T.forEach((b,j)=>{if(i==j)return;
   const f=q=>(q[0]-(a[0]+b[0])/2)*(b[0]-a[0])+(q[1]-(a[1]+b[1])/2)*(b[1]-a[1]),novo=[];
   pol.forEach((q,k)=>{const w=pol[(k+1)%pol.length],u=f(q),v=f(w);
    if(u<=0)novo.push(q);
    if(u*v<0){const t=u/(u-v);novo.push([q[0]+t*(w[0]-q[0]),q[1]+t*(w[1]-q[1])])}});
   pol=novo});
  return `<polygon points="${pol.join(" ")}" fill="${a[2]?LAR:"none"}" fill-opacity=".12" stroke="var(--ink)" stroke-width="2" stroke-dasharray="8 6" opacity=".7"/>`}).join("")+"</g>";
}

window.marks=()=>{
 const off=!online(),soltos=[],filas={};
 S.m.forEach((p,i)=>{const n=dev?pend(p):null,l=n?n.l:p.l,pos=n?n.pos:p.pos,it={p,i,n};
  if(pos)soltos.push([it,pos.x,pos.y]);else(filas[l]=filas[l]||[]).push(it)});
 const cor=p=>off?VER:mudo(p)?LAR:null,mudos=S.m.filter(p=>cor(p));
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
 return h+(off?`<text x="400" y="30" text-anchor="middle" font-size="20" font-weight="bold" fill="${VER}">⚠ Todos incomunicáveis</text>`:mudos.length?`<text x="400" y="30" text-anchor="middle" font-size="17" font-weight="bold" fill="${LAR}">⚠ Incomunicáveis: ${e(mudos.map(p=>p.n).join(", "))}</text>`:"")
  +(dev&&sel!==null?`<text x="400" y="692" text-anchor="middle" font-size="17" fill="var(--ink)">Toque na base ou no local para ${e(S.m[sel]?.n||"")}</text>`:"");
};

// Toque na base abre a tabela. Desenvolvedor: toque no personagem e depois na base (ou em outro ponto).
document.addEventListener("click",ev=>{
 const map=ev.target.closest("#map");
 if(!map){sel=null;aberta=null;return}
 const sair=ev.target.closest("[data-tirar]");
 if(sair&&dev){ev.stopPropagation();
  const i=+sair.dataset.tirar,p=S.m[i],[bx,by]=base(aberta);
  const n={l:"Em campo",pos:{x:Math.max(20,Math.min(780,bx-30+(i%4)*30)),y:Math.min(690,by+80)}};
  if(!mudo(p)){p.l=n.l;p.pos=n.pos;p.pend=""}else{p.pend=JSON.stringify(n);toast("Sem sinal: a equipe só verá quando o sinal voltar.")}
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
 if(!mudo(p)){p.l=n.l;p.pos=n.pos;p.pend=""}else{p.pend=JSON.stringify(n);toast("Sem sinal: a equipe só verá quando o sinal voltar.")}
 sel=null;aberta=null;save();render();
},true);
document.head.insertAdjacentHTML("beforeend","<style>#map{touch-action:manipulation;user-select:none}</style>");
render();
})();
