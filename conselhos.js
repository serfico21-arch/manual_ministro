/* Ajuda e conselhos para o pregador: textos e treinos. Tudo fica guardado só neste aparelho. */
{
const $=i=>document.getElementById(i),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
let D={};try{D=JSON.parse(localStorage.getItem('mm-treino'))||{}}catch{}
const salva=()=>{try{localStorage.setItem('mm-treino',JSON.stringify(D))}catch{}};

/* ---------- Conselhos ---------- */
const T={
at:[['Os primeiros dois minutos',['Olhe para o povo e respire antes de falar.','Comece com uma pergunta, uma cena ou um objeto.','Não comece pedindo desculpas nem dizendo que não se preparou.','Diga logo do que a mensagem vai falar.']],
['Conte como se estivesse lá',['Diga o que se via, ouvia e sentia: o vento, a poeira, o silêncio.','Use o tempo presente: "Pedro olha para as ondas e começa a afundar".','Avise quando estiver imaginando: "Imagine a cena...".','Não acrescente fatos que a Bíblia não conta.']],
['Use coisas que se pegam',['Uma chave, um pão, uma semente, uma lâmpada.','Mostre só na hora certa. Depois guarde.','Um objeto por sermão é suficiente.']],
['Acorde a atenção no meio',['Mude alguma coisa a cada poucos minutos: o tom, o lugar ou o tipo de fala.','Depois de explicar, conte. Depois de contar, pergunte.','Fique três segundos em silêncio antes da frase mais forte.','Peça ao povo que leia o versículo com você.']],
['Fale com uma pessoa',['Diga "você", não "as pessoas".','Fale da segunda-feira: trabalho, conta, filho, saúde.','Use exemplos seus com simplicidade. Não faça de você o herói.','Nunca conte segredo de aconselhamento, nem sem dizer o nome.']],
['Faça o povo guardar',['Repita a frase principal pelo menos três vezes.','Peça que repitam com você, uma vez só.','Ao mudar de ponto, lembre o anterior: "Ele vê. Agora, Ele ouve".']],
['Se o povo ficou distraído',['Não brigue. Baixe a voz ou faça uma pausa.','Dê um passo para mais perto.','Faça uma pergunta simples.','Se já passou do tempo, vá para o fim.']],
['Terminar bem',['Repita a frase principal.','Mostre Jesus e faça um só convite, bem claro.','Quando disser "para terminar", termine mesmo.','Tenha a última frase guardada.']]],
or:[['Falar com clareza',['Fale mais devagar do que parece natural.','Diga o fim das palavras.','Use frases curtas. Uma ideia por frase.','Olhe para quem está no fundo e fale para essa pessoa.']],
['Fazer pausas',['Pare depois de ler o versículo.','Pare depois de uma pergunta.','Pare depois da frase principal e conte até três.','Troque "né", "então" e "aí" por silêncio.']],
['Dar vida à voz',['Baixo e lento para o que é sério.','Mais rápido para contar uma ação.','Firme para afirmar uma promessa.','Guarde a força para poucos momentos. Gritar o tempo todo cansa e perde o efeito.']],
['Ler a Bíblia em voz alta',['Leia antes, em casa, pelo menos três vezes.','Marque as pausas com um traço a lápis.','Treine os nomes difíceis.','Anuncie o texto duas vezes e espere o povo achar.']],
['Usar o microfone',['Teste antes do culto.','Deixe perto da boca, a uns quatro dedos, sempre na mesma distância.','Afaste um pouco quando falar forte.','Não bata nem sopre. Diga uma frase para testar.']],
['Cuidar da voz',['Beba água aos poucos, durante o dia.','Aqueça antes com "hummm" bem leve.','Não force quando estiver rouco.','Descanse a voz depois do culto.']]],
po:[['Os olhos',['Olhe para uma pessoa até acabar a frase. Depois passe para outra.','Divida o salão em três partes: esquerda, meio e direita.','Escolha um rosto amigo em cada parte.','Se olhar nos olhos incomoda, olhe para a testa. Ninguém percebe.']],
['As mãos',['Mãos abertas: convite e verdade.','Contar nos dedos: ajuda o povo a seguir os pontos.','Mão no peito: algo pessoal.','Evite apontar o dedo para alguém.','Sem saber o que fazer? Descanse as mãos nas bordas do púlpito.']],
['Os pés',['Pés na largura dos ombros, com o peso nos dois.','Joelhos soltos, sem travar.','Ande só quando mudar de ponto. Depois pare e fale.','Não fique balançando.']],
['Pregar sem cansar',['Se cansar, sente. Um banco alto resolve bem.','Apoie-se de leve no púlpito, sem debruçar.','Use sapato firme e confortável.','Deixe água ao alcance da mão.']],
['O papel e os óculos',['Leve uma folha só, com letra grande.','Escreva palavras, não frases inteiras.','Pinte os versículos de uma cor.','Levante a folha em vez de baixar a cabeça.','Confira antes se a luz do púlpito é boa.']],
['O rosto e a roupa',['Deixe o rosto combinar com a mensagem.','Um sorriso leve no começo aproxima.','Roupa limpa, confortável e que não chame mais atenção que a Palavra.','Esvazie os bolsos e silencie o celular.']]],
ca:[['Mude a frase na cabeça',['Em vez de "vou errar", diga: "Eu me preparei, e Deus está comigo".','Em vez de "estou nervoso", diga: "Meu corpo está se preparando".','Em vez de "vão me julgar", diga: "Vim servir estas pessoas".']],
['Volte para o agora: 5, 4, 3, 2, 1',['Veja 5 coisas ao redor.','Sinta 4 coisas: os pés no chão, a roupa, a cadeira, a Bíblia.','Ouça 3 sons.','Perceba 2 cheiros.','Beba 1 gole de água.']],
['Solte o corpo',['Abra e feche as mãos devagar.','Deixe os ombros caírem.','Solte o queixo e a testa.','Mexa os dedos dos pés dentro do sapato.','Faça tudo leve, sem força.']],
['Imagine dando certo',['Feche os olhos por um minuto.','Veja você entrando com calma.','Ouça a sua primeira frase saindo bem.','Veja alguém sendo ajudado pela mensagem.','Termine com uma oração curta.']],
['Tire os olhos de você',['Pense em uma pessoa que precisa dessa palavra.','Ore por ela antes de subir.','O povo não veio ver perfeição. Veio ouvir a Deus.']],
['Comece com apoio',['Chegue cedo e fique um pouco no púlpito vazio.','Escolha três rostos amigos.','Saiba de cor só a primeira frase.','Comece lendo o texto bíblico. Ler ajuda a firmar a voz.']],
['Mão tremendo',['Apoie as mãos no púlpito.','Use papel firme ou deixe a folha na mesa.','Se puder, deixe o microfone no pedestal.']],
['Voz tremendo ou boca seca',['Solte o ar antes de falar.','Fale mais baixo e mais devagar.','Beba água sem pressa. Ninguém repara.']],
['Coração acelerado',['Pare entre as frases e solte o ar devagar.','Costuma diminuir depois dos primeiros minutos.','Evite muito café antes do culto.','Se não passar, ou vier dor, tontura ou falta de ar, pare e peça ajuda.']],
['Perca o medo aos poucos',['Primeiro, fale sozinho.','Depois, para uma pessoa da família.','Depois, para três ou quatro amigos.','Depois, faça uma leitura curta no culto.','Suba um degrau de cada vez.']],
['Entregue a Deus',['Leia Filipenses 4.6-7 em voz alta.','Ore: "Senhor, acalma o meu coração e fala por mim".','Cante baixinho um hino que você ama.','Moisés e Jeremias também tiveram medo de falar. Deus foi com eles (Êxodo 4.10-12; Jeremias 1.6-8).']]],
me:[['Como a memória funciona',['Ler muitas vezes ajuda pouco. Tentar lembrar ajuda muito.','Feche o papel e conte com as suas palavras.','Errar no treino é bom. Confira e tente de novo.','Treine um pouco por dia, em dias diferentes.']],
['Imagem forte',['Troque a ideia por uma cena que dá para ver.','"Deus sustenta" vira uma mão enorme segurando a casa.','Quanto mais diferente a cena, melhor ela gruda.']],
['A própria Bíblia lembra você',['Tire os pontos dos versículos, na ordem.','Pinte na Bíblia uma palavra de cada ponto.','Esqueceu? Leia o próximo versículo. O ponto está ali.']],
['Uma palavra com as letras',['Junte a primeira letra de cada ponto.','Exemplo: Perdão, Amor e Zelo formam PAZ.','Se não formar palavra, não force. Use a casa.']],
['Uma mão, cinco dedos',['Polegar: começo.','Indicador, médio e anelar: os 3 pontos.','Mínimo: fim.','Toque cada dedo, com discrição, enquanto prega.']],
['Desenhar o sermão',['Faça um desenho simples para cada ponto. Não precisa ser bonito.','Olhe a folha por um minuto e vire.','Conte o sermão olhando só para os desenhos na cabeça.']],
['Escrever à mão',['Escreva o esboço em uma folha pequena.','Vire a folha e escreva de novo, sem olhar.','Compare as duas.']],
['Andar e falar',['Caminhe devagar, dizendo um ponto em cada cômodo.','O corpo ajuda a cabeça a lembrar.']],
['Ensinar alguém',['Conte a mensagem a uma pessoa em dois minutos.','Onde você travou, é ali que precisa treinar.']],
['Dormir bem',['Repasse as palavras antes de dormir, sem celular.','Diga de novo ao acordar.','O sono ajuda a fixar. Não vire a noite estudando.']]]};
for(const e of document.querySelectorAll('[data-t]'))e.innerHTML=T[e.dataset.t].map(g=>`<details><summary>${g[0]}</summary><ul>${g[1].map(x=>`<li>${x}</li>`).join('')}</ul></details>`).join('');

const IDEIAS=[['Pergunta','"Quem aqui já esperou uma resposta que demorou a chegar?"','Boa para falar de fé e oração.'],['Cena','"São três da manhã. A casa está em silêncio, mas você não consegue dormir."','Boa para falar de paz e confiança.'],['Objeto','Mostre uma chave: "Isto é pequeno, mas abre uma porta enorme."','Boa para falar de obediência.'],['Contraste','"Todos viam um menino com uma funda. Deus via um rei."','Boa para Davi, em 1 Samuel 16 e 17.'],['Silêncio','Leia o versículo, feche a Bíblia e fique três segundos calado.','Boa para textos fortes.'],['Frase incompleta','"Se Deus é por nós..." e deixe o povo completar.','Boa para Romanos 8.31.'],['Problema','"Há uma palavra que muita gente não consegue dizer: perdoo."','Boa para falar de perdão.'],['Convite para imaginar','"Imagine que você está no barco. A água já molha os seus pés."','Boa para Marcos 4.35-41.'],['Objeto','Mostre um pão: "Todo mundo sabe o que é ter fome."','Boa para João 6.35.'],['Pergunta','"Se Jesus batesse à sua porta hoje, o que Ele acharia em casa?"','Boa para Lucas 19.1-10.'],['Promessa','"Hoje quero lhe mostrar três coisas que Deus faz quando você clama."','Boa quando o tempo é curto.'],['Volta no tempo','"Vamos entrar numa prisão, à meia-noite. Dois homens feridos estão cantando."','Boa para Atos 16.25.']];
let ni=Math.floor(Date.now()/864e5)%IDEIAS.length;const ideia=()=>{const x=IDEIAS[ni];$('ide').innerHTML=`<mark>${x[0]}</mark><br>${x[1]}<br><span style="font-size:17px">${x[2]}</span>`};ideia();$('io').onclick=()=>{ni=(ni+1)%IDEIAS.length;ideia()};

/* ---------- Listas de marcar ---------- */
const lista=(el,k,its,fim)=>{D[k]||={};$(el).innerHTML=its.map((x,i)=>`<label class="ck"><input type="checkbox" data-i="${i}"${D[k][i]?' checked':''}><span>${x}</span></label>`).join('');$(el).onchange=e=>{D[k][e.target.dataset.i]=e.target.checked;salva();fim?.()}};
const hoje=new Date().toLocaleDateString('pt-BR');if(D.dia!==hoje){D.antes={};D.dia=hoje}
lista('antes','antes',['Orei e entreguei a mensagem a Deus.','Comi algo leve.','Tenho água por perto.','Testei o microfone.','A Bíblia está marcada.','Meu papel e meus óculos estão comigo.','Sei a primeira frase.','Sei a última frase.','Conversei com alguém antes do culto.']);
const DIAS=['<b>Segunda</b>Descansar. Faz parte do trabalho.','<b>Terça</b>Ler o texto cinco vezes, em voz alta.','<b>Quarta</b>Achar a frase principal.','<b>Quinta</b>Montar os 3 pontos, com uma imagem em cada um.','<b>Sexta</b>Treinar a memória e contar o sermão a alguém.','<b>Sábado</b>Fazer um ensaio com o relógio e dormir cedo.','<b>Domingo</b>Orar, respirar e pregar.'];
const sem=()=>{const n=DIAS.filter((_,i)=>D.sem?.[i]).length;$('sr').textContent=n===7?'Semana completa. Que Deus dê fruto!':n?`Você já fez ${n} de 7 dias.`:'Uma tarefa pequena por dia. Se pular um dia, siga em frente.'};lista('sem','sem',DIAS,sem);sem();$('sl').onclick=()=>{D.sem={};salva();lista('sem','sem',DIAS,sem);sem()};

/* ---------- Respiração: 4 para dentro e 6 para fora, ou o ritmo que o pastor achou na calibragem. Nunca prende o ar ---------- */
const PADRAO={ent:4,sai:6},MINC=4,MAXC=13; // tempos em segundos; MINC e MAXC limitam a volta inteira
let bt=0,cal=null; // bt: relógio da esfera; cal: calibragem em andamento
const ritmo=()=>D.resp?.ent>0&&D.resp?.sai>0?D.resp:PADRAO,seg=n=>String(n).replace('.',',');
const bola=(e,t)=>{const i=document.querySelector('.sopro i');i.style.transitionDuration=t+'s';i.style.transform=`scale(${e})`};
const meio=v=>Math.round(v*2)/2,entre=(v,a,b)=>Math.min(b,Math.max(a,v));
// divide a volta em puxar e soltar; r = quantas vezes soltar é maior que puxar
const divide=(c,r)=>{c=meio(entre(c,MINC,MAXC));const ent=meio(c/(1+r));return{ent,sai:c-ent}};
const botoes=l=>{$('rb').innerHTML=l.map(([n,r,forte])=>`<button class="b${forte?'':' s'}" type="button" data-n="${n}">${r}</button>`).join('')};
function paraB(m='Pronto?',b='Começar'){clearInterval(bt);bt=0;cal=null;window.MMOcupado=false;$('bt').textContent=m;$('bi').textContent=b;$('bi').hidden=false;bola(.6,1);
 const r=ritmo();$('rt').innerHTML=D.resp?`<b>O seu ritmo:</b> puxe em ${seg(r.ent)} e solte em ${seg(r.sai)} segundos.`:'Cada pessoa tem o seu ritmo. Ache o seu em uns 3 minutos, num momento calmo.';
 botoes(D.resp?[['mais','Mais devagar'],['menos','Mais rápido'],['cal','Calibrar de novo']]:[['cal','Achar o meu ritmo']])}
// guia n respirações e chama fim
function sopra({ent,sai},n,fim){clearInterval(bt);const ini=performance.now(),c=ent+sai;let fase='';
 const p=()=>{const t=(performance.now()-ini)/1000;if(t>=c*n){clearInterval(bt);bt=0;return fim()}
  const x=t%c,puxa=x<ent,f=Math.floor(t/c)+(puxa?'p':'s');if(f!==fase){fase=f;puxa?bola(1,ent):bola(.6,sai)}
  $('bt').innerHTML=(puxa?'Puxe o ar':'Solte devagar')+`<small>${Math.ceil((puxa?ent:c)-x)}</small>`};bt=setInterval(p,100);p()}

/* Calibragem. Passo 1: mede a respiração normal pelos toques. Passo 2: alonga aos poucos e para onde ainda é confortável. */
function calibra(){paraB();cal={passo:1,q:[]};window.MMOcupado=true;$('bt').textContent='Do seu jeito';$('bi').textContent='Comecei a puxar';
 $('rt').innerHTML='<b>Passo 1 de 2.</b> Sente e respire normal, sem forçar. Toque no botão cada vez que começar a puxar e cada vez que começar a soltar o ar.';botoes([['sai','Parar']])}
function toque(){const q=cal.q,t=performance.now();if(q.length&&t-q.at(-1)<400)return; // toque duplo sem querer
 q.push(t);const puxando=q.length%2===1;bola(puxando?1:.6,2);
 if(q.length<9){$('bi').textContent=puxando?'Comecei a soltar':'Comecei a puxar';$('bt').innerHTML=`${puxando?'Puxando':'Soltando'}<small>${Math.ceil(q.length/2)} de 4</small>`;return}
 // 4 respirações; a primeira não conta, porque ainda é de costume
 const med=a=>a.sort((x,y)=>x-y)[1],d=q.slice(1).map((x,i)=>(x-q[i])/1000),e=med([d[2],d[4],d[6]]),s=med([d[3],d[5],d[7]]);
 if(e<.7||s<.7||e+s>20){calibra();$('rt').innerHTML='<b>Não deu para medir.</b> Vamos de novo, com calma. Toque só quando começar a puxar e quando começar a soltar.';return}
 cal={passo:2,r:entre(s/e,1.2,1.8),c:entre((e+s)*1.25,5,10),bom:null};testa()}
function testa(){$('bi').hidden=true;botoes([['sai','Parar']]);$('rt').innerHTML='<b>Passo 2 de 2.</b> Acompanhe a esfera, de leve, sem encher demais o peito.';
 sopra(divide(cal.c,cal.r),3,()=>{bola(.6,1);$('bt').textContent='Como foi?';$('rt').innerHTML='<b>Como foi essa respiração?</b> Respire normal enquanto escolhe.';botoes([['facil','Fácil, posso ir mais devagar'],['boa','Boa assim',1],['dificil','Faltou ar ou foi difícil'],['sai','Parar']])})}
function guarda(c,fala){const r=cal?cal.r:ritmo().sai/ritmo().ent;D.resp=divide(c,r);salva();paraB();if(fala)$('rt').innerHTML=`<b>${fala}</b><br>`+$('rt').innerHTML}
const PRONTO='Pronto! Este ritmo está guardado.';
const ACAO={cal:calibra,sai:()=>paraB(),tenta:testa,
 boa:()=>guarda(cal.c,PRONTO),
 facil:()=>{if(cal.c>=MAXC)return guarda(cal.c,PRONTO);cal.bom=cal.c;cal.c=Math.min(MAXC,cal.c*1.25);testa()},
 dificil:()=>{if(cal.bom)return guarda(cal.bom,'Pronto! Fiquei com o ritmo anterior, que foi fácil para você.');
  if(cal.c<=MINC){paraB();$('rt').innerHTML='<b>Hoje não force.</b> Respire do seu jeito normal e tente outro dia. Se a falta de ar não passar, procure ajuda médica.';return}
  cal.c=Math.max(MINC,cal.c*.8);$('bt').textContent='Descanse';$('rt').innerHTML='<b>Tudo bem.</b> Respire do seu jeito até ficar confortável. Depois tente um ritmo mais curto.';botoes([['tenta','Tentar mais curto',1],['sai','Parar']])},
 mais:()=>muda(1),menos:()=>muda(-1)};
function muda(x){const r=ritmo(),c=r.ent+r.sai+x;if(c<MINC||c>MAXC){$('rt').innerHTML=x>0?'<b>Este já é o ritmo mais devagar.</b>':'<b>Este já é o ritmo mais rápido.</b>';return}guarda(c)}
$('rb').onclick=e=>{const b=e.target.closest('[data-n]');if(b)ACAO[b.dataset.n]()};
$('bi').onclick=()=>{if(cal)return toque();if(bt)return paraB();const r=ritmo();$('bi').textContent='Parar';botoes([]);sopra(r,Math.max(3,Math.round(50/(r.ent+r.sai))),()=>paraB('Muito bem','Mais uma vez'))};
paraB();

/* ---------- Voz ---------- */
const VOZ=[['1. Aquecer','Um minuto.','Boca fechada, faça <mark>hummm</mark> bem leve.<br>Vibre os lábios: <mark>brrrr</mark>.<br>Boceje e solte os ombros.'],['2. Abrir a boca','Leia devagar, exagerando as vogais.','A, É, Ê, I, Ó, Ô, U.<br>Pai, céu, fé, luz, amor, perdão, salvação.'],['3. Falar claro','Comece devagar. Só depois aumente.','O rato roeu a roupa do rei de Roma.<br>Três pratos de trigo para três tigres tristes.<br>O povo de Deus prossegue sem perder a paz.'],['4. Fazer pausa','Em cada traço, pare e conte: um, dois.','Deus <mark>/</mark> não esqueceu de você. <mark>/</mark><br>Ele viu <mark>/</mark> a sua lágrima. <mark>/</mark><br>Ele ouviu <mark>/</mark> a sua oração. <mark>/</mark>'],['5. Dar peso à palavra','Leia três vezes. Em cada vez, dê força à palavra em cor.','<mark>Jesus</mark> salva hoje.<br>Jesus <mark>salva</mark> hoje.<br>Jesus salva <mark>hoje</mark>.'],['6. Mudar o tom','Leia cada linha de um jeito.','<mark>Baixo:</mark> Era noite, e o barco balançava.<br><mark>Rápido:</mark> O vento crescia, a água entrava!<br><mark>Firme:</mark> Jesus se levantou.<br><mark>Bem calmo:</mark> E houve paz.']];
$('ex').innerHTML=VOZ.map(v=>`<details><summary>${v[0]}</summary><p>${v[1]}</p><div class="ler">${v[2]}</div></details>`).join('');

/* ---------- Meu sermão: a mesma ficha serve para o cartão, a memória e o relógio ---------- */
const MAXP=10,vazio=()=>({titulo:'',ref:'',frase:'',ini:'',p:[{t:'',i:''},{t:'',i:''},{t:'',i:''}],fim:''});
if(!D.s||!Array.isArray(D.s.p))D.s=vazio();
const cp=(k,r,ph)=>`<label>${r}<input data-k="${k}" value="${esc(D.s[k])}" placeholder="${ph}"></label>`;
function ficha(){$('fm').innerHTML=cp('titulo','Título','Ex.: Deus desce para ajudar')+cp('ref','Texto bíblico','Ex.: Êxodo 3.7-8')+cp('frase','A frase principal','Até 12 palavras')+cp('ini','Primeira frase','Ex.: Você já chorou sem ninguém perceber?')
 +D.s.p.map((x,i)=>`<div class="pt"><label>Ponto ${i+1}<input data-p="${i}" data-c="t" value="${esc(x.t)}" placeholder="${['Ex.: Ele vê','Ex.: Ele ouve','Ex.: Ele desce'][i]||''}"></label><label>Imagem do ponto ${i+1}<input data-p="${i}" data-c="i" value="${esc(x.i)}" placeholder="${['Ex.: olho','Ex.: ouvido','Ex.: escada'][i]||''}"></label></div>`).join('')+cp('fim','Última frase','Ex.: Fale com Deus hoje.');$('mp').disabled=D.s.p.length>=MAXP;$('me').disabled=D.s.p.length<2;mostraS()}
$('fm').oninput=e=>{const d=e.target.dataset;if(d.k)D.s[d.k]=e.target.value;else D.s.p[d.p][d.c]=e.target.value;salva();mostraS()};
$('mp').onclick=()=>{D.s.p.push({t:'',i:''});salva();ficha()};
$('me').onclick=()=>{const u=D.s.p.at(-1);if((u.t||u.i)&&!confirm('Tirar o último ponto?'))return;D.s.p.pop();salva();ficha()};
$('li').onclick=()=>{if(cheio()&&!confirm('Apagar esta ficha e começar outra?'))return;D.s=vazio();salva();ficha();$('fm').scrollIntoView()};
$('im').onclick=()=>{document.body.classList.add('so-cartao');print()};addEventListener('afterprint',()=>document.body.classList.remove('so-cartao'));
const cheio=()=>Object.values(D.s).some(v=>typeof v==='string'&&v.trim())||D.s.p.some(x=>x.t.trim()||x.i.trim());
const pts=()=>D.s.p.filter(x=>x.t.trim()||x.i.trim());
function mostraS(){const s=D.s,p=pts(),np=s.frase.trim().split(/\s+/).filter(Boolean).length,pri=p.map(x=>x.t.trim().split(/\s+/)[0].toLowerCase());
 const c=[[np>0&&np<=12,!np?'Escreva a frase principal.':np<=12?`A frase principal tem ${np} ${np>1?'palavras':'palavra'}. Está boa.`:`A frase principal tem ${np} palavras. Tente chegar a 12.`],
 [p.length>0&&p.length<=4,!p.length?'Escreva os pontos.':p.length<=4?`${p.length} ${p.length>1?'pontos':'ponto'}. Fácil de seguir.`:`${p.length} pontos pesam na memória. Tente juntar em 3.`],
 [p.length>0&&p.every(x=>x.i.trim()),p.length&&p.every(x=>x.i.trim())?'Todos os pontos têm uma imagem.':'Dê uma imagem a cada ponto.'],
 [p.length>1&&pri[0]&&pri.every(x=>x===pri[0]),p.length>1&&pri[0]&&pri.every(x=>x===pri[0])?'Os pontos começam do mesmo jeito.':'Se der, comece todos os pontos com a mesma palavra.'],
 [s.ini.trim()&&s.fim.trim(),s.ini.trim()&&s.fim.trim()?'Você já tem a primeira e a última frase.':'Prepare a primeira e a última frase.']];
 $('sin').innerHTML=c.map(x=>`<li${x[0]?' class="ok"':''}><span>${x[1]}</span></li>`).join('');
 const cam=(s.ini.trim()?`<p class="l"><b>Começo:</b> ${esc(s.ini)}</p>`:'')+(p.length?`<ol>${p.map(x=>`<li><b>${esc(x.t||x.i)}</b>${x.t.trim()&&x.i.trim()?esc(x.i):''}</li>`).join('')}</ol>`:'')+(s.fim.trim()?`<p class="l"><b>Fim:</b> ${esc(s.fim)}</p>`:'');
 $('cart').innerHTML=cheio()?`<p class="r">${[s.titulo,s.ref].filter(x=>x.trim()).map(esc).join(' | ')}</p>${s.frase.trim()?`<p class="fr">${esc(s.frase)}</p>`:''}${cam}`:'<p>O cartão aparece aqui quando você preencher a ficha.</p>';
 $('cam').innerHTML=cheio()?(s.frase.trim()?`<p style="font-size:22px"><b>${esc(s.frase)}</b></p>`:'')+cam:'<p>Preencha a ficha do seu sermão. Ela aparece aqui na hora de pregar.</p><div class="ac"><a class="b s" href="#montar">Preencher a ficha</a></div>';
 casa();partes();rel()}

/* Traz o sermão guardado no gerador de esboço */
{const le=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{}},lim=t=>String(t||'').replace(/\*\*|\[[^\]]*\]/g,'').replace(/\s+/g,' ').trim(),O=[];
 const ce=le('mm-celular');if(Array.isArray(ce))for(const x of ce)if(x&&Array.isArray(x.pontos))O.push({titulo:lim(x.titulo),ref:lim(x.ref),frase:lim(x.frase),ini:lim(x.abertura),p:x.pontos.map(y=>({t:lim(y.frase),i:lim(y.palavra)})),fim:lim(x.convite)});
 const a=le('esboco_blocos_v2'),b=le('esboco_editor_v1');
 if(a?.facil&&Array.isArray(a.blocos)){const c=(b,n)=>lim((b?.[1]||[]).find(x=>x[0]===n)?.[1]),B=a.blocos,p=B.filter(b=>b[1].some(x=>x[0]==='Explique')).map(b=>({t:lim(b[0]).replace(/^\d+\.\s*/,''),i:''})).filter(x=>x.t);if(p.length)O.push({titulo:lim(a.titulo),ref:lim(a.ref),frase:lim(a.sub),ini:c(B.find(b=>b[0]==='Começo'),'Primeira frase'),p,fim:c(B.find(b=>b[0]==='Fim'),'Última frase')})}
 else if(a&&Array.isArray(a.blocos)){const p=a.blocos.filter(Array.isArray).map(x=>({t:lim(x[0]),i:''})).filter(x=>x.t);if(p.length)O.push({titulo:lim(a.titulo),ref:lim(a.ref),frase:lim(a.sub),ini:'',p,fim:''})}
 if(b&&Array.isArray(b.itens)){const p=b.itens.map(x=>({t:lim(x?.frase||x?.verbo),i:lim(x?.palavra)})).filter(x=>x.t||x.i);if(p.length)O.push({titulo:lim(b.titulo),ref:lim(b.ref),frase:lim(b.tema),ini:'',p,fim:lim(b.fech)})}
 if(O.length){$('px').hidden=false;$('ps').innerHTML='<option value="">Escolha</option>'+O.map((s,i)=>`<option value="${i}">${esc(s.titulo||s.ref||'Sem título')}</option>`).join('');
  $('ps').onchange=()=>{const s=O[$('ps').value];$('ps').value='';if(!s||cheio()&&!confirm('Trocar a ficha atual por este sermão?'))return;D.s=structuredClone(s);D.s.p=D.s.p.slice(0,MAXP);salva();ficha()}}}

