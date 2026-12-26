(()=>{
let F=null,cod="";
const demo=window.DEMO_FICHAS;
const EST=["Saudável","Ferido","Exposto","Incubando","Tomado"],AT=["Social","Inteligência","Físico"];
const PER=[["Domar Animal","Intimidação","Liderança","Persuasão","Psicologia"],["Ciências","Cozinha","Medicina","Percepção","Pilotar","Reparos"],["Armas de Fogo","Armas Brancas","Arcos e Bestas","Desarmado","Natação","Furtividade"]];
const MEM=[["cab","Cabeça",25],["tor","Torso",20],["bd","Braço direito",15],["be","Braço esquerdo",15],["pd","Perna direita",15],["pe","Perna esquerda",15]];
// Tabela de Atributo do livro (pág. 16)
const bonus=b=>b<=0?null:b<=2?0:b==3?1:b<=5?2:b<=7?3:b<=9?4:b<=11?5:b<=15?6:b<=20?7:8;
const sig=n=>n>0?"+"+n:""+n;

// Converte a ficha antiga para o formato do livro. Ficha já convertida passa direto.
function conv(d){
 if(d.v===2)return d;
 const per={};
 String(d.per||"").split(",").forEach(x=>{const m=x.trim().match(/^(.+?)\s+(\d+)$/);if(!m)return;
  const n=m[1]=="Reparo"?"Reparos":m[1];per[PER.flat().find(p=>p.toLowerCase()==n.toLowerCase())||n]=+m[2]});
 return{v:2,nome:d.nome,profissao:d.classe||"",origem:d.origem||"",
  base:(d.attr||[1,1,1]).map(a=>({1:6,2:9,3:12})[a]||+a),per,saude:{},moral:3,consc:1,fad:0,
  esp:(d.hab||[]).join("\n"),ativa:"",pas:(d.pas||[]).join("\n"),qual:"",def:"",hist:"",
  itens:d.inv||"",espacos:"",estado:d.estado||"Saudável",notas:d.notas||""};
}

const get=k=>k.split(".").reduce((o,p)=>o[p],F);
const num=(k,v,min,max,l)=>dev?`<input type="number" data-f="${k}" value="${e(v)}" min="${min}" max="${max}" aria-label="${l}" style="width:5em">`:`<b>${e(v)}</b>`;
const txt=(k,l,long)=>{const v=get(k);
 if(!dev)return `<h3>${l}</h3><p style="white-space:pre-wrap">${e(v||"—")}</p>`;
 return `<label>${l}<br>${long?`<textarea data-f="${k}" rows="4">${e(v)}</textarea>`:`<input data-f="${k}" value="${e(v)}">`}</label>`};

function pericias(i){
 const b=bonus(F.base[i]);
 const nomes=[...PER[i],...(i==1?Object.keys(F.per).filter(p=>!PER.flat().includes(p)):[])];
 return card(`<h3>${AT[i]}</h3><p>Base ${num("base."+i,F.base[i],0,20,AT[i])} · Bônus ${b===null?"—":sig(b)}</p>`+
  nomes.map(n=>{const v=F.per[n]||0,t=b===null?"não rola":"2d6 "+sig(v?v+b:-3);
   return `<p>${e(n)}: ${num("per."+n,v,0,6,e(n))} <small>(${t})</small></p>`}).join(""));
}

function ficha(){
 const saude=MEM.map(([k,n,m])=>{const max=m+Number(F.base[2]);return `<p>${n}: ${num("saude."+k,F.saude[k]??max,-4,max,n)} / ${max}</p>`}).join("");
 const estado=dev?`<label>Condição<br><select data-f="estado">${opts(EST,F.estado)}</select></label>`:`<p>Condição: <b>${e(F.estado)}</b></p>`;
 return card(`<h2>${e(F.nome)}</h2>${txt("profissao","Profissão")}${txt("origem","Origem · subclasse")}${dev?btn("fsalvar","Salvar ficha")+" ":""}${btn("ffechar","Fechar ficha")}`)+
 `<div class="g">${[0,1,2].map(pericias).join("")}
 ${card(`<h3>Saúde</h3>${saude}${estado}<p>Moral (máx. 6): ${num("moral",F.moral,0,6,"Moral")}</p><p>Consciência: ${num("consc",F.consc,0,12,"Consciência")}</p><p>Fadiga (máx. 2): ${num("fad",F.fad,0,2,"Fadiga")}</p>`)}
 ${card(txt("esp","Habilidade especial",1)+txt("ativa","Habilidade ativa",1)+txt("pas","Passivas",1))}
 ${card(txt("qual","Qualidades",1)+txt("def","Defeitos",1)+txt("hist","História",1))}
 ${card(txt("itens","Itens",1)+txt("espacos","Espaços de itens restantes")+txt("notas","Anotações",1))}</div>`+
 (dev?card(btn("fsalvar","Salvar ficha")):"");
}

V.ficha=["Fichas",()=>!F?card(`<h2>Sua ficha</h2><p>Digite o seu código de acesso.</p><div class="r"><input id="fc" type="password" autocomplete="off" aria-label="Código da ficha" placeholder="Código">${btn("fabrir","Abrir ficha")}</div>`):ficha()];
A.fabrir=()=>{const c=$("fc").value.trim().toUpperCase();if(!c)return 1;(async()=>{
 let d=null;
 if(demo)d=demo[c];
 else if(user){const r=await db.rpc("abrir_ficha",{p_code:c});if(r.error)return toast("Não foi possível abrir. O fichas.sql já foi rodado no Supabase?");d=r.data}
 else return toast("Entre com o login da equipe.");
 if(!d)return toast("Código incorreto.");
 F=conv(d);cod=c;render()})();return 1};
A.ffechar=()=>{F=null;cod="";render();return 1};
A.fsalvar=()=>{if(!dev)return 1;(async()=>{
 if(demo)demo[cod]=F;
 else{const r=await db.rpc("salvar_ficha_dev",{p_code:cod,p_data:F});if(r.error||!r.data)return toast("Não foi possível salvar. O fichas_dev.sql já foi rodado?")}
 render();toast("Ficha salva.")})();return 1};
document.addEventListener("input",ev=>{const k=ev.target.dataset.f;if(!k||!F||!dev)return;
 const p=k.split("."),ult=p.pop(),o=p.reduce((o,x)=>o[x],F),t=ev.target;
 o[ult]=t.type=="number"?Math.min(+t.max,Math.max(+t.min,+t.value||0)):t.value});
document.addEventListener("click",ev=>{const t=ev.target.closest("[data-a=tab]");if(t&&t.dataset.v!="ficha"){F=null;cod=""}},true);
render();
})();
