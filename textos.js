(()=>{
// tipo: [ordem de quem lidera, descrição extra 1, descrição extra 2]
const X={
"Falta de energia":["Veja o quadro de luz e ligue o gerador de novo","A energia caiu e o local ficou no escuro","O gerador desligou sozinho"],
"Falha de equipamento":["Esquente o sensor e teste de novo","O sensor congelou e não mostra a leitura","O aparelho parou de funcionar"],
"Contaminação":["Isole a área e feche a amostra","Um frasco de amostra foi achado aberto","O lacre de uma amostra quebrou"],
"Danos estruturais":["Prenda a parte solta e feche o buraco","O vento quebrou uma parte da parede","Uma placa se soltou com o vento"],
"Nevasca":["Guarde o que está solto e marque o caminho de volta","A neve está forte e quase não dá para enxergar","O vento aumentou e a neve está cobrindo o caminho"],
"Desabamento no túnel":["Escore o teto antes de abrir a passagem","Uma parte do túnel caiu","O gelo fechou a passagem do túnel"],
"Perfuratriz travada":["Desligue a máquina, esquente a broca e puxe devagar","A broca ficou presa no gelo","A perfuratriz parou e não gira"],
"Bolsão de gás liberado":["Coloque a máscara e tampe o vazamento","Está saindo gás de uma rachadura no gelo","O sensor detectou gás no local"],
"Caso de hipotermia":["Leve a pessoa para um lugar quente e troque a roupa molhada","Um integrante está tremendo muito de frio","Um integrante está com sono e confuso por causa do frio"],
"Estoque médico congelado":["Separe os remédios que congelaram","Alguns remédios congelaram","O armário de remédios ficou frio demais"],
"Crise de estresse":["Converse com calma e deixe a pessoa descansar","Um integrante está muito nervoso","Um integrante não está conseguindo trabalhar"],
"Vazamento no silo":["Tire a comida de perto e tampe o vazamento","Está pingando água em cima das caixas","A água está chegando perto da comida"],
"Porta do silo emperrada":["Derreta o gelo da porta e abra com cuidado","A porta do silo travou com o gelo","Não dá para abrir o silo e pegar a comida"],
"Barraca rasgada":["Remende a barraca e prenda bem","O vento rasgou a barraca","Está entrando neve na barraca"],
"Rações desaparecidas":["Conte a comida de novo","Está faltando comida no estoque","A quantidade de comida não bate com o registro"],
"Oleoduto rompido":["Feche o registro e conserte o cano","O cano quebrou e o combustível está vazando","Tem combustível derramado na neve"],
"Princípio de incêndio":["Pegue o extintor e corte o combustível","Está saindo fumaça perto dos tanques","Começou um fogo perto dos tanques"],
"Bomba congelada":["Esquente a bomba sem usar fogo","A bomba de combustível congelou","A bomba não quer ligar"],
"Freezer de amostras falhando":["Passe as amostras para outra caixa fria","O freezer das amostras está esquentando","O alarme do freezer está tocando"],
"Ave agitada":["Diminua o barulho e a luz e observe de longe","O Opium Bird se assustou com um barulho","O Opium Bird está agitado"],
"Aquecedor desligado":["Veja a energia e ligue o aquecedor","O aquecedor parou e está ficando frio","O alojamento está esfriando rápido"],
"Conflito entre integrantes":["Ouça os dois lados e divida as tarefas","Dois integrantes estão discutindo","A equipe brigou por causa das tarefas"],
"Pista coberta de gelo":["Quebre o gelo e limpe a pista","A pista está cheia de gelo","O avião não consegue pousar por causa do gelo"],
"Carga perdida no pouso":["Procure a caixa perto da área de pouso","Uma caixa caiu longe no pouso","Está faltando uma caixa da entrega"],
"Hangar destelhado":["Prenda o telhado e cubra o que ficou de fora","O vento arrancou parte do telhado do hangar","O hangar ficou sem uma parte do teto"],
"Sinal desconhecido":["Grave o sinal e tente descobrir de onde vem","O rádio pegou um sinal estranho","Tem um barulho desconhecido no rádio"],
"Pegadas não identificadas":["Tire fotos das pegadas sem pisar nelas","Apareceram pegadas estranhas perto do hangar","Alguém ou algo passou perto do hangar"],
"Gerador soterrado por neve":["Tire a neve em volta antes de ligar","A neve cobriu o gerador","O gerador está enterrado na neve"],
"Saída bloqueada":["Limpe a neve da porta","A neve fechou a porta do abrigo","Não dá para sair do abrigo"],
"Água potável congelada":["Derreta a água em vasilhas limpas","A água de beber congelou","Os galões de água viraram gelo"],
"Rota bloqueada":["Ache outro caminho e marque com bandeiras","A neve fechou um caminho","Não dá para passar pela trilha"],
"Gelo instável na trilha":["Feche o trecho e use outro caminho","O gelo está rachando na trilha","Apareceram rachaduras no caminho"],
"Ordem de prioridade":["Atenda primeiro quem corre mais risco","Chegaram vários pedidos ao mesmo tempo","A equipe precisa decidir o que fazer primeiro"],
"Rastro biológico":["Tire fotos e colete usando luvas","Acharam um rastro estranho na neve","Tem uma pena diferente caída na neve"],
"Leitura biológica anormal":["Meça de novo com outro sensor","O sensor mostra algo se mexendo embaixo do gelo","O sensor achou calor embaixo do gelo"],
"Gerador da torre falhando":["Veja os cabos e o filtro do gerador","O gerador da torre está falhando","A energia da torre está indo e voltando"],
"Gerador da torre congelado":["Esquente o motor com cuidado e ligue","O gerador da torre congelou","O gelo travou o gerador da torre"],
"Gerador da torre com pouco combustível":["Leve combustível e abasteça com o gerador desligado","O gerador da torre está quase sem combustível","Falta pouco para acabar o combustível da torre"],
"Gerador da torre parado":["Descubra por que parou e ligue de novo","O gerador da torre parou","A torre ficou sem energia"],
"Nevasca Média":["Fique de olho no tempo e não vá longe","Está caindo uma nevasca na região"],
"Nevasca Forte":["Chame a equipe de volta","A nevasca está forte e dá para ver pouco"],
"Nevasca Intensa":["Pare tudo e fique no abrigo","A nevasca está muito forte, procure abrigo"],
"Integrante ferido":["Veja o machucado e aqueça a pessoa"],"Desaparecimento":["Procure no último lugar onde a pessoa esteve"],"Falta de comunicação":["Vá ao último local informado e teste o rádio"],
"Câmera:":["Veja a gravação e procure marcas no local"],"Instalação: ":["Veja o que estragou, isole a área e conserte"]};
const APO=["Vá com {q} até o local e volte junto com ele.",
"Ajude {q} no local. Não voltem separados.",
"Leve o rádio e a lanterna e acompanhe {q} na ida e na volta.",
"Fique perto de {q} e só volte quando ele voltar.",
"Acompanhe {q}, ajude no serviço e voltem juntos."];
const SUPV=["Monte a dupla, avise em Comunicações e veja se todos voltaram.",
"Escolha quem vai e confira a volta de cada um.",
"Fique na base, fale com a equipe pelo rádio e conte todos na volta.",
"Mande a equipe e anote quem foi e quem voltou."];
Object.assign(TASKS,{
"Agente de Campo":["Olhar a área em volta","Contar os suprimentos","Ver se os caminhos estão seguros","Avisar o comando"],
"Comandante":["Dividir os turnos","Olhar os alertas abertos","Ver como a equipe está","Fazer o relatório do dia"],
"Engenheiro Geral":["Ver o combustível e o gerador","Testar os equipamentos","Olhar a Torre de Sinal","Consertar o que quebrou"],
"Cientista":["Ver se há contaminação","Conferir a temperatura das amostras","Observar o Opium Bird","Anotar as descobertas"],
"Psicólogo":["Ver como está o ânimo da equipe","Conversar com quem precisa","Ver se alguém está estressado","Anotar o que percebeu"],
"Sub Comandante":["Ajudar o Comandante","Ver se os turnos estão sendo cumpridos","Testar o rádio","Passar as novidades ao comando"],
"Médico":["Cuidar dos feridos","Conferir os remédios","Ver se alguém está com muito frio","Atualizar as fichas médicas"],
"Comandante de Campo":["Planejar a saída","Conferir o equipamento","Ver o tempo antes de sair","Confirmar que todos voltaram"]});
const old=parts;
parts=a=>{const l=old(a),t=a.type,k=X[t]?t:t.startsWith("Câmera:")?"Câmera:":"Instalação: ";
const lead=l.findIndex(x=>x[0]!="Comandante"),n=[...String(a.id)].reduce((s,c)=>s+c.charCodeAt(0),0);
return l.map((x,i)=>{let s=x[1];
if(s.startsWith("Supervisione"))s=SUPV[n%SUPV.length]+(t.startsWith("Câmera:")?" Envie um Cientista com escolta.":"");
else if(i==lead&&X[t.startsWith("Câmera:")?"Câmera:":k])s=X[t.startsWith("Câmera:")?"Câmera:":k][0]+".";
else if(/^Acompanhe (o|um) /.test(s))s=APO[(n+i)%APO.length].replace("{q}","o "+l[lead][0]).replace(" de o "," do ").replace(" a o "," ao ");
return[x[0],s]})};
const PADRAO={"Gerador da torre parado":"A Torre de Sinal perdeu energia","Nevasca Média":NV(0)[1],"Nevasca Forte":NV(300)[1],"Nevasca Intensa":NV(999)[1]};
const oldAl=alerta;
alerta=(type,desc,loc,g)=>{const v=X[type];
if(v&&v.length>1){const def=PADRAO[type]||[...EV,...TEV].find(e=>e[0]==type)?.[1];
if(def&&desc.startsWith(def)){const o=v.slice(1),resto=desc.slice(def.length).replace(/^\./,"");desc=o[Math.random()*o.length|0]+"."+resto}}
return oldAl(type,desc,loc,g)};
render();
})();