/* ---------- Ajuda da IA: só quando toca no botão ---------- */
const BASE_IA='Você ajuda um pastor evangélico pentecostal brasileiro a preparar um sermão fácil de guardar e de explicar. Português do Brasil, palavras simples, fiel ao texto bíblico, sem inventar fatos, nomes, números ou casos reais. Responda só com JSON: ';
const pede=async(bt,st,fala,f)=>{bt.disabled=true;$(st).textContent=fala;try{await f();$(st).textContent='Sugestão da IA. Leia, mude o que quiser e confira na Bíblia.'}catch(e){$(st).textContent=MMIA.erro(e)}bt.disabled=false};
$('fia').onclick=e=>{if(!cheio()){$('fs').textContent='Escreva pelo menos o texto bíblico ou o título.';return}pede(e.target,'fs','Completando a sua ficha...',async()=>{const s=D.s,d=await MMIA.json(BASE_IA+'{"titulo":"","ref":"","frase":"","ini":"","pontos":[{"t":"","i":""}],"fim":""}. Complete a ficha do pastor. titulo até 6 palavras. ref: passagem no formato "Êxodo 3.7-8". frase: ideia única, até 12 palavras. ini: primeira frase, uma pergunta ou cena do dia a dia. pontos: se ele já escreveu pontos, devolva os mesmos, na mesma ordem e quantidade; se não escreveu, crie 3, na ordem do texto, começando com a mesma palavra, até 6 palavras cada. i: um objeto concreto que se vê e se pega, uma ou duas palavras, diferente em cada ponto. fim: última frase, forte e curta. Não prometa o que o texto não promete.','Ficha até agora: '+JSON.stringify({titulo:s.titulo,ref:s.ref,frase:s.frase,ini:s.ini,pontos:pts(),fim:s.fim}));
 // o que o pastor escreveu nunca é trocado
 const x=v=>String(v??'').trim();for(const k of['titulo','ref','frase','ini','fim'])if(!s[k].trim())s[k]=x(d[k]);const n=[].concat(d.pontos||[]);if(!pts().length)s.p=n.slice(0,5).map(y=>({t:x(y.t),i:x(y.i)}));else pts().forEach((y,j)=>{if(!y.i.trim())y.i=x(n[j]?.i);if(!y.t.trim())y.t=x(n[j]?.t)});salva();ficha()})};
