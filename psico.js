// Alerta pessoal ao psicólogo: um para cada integrante em sobrecarga.
(()=>{
const SOB="Em Sobrecarga Cognitiva",CH="li_sob";
let reg={},sig="";
try{reg=JSON.parse(localStorage.getItem(CH))||{}}catch(_){}
const guardar=()=>{try{localStorage.setItem(CH,JSON.stringify(reg))}catch(_){}};
const eu=()=>document.getElementById("eu")?.value||"";
const recebe=()=>!(window.SUPA&&SUPA.url&&!user)&&(dev||(eu()!==""&&S.m[eu()]?.r=="Psicólogo"));
const chave=p=>p.n+"|"+p.r;
const casos=()=>S.m.filter(p=>p.s==SOB);
const ficha=p=>{const r=reg[chave(p)]||{};return `<section class="c sob"><div class="r">${ph(p)}<div><h3>${e(p.n)} está em sobrecarga cognitiva</h3><small>${e(p.r)}, em ${e(p.l)}. Detectado: ${e(r.t||"agora")}</small></div></div>
<p>Converse com ${e(p.n)}, reduza as tarefas e anote como está.</p>${r.ok?`<span class="pill">Em atendimento</span>`:`<button data-sob="ok" data-k="${e(chave(p))}">Vou atender</button>`}</section>`};
["alert","painel"].forEach(v=>{const antes=V[v][1];V[v][1]=()=>(recebe()?casos().map(ficha).join(""):"")+antes()});

function popups(){
 let cx=document.getElementById("avisos");
 if(!cx){cx=document.createElement("div");cx.id="avisos";document.body.append(cx)}
 let area=document.getElementById("sob");
 if(!area){area=document.createElement("div");area.id="sob";cx.prepend(area)}
 area.innerHTML=(recebe()?casos():[]).filter(p=>{const r=reg[chave(p)];return r&&!r.ok&&!r.visto}).map(p=>`<div class="aviso-sob" role="alert">${ph(p)}<div><b>${e(p.n)} precisa de você</b><br>Sobrecarga cognitiva. ${e(p.r)}, em ${e(p.l)}.</div><button data-sob="ver" data-k="${e(chave(p))}">Ver alerta</button></div>`).join("");
}
function vigiar(){
 if(window.SUPA&&SUPA.url&&!user){sig="";popups();return}
 const ativos=casos().map(chave);
 ativos.forEach(k=>reg[k]=reg[k]||{t:now()});
 Object.keys(reg).forEach(k=>{if(!ativos.includes(k))delete reg[k]}); // saiu: um novo episódio avisa de novo
 const nova=JSON.stringify([recebe(),reg,casos().map(p=>[p.n,p.l])]);
 if(nova===sig)return;
 sig=nova;guardar();popups();
 if(!/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName))render();
}
document.addEventListener("click",ev=>{
 const b=ev.target.closest("[data-sob]");if(!b)return;
 const r=reg[b.dataset.k];if(!r)return;
 if(b.dataset.sob=="ok")r.ok=true;else{r.visto=true;tab="alert"}
 guardar();popups();render();
});

// Estilos de mapa
const ESTILOS={gelo:"Gelo",noite:"Noite polar",papel:"Carta antiga",radar:"Radar",cinza:"Cinza suave"};
let estilo="gelo";
try{estilo=localStorage.getItem("li_mapa")||estilo}catch(_){}
document.documentElement.dataset.mapa=estilo;
const mapa=V.mapa[1];
V.mapa[1]=()=>`<div class="estilos" role="group" aria-label="Estilo do mapa">${Object.entries(ESTILOS).map(([k,n])=>`<button data-estilo="${k}" aria-pressed="${k==estilo}"><i class="am-${k}"></i>${n}</button>`).join("")}</div>`+mapa();
document.addEventListener("click",ev=>{
 const b=ev.target.closest("[data-estilo]");if(!b)return;
 estilo=b.dataset.estilo;document.documentElement.dataset.mapa=estilo;
 try{localStorage.setItem("li_mapa",estilo)}catch(_){}
 render();
});
setInterval(vigiar,1000);
vigiar();render();
})();
