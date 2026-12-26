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
 Object.entries(filas).forEach(([l,g])=>{
  const[bx,by]=base(l),y=by-12;
  if(g.length>1&&aberta!==l){ // fileira comprimida
   h+=g.map((it,k)=>um(it,bx+(k-(g.length-1)/2)*6,y,l,k==g.length-1)).join("")
    +`<text x="${bx+(g.length-1)*3+20}" y="${y-28}" font-size="15" font-weight="bold" fill="var(--ink)">${g.length}</text>`;
  }else{ // fileira aberta, até 5 por linha
   g.forEach((it,k)=>{const linha=Math.floor(k/5),na=Math.min(5,g.length-linha*5);h+=um(it,bx+(k%5-(na-1)/2)*31,y-linha*40)});
  }
 });
 return h+(off?`<text x="400" y="30" text-anchor="middle" font-size="20" font-weight="bold" fill="${VER}">⚠ Todos incomunicáveis</text>`:"")
  +(dev&&sel!==null?`<text x="400" y="692" text-anchor="middle" font-size="17" fill="var(--ink)">Toque na base ou no local para ${e(S.m[sel]?.n||"")}</text>`:"");
};

// Toque na pilha abre a fileira. Desenvolvedor: toque no personagem e depois na base (ou em outro ponto).
document.addEventListener("click",ev=>{
 const map=ev.target.closest("#map");
 if(!map){sel=null;aberta=null;return}
 const mk=ev.target.closest("[data-mk]");
 if(mk){ev.stopPropagation();
  if(mk.dataset.pilha!==undefined)aberta=mk.dataset.pilha;
  else if(dev){const i=+mk.dataset.mk;sel=sel===i?null:i}
  return render()}
 if(!dev||sel===null){if(aberta!==null){aberta=null;render()}return}
 ev.stopPropagation();
 const b=ev.target.closest('[data-a="base"]'),p=S.m[sel];
 let n;
 if(b)n={l:B[+b.dataset.v][0],pos:null};
 else{const q=new DOMPoint(ev.clientX,ev.clientY).matrixTransform(map.getScreenCTM().inverse());n={l:"Em campo",pos:{x:Math.round(q.x),y:Math.round(q.y)}}}
 if(online()){p.l=n.l;p.pos=n.pos;p.pend=""}else{p.pend=JSON.stringify(n);toast("Sem sinal: a equipe só verá quando o sinal voltar.")}
 sel=null;aberta=null;save();render();
},true);
render();
})();