$('aia').onclick=e=>{const q=$('aq').value.trim();if(!q){$('as').textContent='Escreva o texto ou o assunto.';return}pede(e.target,'as','Criando ideias...',async()=>{$('ar').innerHTML='';const d=await MMIA.json(BASE_IA+'{"ideias":[{"tipo":"","fala":"","porque":""}]}. Dê 4 jeitos diferentes de começar o sermão e prender a atenção: Pergunta, Cena, Objeto e Contraste. fala: o que dizer ou fazer, pronto para usar, até 30 palavras; cena imaginada começa com "Imagine". porque: como isso leva ao texto, até 15 palavras.','Texto ou assunto: '+q,.8);$('ar').innerHTML=[].concat(d.ideias||[]).map(x=>`<div class="ler"><mark>${esc(x.tipo)}</mark><br>${esc(x.fala)}<br><span style="font-size:17px">${esc(x.porque)}</span></div>`).join('')})};
$('dia').onclick=e=>{const q=$('dq').value.trim();if(!q){$('ds').textContent='Escreva a palavra.';return}pede(e.target,'ds','Pensando...',async()=>{$('dr').innerHTML='';const d=await MMIA.json(BASE_IA+'{"simples":"","exemplo":"","referencia":""}. Explique a palavra ou frase para uma criança de 10 anos entender, sem perder a doutrina evangélica. simples: até 20 palavras. exemplo: comparação com coisas de casa, até 25 palavras. referencia: um versículo que mostra isso, com o nome completo do livro, no formato "Romanos 3:24".','Explique: '+q),v=await MMIA.versiculos(d.referencia);$('dr').innerHTML=`<div class="ler"><mark>${esc(q)}</mark><br>${esc(d.simples)}<br><b>Exemplo:</b> ${esc(d.exemplo)}${v[0]?`<br>${esc(v[0].t)} <b>(${esc(v[0].ref)})</b>`:''}</div>`})};

