(()=>{
let sel=null;
const pend=p=>{try{return JSON.parse(p.pend||"null")}catch(_){return null}};
const online=()=>S.tower=="Online";

// Sinal de volta: entrega as mudanças que o desenvolvedor fez enquanto a torre estava fora.
window.entregar=()=>{if(!dev||!online())return;S.m.forEach(p=>{const n=pend(p);if(n){p.l=n.l;p.pos=n.pos;p.pend=""}})};

// Troca de localização pela aba Equipe.
window.moverLocal=(i,l)=>{const p=S.m[i];if(online()){p.l=l;p.pos=null;p.pend=""}else{p.pend=JSON.stringify({l,pos:null});toast("Sem sinal: a equipe só verá quando o sinal voltar.")}return true};

const base=l=>{const b=B.find(b=>b[0]==l);return b?[b[1],b[2]]:l=="Em campo"?[400,390]:[120,670]};

window.marks=()=>{
 const off=!online(),usados={};
 return S.m.map((p,i)=>{
  const n=dev?pend(p):null,l=n?n.l:p.l,pos=n?n.pos:p.pos;
  let x,y;
  if(pos){x=pos.x;y=pos.y}else{[x,y]=base(l);const k=usados[l]=(usados[l]||0)+1;x+=(k-1)%4*30-45;y-=12+Math.floor((k-1)/4)*40}
  const c=off?VER:dev&&sel===i?LAR:"var(--ink)";
  const foto=p.img?`<image href="${e(p.img)}" x="${x-13}" y="${y-36}" width="26" height="26" preserveAspectRatio="xMidYMid slice" style="clip-path:circle(50%)"/>`
   :`<text x="${x}" y="${y-18}" text-anchor="middle" font-size="14" fill="var(--ink)">${e((p.n||"?")[0])}</text>`;
  return `<g data-mk="${i}" style="cursor:pointer"><title>${e(p.n)}${off?" · Incomunicável":""}</title>
<circle cx="${x}" cy="${y-23}" r="14" fill="var(--bg)"/>${foto}
<circle cx="${x}" cy="${y-23}" r="14" fill="${off?VER:"none"}" fill-opacity="${off?.3:0}" stroke="${c}" stroke-width="${dev&&sel===i?4:2.5}"${n?' stroke-dasharray="4 3"':""}/>
<polygon points="${x-6},${y-8} ${x+6},${y-8} ${x},${y}" fill="${c}"/></g>`}).join("")
 +(off?`<text x="400" y="30" text-anchor="middle" font-size="20" font-weight="bold" fill="${VER}">⚠ Todos incomunicáveis</text>`:"")
 +(dev&&sel!==null?`<text x="400" y="692" text-anchor="middle" font-size="17" fill="var(--ink)">Toque no novo local de ${e(S.m[sel]?.n||"")}</text>`:"");
};

// Desenvolvedor: toque na foto e depois no destino.
document.addEventListener("click",ev=>{
 const map=ev.target.closest("#map");if(!map||!dev){sel=null;return}
 const mk=ev.target.closest("[data-mk]");
 if(!mk&&sel===null)return;
 ev.stopPropagation();
 if(mk){const i=+mk.dataset.mk;sel=sel===i?null:i;return render()}
 const q=new DOMPoint(ev.clientX,ev.clientY).matrixTransform(map.getScreenCTM().inverse());
 const p=S.m[sel],n={l:"Em campo",pos:{x:Math.round(q.x),y:Math.round(q.y)}};
 if(online()){p.l=n.l;p.pos=n.pos;p.pend=""}else{p.pend=JSON.stringify(n);toast("Sem sinal: a equipe só verá quando o sinal voltar.")}
 sel=null;save();render();
},true);
render();
})();
