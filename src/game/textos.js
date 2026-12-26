(()=>{
const CFG_=()=>!!(window.SUPA||{}).url;
Object.assign(TASKS,{
"Agente de Campo":["Olhar a área em volta","Contar os suprimentos","Ver se os caminhos estão seguros","Avisar o comando"],
"Comandante":["Dividir os turnos","Olhar os alertas abertos","Ver como a equipe está","Fazer o relatório do dia"],
"Engenheiro Geral":["Ver o combustível e o gerador","Testar os equipamentos","Olhar a Torre de Sinal","Consertar o que quebrou"],
"Cientista":["Ver se há contaminação","Conferir a temperatura das amostras","Observar o Opium Bird","Anotar as descobertas"],
"Psicólogo":["Ver como está o ânimo da equipe","Conversar com quem precisa","Ver se alguém está estressado","Anotar o que percebeu"],
"Sub Comandante":["Ajudar o Comandante","Ver se os turnos estão sendo cumpridos","Testar o rádio","Passar as novidades ao comando"],
"Médico":["Cuidar dos feridos","Conferir os remédios","Ver se alguém está com muito frio","Atualizar as fichas médicas"],
"Comandante de Campo":["Planejar a saída","Conferir o equipamento","Ver o tempo antes de sair","Confirmar que todos voltaram"]});
const R={a:"Agente de Campo",e:"Engenheiro Geral",c:"Cientista",m:"Médico",f:"Comandante de Campo",p:"Psicólogo",s:"Sub Comandante",k:"Comandante"};
// título: [locais (índice da base), gravidade, equipe, o que houve, tarefa de cada um na ordem da equipe]
const T={
"Falta de energia":[[3,5,6,9],"Alta","ea","A luz acabou.",["Religar o gerador","Iluminar o local e vigiar em volta"]],
"Aquecedor desligado":[[3,6,9],"Alta","ea","O aquecedor parou e está esfriando.",["Consertar o aquecedor","Levar cobertores e ajudar o engenheiro"]],
"Perfuratriz travada":[[0],"Média","ea","A broca ficou presa no gelo.",["Soltar a broca com cuidado","Vigiar o gelo em volta"]],
"Problema no combustível":[[4],"Crítica","ea","Um cano quebrou e o combustível está vazando.",["Fechar o registro e trocar o cano","Afastar quem estiver perto"]],
"Freezer de amostras falhando":[[5],"Crítica","ec","O freezer das amostras está esquentando.",["Consertar o freezer","Passar as amostras para outra caixa fria"]],
"Abrigo danificado":[[3,6,9],"Alta","ae","O vento rasgou parte do abrigo.",["Cobrir o buraco e tirar a neve","Prender a estrutura"]],
"Silo com problema":[[2],"Média","ae","O gelo travou a porta do silo.",["Tirar o gelo e conferir a comida","Consertar a porta"]],
"Pista coberta de gelo":[[7,8],"Média","ae","A pista está cheia de gelo.",["Quebrar o gelo da pista","Conferir as luzes da pista"]],
"Desabamento no túnel":[[0],"Crítica","fem","Parte do túnel caiu.",["Contar a equipe e tirar todos","Escorar o teto","Atender os feridos"]],
"Princípio de incêndio":[[4],"Crítica","fe","Está saindo fumaça perto dos tanques.",["Afastar a equipe e usar o extintor","Cortar o combustível e a energia"]],
"Bolsão de gás":[[0],"Crítica","cm","Está saindo gás do gelo.",["Medir o gás","Ver se alguém respirou o gás"]],
"Contaminação":[[1,5],"Crítica","cm","Um frasco de amostra foi achado aberto.",["Fechar a amostra e limpar a área","Examinar quem passou pelo local"]],
"Micróbio desconhecido":[[1,5],"Média","cm","Uma amostra mostrou um micróbio que ninguém conhece.",["Analisar a amostra","Ver se há risco para a equipe"]],
"Remédios congelados":[[1],"Alta","mc","Alguns remédios congelaram.",["Separar os remédios","Ver quais ainda podem ser usados"]],
"Alvo na câmera":[[0,2,5,7,8],"Média","ac","A câmera de segurança mostrou o alvo da pesquisa.",["Ir até o local e vigiar","Analisar as imagens e os rastros"]],
"Animal morto":[[3,7,8],"Média","fm","Foi achado o corpo de um animal.",["Isolar o local e ver se há perigo","Examinar o corpo sem tocar sem luvas"]],
"Pegadas estranhas":[[2,8],"Média","fc","Apareceram pegadas que não são da equipe.",["Seguir as pegadas com segurança","Fotografar e medir as pegadas"]],
"Opium Bird agitado":[[5],"Alta","cm","O Opium Bird está agitado.",["Observar a ave e anotar","Ver os sinais vitais da ave"]],
"Caso de hipotermia":[[3,6,9],"Crítica","ma","Um integrante está com muito frio e confuso.",["Aquecer e examinar a pessoa","Levar roupas secas e ajudar no transporte"]],
"Problema na equipe":[[3,6],"Baixa","ps","Dois integrantes discutiram.",["Conversar com os dois","Dividir melhor as tarefas"]],
"Comida faltando":[[2,6],"Média","sa","A contagem da comida não bate.",["Conferir o registro","Contar as caixas de novo"]]};
const N={2:"no",3:"no",5:"no",6:"no",7:"no",8:"no",9:"no"};
const onde=l=>{const i=B.findIndex(b=>b[0]==l);return i<0?(l.startsWith("Torre")?"na ":"em ")+l:(N[i]||"na")+" "+l};
const plural={a:"Agentes de Campo",e:"Engenheiros Gerais",c:"Cientistas",m:"Médicos"};
const chamada=(q,l)=>{const L=onde(l),n=[...q].map(x=>plural[x]||R[x]);
if(q=="cm"||q=="mc")return`Cientistas e Médicos solicitados ${L}.`;
if(q=="ae")return`Solicitando Agentes de Campo e Engenheiros Gerais para manutenção ${L}.`;
if(q=="ea")return`Solicitando Engenheiro Geral com acompanhamento de Agentes de Campo para proteção ${L}.`;
if(q=="ac")return`Acionar Agente de Campo e Cientista para análise ${L}.`;
return`Acionar ${n.slice(0,-1).join(", ")} e ${n.at(-1)} ${L}.`};
const info=t=>{if(t=="Gasolina baixa")return{q:"ea",job:["Repor a gasolina do gerador","Levar os galões e proteger o engenheiro"]};
if(t=="Sem energia")return{q:"eak",job:["Abastecer e religar o gerador","Levar os galões e proteger o engenheiro","Avisar a equipe que as câmeras do local estão sem acesso"]};
if(T[t])return{q:T[t][2],job:T[t][4]};
if(/^Torre \w+ (falhando|parada)$/.test(t))return{q:"ea",job:["Consertar a torre","Acompanhar e proteger o engenheiro"]};
if(t.startsWith("Gerador da torre"))return{q:"ea",job:["Consertar o gerador da torre","Levar ferramentas e combustível e proteger o engenheiro"]};
if(t.startsWith("Nevasca"))return{q:"fa",job:["Chamar quem está fora para o abrigo","Ajudar a trazer a equipe de volta"]};
if(t=="Integrante ferido")return{q:"mf",job:["Atender o ferido","Levar o médico até lá e voltar com o ferido"]};
if(t=="Desaparecimento")return{q:"fam",job:["Procurar a pessoa","Procurar junto com o grupo","Ir junto para atender a pessoa"]};
if(t=="Falta de comunicação")return{q:"fa",job:["Ir ao último local informado","Testar o rádio no caminho"]};
if(t.startsWith("Instalação: "))return{q:"ea",job:["Consertar a instalação","Isolar a área e proteger o engenheiro"]};
return{q:"fa",job:["Ver o que houve","Acompanhar e dar apoio"]}};
const para=x=>x.job[0][0].toLowerCase()+x.job[0].slice(1);
parts=a=>{const x=info(a.type),l=[...x.q].map((c,i)=>[R[c],x.job[i]+"."]).filter(y=>y[0]!=R.k);
l.push([R.k,"Preparar uma equipe para "+para(x)+"."+(a.type=="Sem energia"?" As câmeras do local estão sem acesso.":"")]);return l};
const oldAl=alerta;
alerta=(type,desc,loc,g)=>{if(type=="Alvo na câmera"&&B.some((b,i)=>b[0]==loc&&!lvl(i)))return toast("Sem acesso às câmeras: "+loc+" está sem energia.");
const x=info(type),c=chamada(x.q.replace("k",""),loc);desc=desc.replace(/ ?Acionar:.*$/,"").trim();
if(desc&&!/[.!?]$/.test(desc))desc+=".";
if(/^(Gasolina|Sem energia|Integrante|Desaparecimento|Falta de com)/.test(type))desc=desc+" "+c;else desc=c+" "+(T[type]?desc||T[type][3]:desc);
desc+=" Comandante, prepare uma equipe para "+para(x)+".";
return oldAl(type,desc,loc,g)};
EV.length=0;Object.entries(T).forEach(([t,v])=>EV.push([t,v[3],v[1],v[0][0],R[v[2][0]]]));
window.torreRl=(i,val)=>{const n=RL[i][2],loc="Torre "+n;S.rl[i]=val;
S.al.forEach(a=>{if(a.loc==loc)a.s=OS[2]});
if(val=="Parada")alerta(loc+" parada","A torre parou de funcionar.",loc,"Crítica");
if(val=="Falhando")alerta(loc+" falhando","A torre está com o sinal falhando.",loc,"Alta")};
auto=()=>{const aberto=t=>S.al.some(a=>a.type==t&&a.s!=OS[2]),ok=RL.map((_,i)=>i).filter(i=>S.rl[i]=="Funcionando");
if(ok.length>3&&Math.random()<.15)return torreRl(rnd(ok),Math.random()<.7?"Falhando":"Parada");
const livres=Object.keys(T).filter(t=>!aberto(t));if(!livres.length)return;
const t=rnd(livres),v=T[t],onde=t=="Alvo na câmera"?v[0].filter(i=>lvl(i)>0):v[0];if(onde.length)alerta(t,"",B[rnd(onde)][0],v[1])};
window.checkFuel=()=>{if(CFG_()&&!dev)return false;let mudou=false;B.forEach((b,i)=>{const n=lvl(i),nivel=n==0?2:n<=10?1:0;if(nivel==S.fa[i])return;mudou=true;
const subiu=nivel<S.fa[i];S.fa[i]=nivel;
S.al.forEach(a=>{if(a.loc==b[0]&&(a.type=="Gasolina baixa"||a.type=="Sem energia"||nivel==2&&a.type=="Alvo na câmera"))a.s=OS[2]});
const posto="Posto "+(i+1)+" ("+b[0]+")";
if(nivel==2)alerta("Sem energia",posto+": irresponsivo, geradores irresponsivos, sem energia no local.",b[0],"Crítica");
else if(nivel==1&&!subiu)alerta("Gasolina baixa",posto+" está com gasolina extremamente baixa, é necessário repor a gasolina dos geradores.",b[0],"Alta")});
if(mudou)save();return mudou};
setInterval(()=>{if(checkFuel()&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName))render()},15e3);
A.add=()=>{const t=$("at").value;alerta(t,$("ad").value,$("al").value,$("ag").value)};
render();
})();