/* ---------- Casa da memória ---------- */
const LUG=['Portão','Sala','Cozinha','Quarto','Corredor','Banheiro','Janela','Varanda','Lavanderia','Garagem','Escada'];
const curto=t=>t.trim().split(/\s+/).slice(0,7).join(' ');
function lugares(){const s=D.s,p=pts().map((x,i)=>['Ponto '+(i+1),x.i.trim()||curto(x.t)]);const l=[];if(s.ini.trim())l.push(['Começo',curto(s.ini)]);l.push(...p);if(p.length>=LUG.length)l.length=LUG.length;const r=l.map((x,i)=>[LUG[i],...x]);if(s.fim.trim())r.push(['Quintal','Fim',curto(s.fim)]);return r}
function casa(){const l=lugares();$('lug').innerHTML=l.length?'<dl>'+l.map(x=>`<dt>${x[0]}</dt><dd>${x[1]}: <b>${esc(x[2])}</b></dd>`).join('')+'</dl>':'<p>Preencha a ficha em "Montar o sermão". As imagens dos pontos vêm para cá.</p>';$('tm').hidden=$('to').hidden=!l.length;$('tst').innerHTML=''}
$('tm').onclick=()=>{$('lug').hidden=true;$('tst').innerHTML='<p>Diga em voz alta o que está em cada lugar. Depois toque para conferir.</p>'+lugares().map(x=>`<button type="button" class="car" data-w="${esc(x[2])}"><span>${x[0]}</span><b>?</b></button>`).join('')+'<div class="ac"><button class="b s" type="button" data-fim>Mostrar as palavras</button></div>'};
$('tst').onclick=e=>{if(e.target.closest('[data-fim]')){$('lug').hidden=false;$('tst').innerHTML='';return}const c=e.target.closest('.car[data-w]');if(c)c.lastChild.textContent=c.lastChild.textContent==='?'?c.dataset.w:'?'};
$('to').onclick=()=>{const u=lugares();if(u.length<3){$('lug').hidden=false;$('tst').innerHTML='<p>Preencha pelo menos três partes do sermão para jogar.</p>';return}$('lug').hidden=true;const o=u.map((_,i)=>i);do o.sort(()=>Math.random()-.5);while(o.every((x,i)=>x===i));let n=0;
 $('tst').innerHTML=`<p id="om" role="status"><b>Toque na ordem do sermão. Primeiro: ${u[0][0]}.</b></p>`+o.map(i=>`<button type="button" class="car" data-o="${i}"><span></span><b>${esc(u[i][2])}</b></button>`).join('')+'<div class="ac"><button class="b s" type="button" id="on">Embaralhar de novo</button><button class="b s" type="button" data-fim>Mostrar as palavras</button></div>';$('on').onclick=()=>$('to').onclick();
 for(const c of $('tst').querySelectorAll('[data-o]'))c.onclick=()=>{if(u[c.dataset.o][2]===u[n][2]){c.disabled=true;c.firstChild.textContent=`${n+1}. ${u[n][0]}`;n++;$('om').textContent=n===u.length?'Isso! Você sabe o caminho do sermão.':`Certo! Agora: ${u[n][0]}.`}else $('om').textContent=`Ainda não. Pense no lugar: ${u[n][0]}.`}};

