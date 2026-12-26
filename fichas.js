(()=>{
let F=null,cod="";
const demo=window.DEMO_FICHAS,EST=["Saudável","Ferido","Exposto","Incubando","Tomado"];
const li=a=>`<ul>${a.map(x=>`<li>${e(x)}</li>`).join("")}</ul>`;
V.ficha=["Fichas",()=>!F?card(`<h2>Sua ficha</h2><p>Digite o seu código de acesso.</p><div class="r"><input id="fc" type="password" autocomplete="off" aria-label="Código da ficha" placeholder="Código">${btn("fabrir","Abrir ficha")}</div>`):
card(`<h2>${e(F.nome)}</h2><p>${e(F.classe)}<br><small>${e(F.origem)}</small></p><div class="tiles">${["Social","Inteligência","Físico"].map((n,i)=>`<div><b>${e(F.attr[i])}</b>${n}</div>`).join("")}</div>${btn("ffechar","Fechar ficha")}`)+
`<div class="g">${card(`<h3>Habilidades</h3>${li(F.hab)}<h3>Passivas</h3>${li(F.pas)}`)}${card(`<h3>Perícias</h3>${li(F.per.split(", "))}`)}${card(`<label>Condição<br><select data-f="estado">${opts(EST,F.estado)}</select></label><label>Inventário<textarea data-f="inv">${e(F.inv)}</textarea></label><label>Anotações<textarea data-f="notas">${e(F.notas)}</textarea></label>${btn("fsalvar","Salvar ficha")}`)}</div>`];
A.fabrir=()=>{const c=$("fc").value.trim().toUpperCase();if(!c)return 1;(async()=>{
let d=null;if(demo)d=demo[c];else if(user){const r=await db.rpc("abrir_ficha",{p_code:c});if(r.error)return toast("Não foi possível abrir. O fichas.sql já foi rodado no Supabase?");d=r.data}else return toast("Entre com o login da equipe.");
if(!d)return toast("Código incorreto.");F=d;cod=c;render()})();return 1};
A.ffechar=()=>{F=null;cod="";render();return 1};
A.fsalvar=()=>{(async()=>{if(!demo){const r=await db.rpc("salvar_ficha",{p_code:cod,p_estado:F.estado,p_inv:F.inv,p_notas:F.notas});if(r.error||!r.data)return toast("Não foi possível salvar.")}toast("Ficha salva.")})();return 1};
document.addEventListener("input",ev=>{const k=ev.target.dataset.f;if(k&&F)F[k]=ev.target.value});
document.addEventListener("click",ev=>{const t=ev.target.closest("[data-a=tab]");if(t&&t.dataset.v!="ficha"){F=null;cod=""}},true);
render();
})();
