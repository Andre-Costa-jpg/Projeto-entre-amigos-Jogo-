(()=>{
// tipo: [ordem de quem lidera, descrição extra 1, descrição extra 2]
const X={
"Falta de energia":["Abra o quadro elétrico, isole o circuito e religue o gerador por etapas","As luzes piscaram duas vezes e a base mergulhou no escuro","O zumbido do gerador sumiu e o silêncio entregou o problema"],
"Falha de equipamento":["Aqueça o sensor aos poucos, recalibre e compare com um instrumento reserva","O visor congelou num número que não faz sentido","O sensor parou de conversar com o painel"],
"Contaminação":["Isole a bancada, lacre a amostra e descarte tudo o que tocou nela","Um frasco foi encontrado aberto sobre a bancada","O selo da amostra trincou e não se sabe há quanto tempo"],
"Danos estruturais":["Reforce as ancoragens e feche a abertura antes que o vento a aumente","Uma placa do abrigo bate solta a cada rajada","A parede norte estalou e abriu uma fresta"],
"Nevasca":["Recolha o que estiver solto e marque o caminho de volta com sinalizadores","O horizonte sumiu atrás de uma parede branca","Os rastros da equipe estão sendo apagados em minutos"],
"Desabamento no túnel":["Escore o teto, teste o gelo e só então abra passagem","Um estrondo surdo veio do fundo da escavação","Blocos de gelo fecharam o único corredor de acesso"],
"Perfuratriz travada":["Desligue o motor, aqueça a haste e recue a broca devagar","A broca gemeu, soltou fumaça e não gira mais","O permafrost prendeu a perfuratriz como um punho"],
"Bolsão de gás liberado":["Coloque a máscara, meça a concentração e sele a fissura","O medidor disparou junto a uma rachadura que sibila","Um cheiro estranho sobe do gelo recém-perfurado"],
"Caso de hipotermia":["Leve o paciente ao calor, troque as roupas úmidas e aqueça o tronco primeiro","Alguém voltou do turno tremendo e com a fala arrastada","Um integrante está sonolento e confuso depois de horas no frio"],
"Estoque médico congelado":["Separe os frascos atingidos, anote os lotes e proteja o restante","Ampolas amanheceram cobertas de cristais","O armário de remédios perdeu o isolamento durante a noite"],
"Crise de estresse":["Converse em um lugar calmo, escute sem pressa e combine uma pausa","Alguém largou a tarefa e se isolou no alojamento","O cansaço acumulado pesou e um integrante pediu ajuda"],
"Vazamento no silo":["Afaste os mantimentos secos, ache a infiltração e vede","Gotas marcam o teto do silo, bem sobre as caixas","Uma poça congelada avança em direção às rações"],
"Porta do silo emperrada":["Derreta o gelo das dobradiças e force a porta sem empenar","A porta do silo virou um bloco só com o batente","O jantar está preso atrás de dez centímetros de gelo"],
"Barraca rasgada":["Remende a lona, reforce as estacas e transfira os sacos de dormir","A lona estala como vela solta e a neve já entrou","Um rasgo comprido abriu o alojamento ao vento"],
"Rações desaparecidas":["Refaça a contagem caixa por caixa e confira as retiradas","O inventário fechou com pacotes a menos","Há um espaço vazio na prateleira que ninguém explica"],
"Oleoduto rompido":["Feche o registro, contenha o combustível e troque o trecho rompido","Uma mancha escura se espalha pela neve junto aos dutos","A pressão caiu de repente e o cheiro de combustível tomou o ar"],
"Princípio de incêndio":["Corte o combustível, pegue o extintor e combata com o vento às costas","Uma fumaça escura sobe atrás dos tanques","Um estalo elétrico acendeu chamas perto do depósito"],
"Bomba congelada":["Aqueça a carcaça sem chama aberta e teste a partida","A bomba só faz um clique e nada acontece","Uma crosta de gelo travou o rotor da bomba"],
"Freezer de amostras falhando":["Transfira as amostras para a caixa criogênica e registre a temperatura","O alarme do freezer apita sem parar","Gotas na porta mostram que o frio está escapando"],
"Ave agitada":["Reduza luz e ruído e observe de longe, anotando cada reação","O Opium Bird abriu as asas e não desvia os olhos da porta","Um estalo metálico fez a ave vocalizar sem parar"],
"Aquecedor desligado":["Verifique a alimentação, limpe a entrada de ar e religue","A respiração já forma nuvens dentro do alojamento","O termômetro interno cai um grau atrás do outro"],
"Conflito entre integrantes":["Ouça cada lado em separado e redistribua as tarefas com clareza","Vozes alteradas interromperam a refeição","Dois integrantes discordam sobre quem cobre o turno da noite"],
"Pista coberta de gelo":["Quebre a crosta, espalhe material de tração e reacenda as luzes","A pista virou um espelho","O avião de apoio não terá onde frear"],
"Carga perdida no pouso":["Siga o rastro da queda, marque a área e recupere a caixa","Um paraquedas laranja sumiu atrás de um monte de neve","A contagem da carga acusou um volume a menos"],
"Hangar destelhado":["Prenda as chapas soltas e proteja o que ficou exposto","Chapas do telhado voaram pelo pátio","O hangar abriu como uma lata com a ventania"],
"Sinal desconhecido":["Grave a transmissão, anote a frequência e tente localizar a origem","Três pulsos curtos se repetem numa frequência sem dono","A velha torre emitiu som, e ela deveria estar desligada"],
"Pegadas não identificadas":["Fotografe os rastros com uma escala e siga sem apagá-los","Marcas fundas circulam o hangar e param de repente","Rastros frescos não batem com nenhuma bota da equipe"],
"Gerador soterrado por neve":["Cave ao redor, libere as saídas de ar e só depois religue","Só a ponta do escapamento aparece sobre a neve","Um monte branco engoliu o gerador durante a noite"],
"Saída bloqueada":["Abra um vão de ventilação primeiro e depois limpe a porta","A porta não se move um centímetro","A neve cobriu a saída até a altura do teto"],
"Água potável congelada":["Derreta o gelo em recipientes limpos e isole os reservatórios","Os galões soam como pedra ao serem batidos","Não sai uma gota da torneira do abrigo"],
"Rota bloqueada":["Trace um desvio, teste o terreno e marque com bandeiras","Um monte de neve cortou a trilha habitual","O caminho de ontem não existe mais"],
"Gelo instável na trilha":["Sonde o gelo com cuidado, isole o trecho e abra um desvio","Um estalo correu sob os pés no meio do caminho","Fendas finas cruzam a rota entre as bases"],
"Ordem de prioridade":["Liste os pedidos, classifique por risco à vida e distribua a equipe","Duas bases pedem ajuda ao mesmo tempo","O rádio acumulou chamados e alguém terá que esperar"],
"Rastro biológico":["Fotografe, colete com luvas e etiquete local e horário","Uma pluma escura surgiu longe de onde a ave está","Há marcas orgânicas congeladas junto à trilha"],
"Leitura biológica anormal":["Repita a leitura com outro sensor antes de se aproximar","Algo pulsa no gráfico, vindo de baixo do gelo","O sensor registrou calor onde só deveria haver frio"],
"Gerador da torre falhando":["Troque o filtro, revise os cabos e acompanhe a tensão","A luz da torre pisca em ritmo irregular","O gerador engasga e o sinal vai e volta"],
"Gerador da torre congelado":["Aqueça o bloco do motor com cuidado e tente a partida","Uma camada de gelo cobre o motor da torre","A partida só arranca um gemido metálico"],
"Gerador da torre com pouco combustível":["Leve galões, abasteça com o motor desligado e anote o nível","O ponteiro do tanque encostou na reserva","A torre está funcionando com as últimas gotas"],
"Gerador da torre parado":["Encontre a causa da parada e restaure a energia da torre","A torre apagou e o rádio virou só chiado","Nenhuma luz acesa no alto da torre"],
"Nevasca Média":["Acompanhe o radar e encurte as saídas"],"Nevasca Forte":["Chame as equipes de volta e use cordas de guia"],"Nevasca Intensa":["Suspenda tudo, conte as pessoas e mantenha todos no abrigo"],
"Integrante ferido":["Avalie respiração e sangramento, estabilize e aqueça o ferido"],"Desaparecimento":["Refaça o último trajeto e chame em intervalos regulares"],"Falta de comunicação":["Vá ao último local informado e teste o rádio pelo caminho"],
"Câmera:":["Reveja a gravação, depois procure penas, pegadas ou marcas no ponto exato"],"Instalação: ":["Inspecione a instalação, isole a área de risco e faça o reparo"]};
const APO=["Siga junto com {q} até o ponto da ocorrência, cuide das ferramentas e só retorne ao lado dele.",
"Você é a segunda dupla de olhos: fique perto de {q}, vigie o entorno e voltem juntos.",
"Leve lanterna e rádio, acompanhe {q} na ida e na volta e nunca se separem.",
"Dê cobertura a {q}: confira o caminho, ajude no local e encerrem a saída juntos.",
"Faça dupla com {q}, avise qualquer mudança no clima e regressem lado a lado."];
const SUPV=["Monte a dupla, avise pelo canal de Comunicações e só dê baixa quando todos voltarem.",
"Escolha quem vai, combine um horário de retorno e confirme a chegada de cada um.",
"Coordene da base: despache o time, acompanhe pelo rádio e faça a chamada na volta.",
"Dê a ordem de saída, registre quem foi e confira se voltaram completos."];
Object.assign(TASKS,{
"Agente de Campo":["Percorrer o perímetro e anotar o que mudou","Abrir as caixas e contar o estoque","Testar o gelo das trilhas","Passar o informe ao comando"],
"Comandante":["Montar a escala de hoje","Priorizar os alertas pendentes","Fazer a chamada da equipe","Fechar o diário da expedição"],
"Engenheiro Geral":["Medir o combustível e ouvir o motor","Pôr as máquinas à prova","Vistoriar antena e cabos da torre","Consertar o que o vento castigou"],
"Cientista":["Procurar sinais de contaminação","Ler o termômetro das amostras","Anotar o humor do Opium Bird","Arquivar os achados do dia"],
"Psicólogo":["Medir o clima do grupo","Abrir espaço para quem quer conversar","Notar quem anda calado ou exausto","Registrar o que foi percebido"],
"Sub Comandante":["Dividir a carga com o Comandante","Ver se os turnos estão de pé","Fazer um teste de rádio","Levar as novidades ao comando"],
"Médico":["Cuidar de quem se machucou","Abrir a maleta e checar validades","Procurar dedos dormentes e tremores","Atualizar as fichas de saúde"],
"Comandante de Campo":["Desenhar a rota de saída","Revisar mochilas e cordas","Ler o céu antes de partir","Contar um por um na volta"]});
const old=parts;
parts=a=>{const l=old(a),t=a.type,k=X[t]?t:t.startsWith("Câmera:")?"Câmera:":"Instalação: ";
const lead=l.findIndex(x=>x[0]!="Comandante"),n=[...String(a.id)].reduce((s,c)=>s+c.charCodeAt(0),0);
return l.map((x,i)=>{let s=x[1];
if(s.startsWith("Supervisione"))s=SUPV[n%SUPV.length]+(t.startsWith("Câmera:")?" Envie um Cientista com escolta.":"");
else if(i==lead&&X[t.startsWith("Câmera:")?"Câmera:":k])s=X[t.startsWith("Câmera:")?"Câmera:":k][0]+".";
else if(/^Acompanhe (o|um) /.test(s))s=APO[(n+i)%APO.length].replace("{q}","o "+l[lead][0]).replace(" de o "," do ").replace(" a o "," ao ");
return[x[0],s]})};
const oldAl=alerta;
alerta=(type,desc,loc,g)=>{const v=X[type];
if(v&&v.length>1){const def=[...EV,...TEV].find(e=>e[0]==type)?.[1]||(type=="Gerador da torre parado"?"A Torre de Sinal perdeu energia":"");
if(def&&desc.startsWith(def)){const o=[def,v[1],v[2]];desc=o[Math.random()*o.length|0]+desc.slice(def.length)}}
return oldAl(type,desc,loc,g)};
render();
})();