/* ---------- Versículo que some ---------- */
const VS=[["Zacarias 4.6", "E ele falou comigo, dizendo: Esta é palavra do SENHOR a Zorobabel, que diz: Não se fará por força, nem por violência, mas sim por meu espírito, diz o SENHOR dos exércitos."], ["Josué 1.9", "Olha que te mando que te esforces e sejas valente: não temas nem desmaies, porque o SENHOR teu Deus será contigo onde quer que fores."], ["Salmos 23.1", "O SENHOR é meu pastor, nada me faltará."], ["João 3.16", "Porque Deus amou ao mundo de tal maneira, que deu o seu Filho unigênito; para que todo aquele que nele crê não pereça, mas tenha a vida eterna."], ["Filipenses 4.13", "Posso todas as coisas em Cristo que me fortalece."], ["Isaías 41.10", "Não temas, porque eu estou contigo; não te assombres, porque eu sou teu Deus. Eu te fortaleço, te ajudo, e te sustento com a minha mão direita de justiça."], ["Salmos 119.105", "Tua palavra é lâmpada para meus pés e luz para meu caminho."], ["2 Timóteo 1.7", "Pois Deus não nos deu espírito de medo; mas sim de força, de amor, e de moderação."], ["Romanos 8.28", "E sabemos que todas as coisas juntamente contribuem para o bem daqueles que amam a Deus, dos que são chamados segundo o seu propósito."], ["Filipenses 4.6-7", "Não estejais ansiosos por coisa alguma; mas em tudo, por meio de orações e súplicas com ações de gratidão, sejam os vossos pedidos conhecidos por Deus; e a paz de Deus, que excede todo entendimento, guardará os vossos corações e as vossas mentes em Cristo Jesus."], ["Salmos 37.5", "Conduz teu caminho ao SENHOR, e confia nele; e ele lhe fará o bem."], ["Salmos 46.1", "Deus é nosso refúgio e força; socorro oportuno nas angústias."], ["Provérbios 3.5", "Confia no SENHOR com todo o teu coração; e não te apoies em teu próprio entendimento."], ["Isaías 40.31", "Mas os que confiam no SENHOR renovarão as forças, subirão com asas como águias; correrão, e não se cansarão; caminharão, e não se fatigarão."], ["Mateus 11.28", "Vinde a mim todos vós que estais cansados e sobrecarregados, e eu vos farei descansar."], ["João 14.6", "Jesus lhe disse: Eu sou o caminho, e a verdade, e a vida. Ninguém vem ao Pai, a não ser por mim."], ["João 14.27", "A paz vos deixo, minha paz vos dou; vou dá-la a vós, não como o mundo a dá. Não se perturbe vosso coração, nem se atemorize."], ["Atos 1.8", "Mas vós recebereis poder do Espírito Santo, que virá sobre vós; e vós sereis minhas testemunhas, tanto em Jerusalém como em toda a Judeia, e Samaria, e até ao último lugar da terra."], ["Romanos 5.8", "Mas Deus prova o seu amor por nós através de Cristo haver morrido por nós, quando ainda éramos pecadores."], ["Efésios 2.8", "Porque pela graça sois salvos, por meio da fé; e isto não vem de vós; é dom de Deus;"], ["Hebreus 11.1", "Ora, a fé é a certeza das coisas que se esperam, e a prova das coisas que não se veem."], ["1 Pedro 5.7", "lançando sobre ele toda a vossa ansiedade; porque ele tem cuidado de vós."], ["1 João 1.9", "Se confessarmos nossos pecados, ele é fiel e justo para nos perdoar os pecados e nos purificar de toda injustiça."]];
$('vq').innerHTML=VS.map((v,i)=>`<option value="${i}">${v[0]}</option>`).join('')+'<option value="x">O meu texto</option>';
let pal=[],ord=[],esq=0,vis=new Set(),par=[];const texto=()=>$('vq').value==='x'?$('vo').value:VS[$('vq').value][1],jeito=()=>$('vj').value;
function novoV(){pal=texto().trim().split(/\s+/).filter(Boolean);ord=pal.map((_,i)=>i);for(let i=ord.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[ord[i],ord[j]]=[ord[j],ord[i]]}
 par=[];let a=[];pal.forEach((w,i)=>{a.push(i);if((/[.,;:!?]$/.test(w)&&a.length>2)||a.length>8){par.push(a);a=[]}});if(a.length)a.length<3&&par.length?par.at(-1).push(...a):par.push(a);esq=0;vis.clear();pv()}
const inicial=w=>w.replace(/(\p{L})[\p{L}-]*/gu,'$1');
function pv(){const j=jeito(),n=pal.length,som=i=>`<button data-i="${i}" aria-label="Palavra escondida">${esc(pal[i])}</button>`,let1=i=>`<button class="l1" data-i="${i}" aria-label="Começa com ${esc(inicial(pal[i]))}">${esc(inicial(pal[i]))}</button>`,ver=(i,f)=>vis.has(i)?esc(pal[i]):f(i);let h='',t='',b='',fim=false;
 if(j==='s'){const e=new Set(ord.slice(0,Math.ceil(n*esq/4)));h=pal.map((w,i)=>e.has(i)?ver(i,som):esc(w)).join(' ');fim=esq>3;b='Esconder mais';t=['Leia três vezes em voz alta. Depois esconda algumas palavras.','Diga em voz alta. Toque no espaço se precisar ver a palavra.','Metade já sumiu. Diga de novo.','Falta pouco!','Agora diga tudo de memória.'][esq]}
 if(j==='l'){h=pal.map((w,i)=>esq===0?esc(w):ver(i,esq===1?let1:som)).join(' ');fim=esq>1;b=esq?'Esconder tudo':'Mostrar só as letras';t=['Leia três vezes em voz alta.','A letra puxa a palavra. Toque nela se precisar de ajuda.','Agora sem nenhuma letra.'][esq]}
 if(j==='f'){const k=par.length;h=(esq<k?par.slice(0,esq+1):par).map((f,x)=>f.map(i=>x===esq?`<b>${esc(pal[i])}</b>`:ver(i,let1)).join(' ')).join(' ');fim=esq>=k;b=esq<k-1?'Próxima frase':'Dizer tudo';t=fim?'Agora diga tudo, do começo ao fim.':`Frase ${esq+1} de ${k}. ${esq?'Diga as de antes e junte esta.':'Leia três vezes em voz alta.'}`}
 $('vt').innerHTML=h;$('vm').textContent=b;$('vm').disabled=fim||!n;$('vg').disabled=!n;$('vs').textContent=n?t:''}
$('vq').onchange=()=>{$('vol').hidden=$('vq').value!=='x';novoV()};$('vj').value=/^[slf]$/.test(D.jeito)?D.jeito:'s';$('vj').onchange=()=>{D.jeito=jeito();salva();esq=0;vis.clear();pv()};$('vo').value=D.meu||'';$('vo').oninput=()=>{D.meu=$('vo').value;salva();novoV()};$('vm').onclick=()=>{esq++;vis.clear();pv()};$('vr').onclick=()=>{esq=0;vis.clear();pv()};$('vt').onclick=e=>{const i=e.target.closest('[data-i]')?.dataset.i;if(i!=null){vis.add(+i);pv()}};novoV();
/* ---------- Revisão espaçada: 1, 3, 7, 15 e 30 dias ---------- */
const ESP=[1,3,7,15,30],dt=n=>{const d=new Date();d.setDate(d.getDate()+n);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')},br=x=>x===dt(1)?'amanhã':'em '+x.split('-').reverse().slice(0,2).join('/');
if(!Array.isArray(D.rev))D.rev=[];let abre=-1,fala='';
function rev(){const h=dt(0),l=D.rev.map((x,i)=>[x,i]),v=l.filter(([x])=>x.q<=h),o=l.filter(([x])=>x.q>h).sort((a,b)=>a[0].q<b[0].q?-1:1);
 $('rev').innerHTML=l.length?`<div class="sm"><h3 style="margin-top:0">Revisar hoje</h3>${fala?`<p role="status"><b>${fala}</b></p>`:''}${v.map(([x,i])=>`<div class="rv"><b>${esc(x.n)}</b>${abre===i?`<p>${esc(x.t)}</p><div class="ac"><button class="b" type="button" data-r="ok" data-i="${i}">Lembrei</button><button class="b s" type="button" data-r="no" data-i="${i}">Esqueci</button></div>`:`<p>Diga em voz alta, de memória.</p><button class="b s" type="button" data-r="ver" data-i="${i}">Conferir</button>`}</div>`).join('')||'<p>Nada para hoje. Descanse a cabeça.</p>'}${o.length?`<details><summary>Próximas revisões</summary>${o.map(([x,i])=>`<div class="rv"><b>${esc(x.n)}</b> ${br(x.q)} <button class="b s" type="button" data-r="tira" data-i="${i}">Tirar</button></div>`).join('')}</details>`:''}</div>`:''}
$('rev').onclick=e=>{const{r:a,i:x}=e.target.dataset;if(!a)return;const i=+x,v=D.rev[i];fala='';if(a==='ver')abre=i;else{abre=-1;if(a==='tira')D.rev.splice(i,1);if(a==='no'){v.k=0;v.q=dt(1);fala='Tudo bem. Amanhã a gente tenta de novo.'}if(a==='ok'){v.k++;if(v.k>=ESP.length){fala='Este versículo está guardado no coração!';D.rev.splice(i,1)}else{v.q=dt(ESP[v.k]);fala='Muito bem! Próxima revisão '+br(v.q)+'.'}}salva()}rev()};
$('vg').onclick=()=>{const x=$('vq').value==='x',t=pal.join(' '),n=x?pal.slice(0,4).join(' ')+(pal.length>4?'…':''):VS[$('vq').value][0];if(D.rev.some(v=>v.t===t)){$('vs').textContent='Este já está na sua lista de revisão.';return}D.rev.push({n,t,k:0,q:dt(1)});salva();fala='';rev();$('vs').textContent='Guardado. Amanhã ele aparece no alto desta página.'};rev();

/* ---------- Ensaio com relógio ---------- */
let PT=[];const partes=()=>{const p=pts(),n=p.length||3;PT=[['Começo',.1],...Array.from({length:n},(_,i)=>['Ponto '+(i+1)+(p[i]?': '+(p[i].t.trim()||p[i].i):''),.75/n]),['Conclusão',.1],['Apelo',.05]];$('fx').innerHTML=PT.map(x=>`<i style="flex:${x[1]*100}"></i>`).join('')};
let ini=0,som=0,tk=0,trava=null,fase=-1;const dec=()=>(som+(ini?Date.now()-ini:0))/1000,mm=s=>{s=Math.max(0,Math.floor(s));return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')};
function rel(){const T=$('em').value*60,s=dec();let a=0,f=PT.length;PT.forEach((p,i)=>{const d=p[1]*T,x=Math.min(1,Math.max(0,(s-a)/d));$('fx').children[i].style.setProperty('--w',x*100+'%');if(f===PT.length&&s<a+d)f=i;a+=d});
 $('ef').textContent=f<PT.length?PT[f][0]:'Hora de terminar';$('et').textContent=mm(s);$('es').textContent=s<T?`Faltam ${mm(Math.ceil(T-s))} de ${$('em').value} minutos`:`Passou ${mm(s-T)} do tempo`;if(ini&&fase!==-1&&f!==fase)try{navigator.vibrate?.(300)}catch{}fase=f;$('ei').textContent=ini?'Pausar':s?'Continuar':'Começar';$('ec').hidden=!!s;$('ez').hidden=!s}
const tela=async()=>{try{trava=await navigator.wakeLock?.request('screen')}catch{}};
const pausa=()=>{if(ini){som+=Date.now()-ini;ini=0}clearInterval(tk);trava?.release?.().catch(()=>{});trava=null};
$('em').onchange=()=>{D.min=$('em').value;salva();rel()};if([...$('em').options].some(o=>o.value===D.min))$('em').value=D.min;
$('ei').onclick=()=>{if(ini)pausa();else{ini=Date.now();tk=setInterval(rel,250);tela();$('nota').hidden=true}rel()};
const PERG=['Falei devagar.','Fiz pausas.','Repeti a frase principal.','Os 3 pontos ficaram claros.','Terminei no tempo.'];let feito=0;
$('ez').onclick=()=>{pausa();feito=dec();som=0;fase=-1;rel();$('nq').innerHTML=PERG.map((x,i)=>`<label class="ck"><input type="checkbox" id="nq${i}"><span>${x}</span></label>`).join('');$('nm').value='';$('nota').hidden=false;$('nota').scrollIntoView()};
const hist=()=>{const h=D.hist||[];$('hist').innerHTML=h.length?'<h3>Meus ensaios</h3><ul>'+h.slice(0,10).map(x=>`<li><b>${esc(x.d)}</b>: ${esc(x.t)}, ${+x.n||0} de 5 pontos bons.${x.m?' Melhorar: '+esc(x.m):''}</li>`).join('')+'</ul>':''};hist();
$('ng').onclick=()=>{D.hist=[{d:new Date().toLocaleDateString('pt-BR'),t:mm(feito),n:PERG.filter((_,i)=>$('nq'+i).checked).length,m:$('nm').value.trim()},...(D.hist||[])].slice(0,50);salva();$('nota').hidden=true;hist();$('hist').scrollIntoView({block:'center'})};
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&ini)tela()});rel();

/* ---------- Gravar a voz ---------- */
let mr=null,url='';$('gr').hidden=!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder;
const paraG=()=>{if(mr?.state==='recording')mr.stop()};
$('gb').onclick=async()=>{if(mr?.state==='recording')return paraG();let st;try{st=await navigator.mediaDevices.getUserMedia({audio:true})}catch{$('gs').textContent='O microfone não foi liberado. Toque no cadeado, ao lado do endereço, e permita.';return}const c=[];mr=new MediaRecorder(st);mr.ondataavailable=e=>c.push(e.data);mr.onstop=()=>{st.getTracks().forEach(t=>t.stop());if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(new Blob(c,{type:mr.mimeType}));$('ga').src=url;$('ga').hidden=false;$('gb').textContent='Gravar de novo';$('gs').textContent='Pronto. Ouça com carinho por você mesmo.'};mr.start();$('ga').hidden=true;$('gb').textContent='Parar a gravação';$('gs').textContent='Gravando…'};


/* ---------- Assuntos ---------- */
ficha();
const AB=[...document.querySelectorAll('#l a')].map(a=>a.hash.slice(1));let pri=true;
function ir(){let h=location.hash.slice(1);const rit=h==='ritmo';if(rit)h='hoje';const tem=AB.includes(h);if(!tem)h=AB[0];if(h!=='hoje'&&(bt||cal))paraB();if(h!=='ensaio')paraG();$('lug').hidden=false;$('tst').innerHTML='';
 for(const a of AB)$('s-'+a).hidden=a!==h;for(const l of document.querySelectorAll('#l a')){const x=l.hash==='#'+h;l.classList.toggle('on',x);x?l.setAttribute('aria-current','page'):l.removeAttribute('aria-current')}
 if(rit)$('resp').scrollIntoView();else if(!pri||tem){$('d').scrollIntoView();$('d').focus({preventScroll:true})}pri=false}
addEventListener('hashchange',ir);ir();
}
