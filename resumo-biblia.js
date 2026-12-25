// Resumo da Bíblia, ordem dos fatos, reis de Israel e Judá com os profetas da mesma época
{
// [título, texto, passagem]
const HISTORIA=[
['1. Criação e queda','Deus cria tudo bom. O homem peca e se afasta de Deus. Vêm o Dilúvio e a torre de Babel.','Gênesis 1 a 11'],
['2. Os patriarcas','Deus chama Abraão e promete abençoar todas as famílias da terra. A promessa segue com Isaque, Jacó e José.','Gênesis 12 a 50'],
['3. Saída do Egito','Deus liberta Israel por meio de Moisés, dá a Lei no Sinai e guia o povo 40 anos no deserto.','Êxodo a Deuteronômio'],
['4. A terra prometida','Josué conquista Canaã. Depois o povo cai e se levanta muitas vezes, e Deus envia os juízes.','Josué, Juízes e Rute'],
['5. Um só reino','Saul, Davi e Salomão reinam. Deus promete a Davi um trono para sempre. Salomão constrói o templo.','1 Samuel a 1 Reis 11'],
['6. Reino dividido','O reino se parte em dois: Israel, no norte, e Judá, no sul. Os profetas chamam o povo ao arrependimento.','1 Reis 12 a 2 Reis 25'],
['7. Exílio e volta','A Assíria leva Israel. A Babilônia leva Judá. Depois Deus traz o povo de volta, e o templo e os muros são refeitos.','Daniel, Esdras, Neemias e Ester'],
['8. Jesus Cristo','O Salvador prometido nasce, ensina, cura, morre na cruz pelos nossos pecados e ressuscita ao terceiro dia.','Mateus, Marcos, Lucas e João'],
['9. A igreja','O Espírito Santo desce no Pentecostes. O evangelho sai de Jerusalém e chega a Roma. As cartas ensinam as igrejas.','Atos a Judas'],
['10. A volta de Cristo','Jesus volta, julga o mal e faz novos céus e nova terra. Deus mora com o seu povo para sempre.','Apocalipse']];
const LIVROS=[['Lei','5 livros: Gênesis a Deuteronômio'],['História de Israel','12 livros: Josué a Ester'],['Poesia e sabedoria','5 livros: Jó a Cantares'],['Profetas maiores','5 livros: Isaías a Daniel'],['Profetas menores','12 livros: Oseias a Malaquias'],['Evangelhos','4 livros: Mateus a João'],['História da igreja','1 livro: Atos'],['Cartas','21 livros: Romanos a Judas'],['Profecia','1 livro: Apocalipse']];
// [época, [[quando, fato, passagem]]]
const FATOS=[
['Começo',[['Sem data certa','Criação do mundo e queda do homem','Gn 1 a 3'],['Sem data certa','Dilúvio e Noé','Gn 6 a 9'],['Sem data certa','Torre de Babel','Gn 11']]],
['Patriarcas',[['c. 2091 a.C.','Deus chama Abraão','Gn 12'],['c. 2066 a.C.','Nasce Isaque','Gn 21'],['c. 2006 a.C.','Nascem Jacó e Esaú','Gn 25'],['c. 1898 a.C.','José é vendido pelos irmãos','Gn 37'],['c. 1876 a.C.','Jacó e a família vão morar no Egito','Gn 46']]],
['Êxodo e conquista',[['c. 1446 a.C.','Saída do Egito e Lei no Sinai. Outros estudiosos põem a saída perto de 1260 a.C.','Êx 12 a 20'],['c. 1406 a.C.','Morre Moisés. Josué atravessa o Jordão','Dt 34; Js 3'],['c. 1375 a 1050 a.C.','Tempo dos juízes: Débora, Gideão, Sansão','Juízes']]],
['Reino unido',[['c. 1050 a.C.','Saul é o primeiro rei','1Sm 10'],['c. 1010 a.C.','Davi começa a reinar','2Sm 2'],['c. 970 a.C.','Salomão começa a reinar','1Rs 1 e 2'],['c. 966 a.C.','Começa a construção do templo','1Rs 6']]],
['Reino dividido',[['c. 931 a.C.','O reino se divide em Israel e Judá','1Rs 12'],['c. 870 a.C.','Elias enfrenta os profetas de Baal, no reinado de Acabe','1Rs 18'],['c. 850 a.C.','Eliseu continua o trabalho de Elias','2Rs 2'],['c. 760 a.C.','Jonas, Amós e Oseias profetizam','2Rs 14.25; Am 1.1; Os 1.1'],['c. 740 a.C.','Chamado de Isaías','Is 6'],['722 a.C.','A Assíria toma Samaria. Fim do reino de Israel','2Rs 17'],['701 a.C.','Deus livra Jerusalém de Senaqueribe','2Rs 19'],['c. 622 a.C.','Acham o Livro da Lei no templo, no reinado de Josias','2Rs 22']]],
['Exílio',[['605 a.C.','Daniel é levado para a Babilônia','Dn 1'],['597 a.C.','O rei Joaquim e Ezequiel são levados','2Rs 24; Ez 1'],['586 a.C.','A Babilônia destrói Jerusalém e o templo','2Rs 25']]],
['Volta do exílio',[['c. 538 a.C.','Ciro deixa os judeus voltarem com Zorobabel','Ed 1 e 2'],['516 a.C.','O novo templo fica pronto','Ed 6'],['c. 479 a.C.','Ester vira rainha da Pérsia','Et 2'],['458 a.C.','Esdras chega a Jerusalém','Ed 7'],['445 a.C.','Neemias reconstrói os muros','Ne 2 a 6'],['c. 430 a.C.','Malaquias, o último profeta do Antigo Testamento','Malaquias']]],
['Entre os Testamentos',[['c. 430 a 5 a.C.','Cerca de 400 anos sem novo livro da Bíblia. Passam o domínio grego, os Macabeus e os romanos','']]],
['Vida de Jesus',[['c. 6 a 4 a.C.','Nasce Jesus','Mt 1 e 2; Lc 2'],['c. 27 a 29 d.C.','Batismo e começo do ministério','Mt 3; Lc 3'],['c. 30 ou 33 d.C.','Morte, ressurreição e subida ao céu','Lc 23 e 24; At 1']]],
['Igreja primitiva',[['c. 30 ou 33 d.C.','O Espírito Santo desce no Pentecostes','At 2'],['c. 33 a 36 d.C.','Morte de Estêvão e conversão de Paulo','At 7 e 9'],['c. 46 a 57 d.C.','As três viagens missionárias de Paulo','At 13 a 21'],['c. 49 d.C.','Reunião dos apóstolos em Jerusalém','At 15'],['c. 60 a 62 d.C.','Paulo preso em Roma','At 28'],['70 d.C.','Roma destrói o templo de Jerusalém. Jesus tinha avisado','Lc 21.6'],['c. 95 d.C.','João recebe o Apocalipse na ilha de Patmos','Ap 1.9']]]];
// rei: nome|datas|duração|avaliação (b bom, m mau, x misto, n sem avaliação):texto|fato|passagem
const P=s=>s.trim().split('\n').map(l=>l.split('|'));
const EPOCAS=[
{t:'O reino se divide',q:'931 a 885 a.C.',
i:P(`Jeroboão I|931 a 910|22 anos|m:Mau|Fez os bezerros de ouro|1Rs 12 a 14
Nadabe|910 a 909|2 anos|m:Mau|Morto por Baasa|1Rs 15.25
Baasa|909 a 886|24 anos|m:Mau|Acabou com a casa de Jeroboão|1Rs 15.33
Elá|886 a 885|2 anos|m:Mau|Morto por Zinri|1Rs 16.8
Zinri|885|7 dias|m:Mau|Pôs fogo no palácio e morreu|1Rs 16.15`),
j:P(`Roboão|931 a 913|17 anos|m:Mau|Foi duro, e o reino se partiu|1Rs 12 e 14
Abias|913 a 911|3 anos|m:Mau|Venceu Jeroboão I|1Rs 15.1; 2Cr 13
Asa|911 a 870|41 anos|b:Bom|Tirou os ídolos da terra|1Rs 15.9`),
p:P(`Aías|Jeroboão I|1Rs 11.29; 14.2
Semaías|Roboão|1Rs 12.22
Ido|Roboão e Abias|2Cr 12.15; 13.22
Azarias, filho de Odede|Asa|2Cr 15.1
Hanani|Asa|2Cr 16.7
Jeú, filho de Hanani|Baasa e, depois, Josafá|1Rs 16.1; 2Cr 19.2`)},
{t:'Tempo de Elias e Eliseu',q:'885 a 841 a.C.',
i:P(`Onri|885 a 874|12 anos|m:Mau|Fundou Samaria. No começo disputou o trono com Tibni|1Rs 16.21
Acabe|874 a 853|22 anos|m:Mau|Marido de Jezabel, serviu a Baal|1Rs 16.29
Acazias|853 a 852|2 anos|m:Mau|Mandou consultar um deus falso|1Rs 22.51; 2Rs 1
Jorão|852 a 841|12 anos|m:Mau|Tirou a coluna de Baal, mas seguiu no pecado|2Rs 3.1`),
j:P(`Josafá|873 a 848|25 anos|b:Bom|Buscou a Deus, e Deus venceu a guerra|1Rs 22.41; 2Cr 17 a 20
Jeorão|853 a 841|8 anos|m:Mau|Matou os próprios irmãos|2Rs 8.16; 2Cr 21
Acazias|841|1 ano|m:Mau|Seguiu a casa de Acabe|2Rs 8.25`),
p:P(`Elias|Acabe e Acazias, de Israel. Mandou carta a Jeorão, de Judá|1Rs 17 a 2Rs 2; 2Cr 21.12
Micaías|Acabe e Josafá|1Rs 22.8
Jaaziel|Josafá|2Cr 20.14
Eliézer|Josafá|2Cr 20.37
Eliseu|De Jorão até Jeoás, de Israel|2Rs 2 a 13`)},
{t:'De Jeú a Jeroboão II',q:'841 a 753 a.C.',
i:P(`Jeú|841 a 814|28 anos|x:Misto|Acabou com o culto a Baal, mas deixou os bezerros|2Rs 9 e 10
Jeoacaz|814 a 798|17 anos|m:Mau|Oprimido pela Síria, clamou a Deus|2Rs 13.1
Jeoás|798 a 782|16 anos|m:Mau|Visitou Eliseu doente|2Rs 13.10
Jeroboão II|793 a 753|41 anos|m:Mau|País rico, mas injusto|2Rs 14.23`),
j:P(`Atalia, rainha|841 a 835|6 anos|m:Má|Matou a família real. Só Joás escapou|2Rs 11
Joás|835 a 796|40 anos|x:Começou bem|Consertou o templo, mas depois se desviou|2Rs 12; 2Cr 24
Amazias|796 a 767|29 anos|x:Começou bem|Serviu aos deuses de Edom|2Rs 14; 2Cr 25
Uzias (Azarias)|790 a 739|52 anos|x:Começou bem|Ficou orgulhoso e leproso|2Rs 15.1; 2Cr 26`),
p:P(`Eliseu|Morreu no reinado de Jeoás, de Israel|2Rs 13.14
Zacarias, filho de Joiada|Joás, de Judá|2Cr 24.20
Jonas|Jeroboão II|2Rs 14.25
Amós|Jeroboão II e Uzias|Am 1.1
Oseias|De Jeroboão II em diante|Os 1.1
Joel|Data discutida. Muitos o põem no reinado de Joás, de Judá|Jl 1.1`)},
{t:'Fim do reino de Israel',q:'753 a 722 a.C.',
i:P(`Zacarias|753|6 meses|m:Mau|Último da família de Jeú|2Rs 15.8
Salum|752|1 mês|n:Sem avaliação|Matou Zacarias e foi morto|2Rs 15.13
Menaém|752 a 742|10 anos|m:Mau|Pagou tributo à Assíria|2Rs 15.17
Pecaías|742 a 740|2 anos|m:Mau|Morto por Peca|2Rs 15.23
Peca|752 a 732|20 anos|m:Mau|Atacou Judá junto com a Síria. Começou como rival de Menaém|2Rs 15.27
Oseias|732 a 722|9 anos|m:Mau|Último rei. Samaria caiu|2Rs 17`),
j:P(`Jotão|750 a 731|16 anos|b:Bom|Andou com Deus e ficou forte|2Rs 15.32; 2Cr 27
Acaz|735 a 715|16 anos|m:Mau|Queimou o filho em sacrifício|2Rs 16; 2Cr 28`),
p:P(`Oseias|Últimos reis de Israel|Os 1.1
Isaías|Uzias, Jotão, Acaz e Ezequias|Is 1.1
Miqueias|Jotão, Acaz e Ezequias|Mq 1.1
Odede|Peca, de Israel, e Acaz, de Judá|2Cr 28.9`)},
{t:'Judá sozinho',q:'722 a 586 a.C.',so:'Israel já não existe: a Assíria levou o povo em 722 a.C. (2Rs 17).',
j:P(`Ezequias|715 a 686|29 anos|b:Bom|Confiou em Deus contra a Assíria. Pode ter reinado junto com Acaz desde 729 (2Rs 18.10)|2Rs 18 a 20
Manassés|695 a 642|55 anos|x:Mau, mas se arrependeu|Encheu Judá de ídolos. Preso, buscou a Deus|2Rs 21; 2Cr 33
Amom|642 a 640|2 anos|m:Mau|Morto pelos servos|2Rs 21.19
Josias|640 a 609|31 anos|b:Bom|Achou o Livro da Lei e renovou a aliança|2Rs 22 e 23
Jeoacaz|609|3 meses|m:Mau|Levado para o Egito|2Rs 23.31
Jeoaquim|609 a 597|11 anos|m:Mau|Queimou o rolo de Jeremias|2Rs 23.36; Jr 36
Joaquim|597|3 meses|m:Mau|Levado para a Babilônia|2Rs 24.8
Zedequias|597 a 586|11 anos|m:Mau|Último rei. Jerusalém foi destruída|2Rs 24.18; 25`),
p:P(`Isaías e Miqueias|Ezequias|2Rs 19.2; Jr 26.18
Naum|Provavelmente Manassés a Josias|Na 1.1
Sofonias|Josias|Sf 1.1
Hulda, profetisa|Josias|2Rs 22.14
Jeremias|De Josias a Zedequias|Jr 1.2-3
Habacuque|Provavelmente Jeoaquim|Hc 1.6
Urias|Jeoaquim|Jr 26.20
Daniel|Levado no reinado de Jeoaquim. Profetizou na Babilônia|Dn 1.1
Ezequiel|Levado com Joaquim. Profetizou na Babilônia|Ez 1.2
Obadias|Data discutida. Muitos o põem depois da queda de Jerusalém|Ob 1.11`)}];
const UNIDO=P(`Saul|c. 1050 a 1010|40 anos|x:Começou bem|Desobedeceu, e Deus o rejeitou|1Sm 9 a 31; At 13.21
Davi|c. 1010 a 970|40 anos|b:Bom|Homem segundo o coração de Deus. Pecou e se arrependeu|1Sm 16 a 1Rs 2
Salomão|c. 970 a 931|40 anos|x:Começou bem|Fez o templo, mas os ídolos desviaram o coração|1Rs 1 a 11`);
const UNIDOP=P(`Samuel|Saul e o começo de Davi|1Sm 3.20
Natã|Davi e Salomão|2Sm 7; 1Rs 1
Gade|Davi|2Sm 24.11
Aías|Fim de Salomão|1Rs 11.29`);
const DEPOIS=P(`Daniel e Ezequiel|Na Babilônia, durante o exílio|Dn 9.1; Ez 1.1
Ageu e Zacarias|Dario, rei da Pérsia. Zorobabel era o governador|Ag 1.1; Zc 1.1
Malaquias|Por volta do tempo de Neemias|Malaquias`);

const $=i=>document.getElementById(i),esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
const ref=r=>r?'<span class="ref">'+esc(r)+'</span>':'';
const COR={b:'bom',m:'mau'};
const rei=r=>'<li><span class="nome">'+esc(r[0])+'</span><span class="dt">'+r[1]+' a.C.<br>'+r[2]+'</span><span class="av '+(COR[r[3][0]]||'')+'">'+r[3].slice(2)+'</span><div class="ds">'+esc(r[4])+'</div>'+ref(r[5])+'</li>';
const prof=(l,t='Profetas desta época')=>'<div class="pf"><h4>'+t+'</h4><ul>'+l.map(p=>'<li><b>'+esc(p[0])+'</b>: '+esc(p[1])+' '+ref('('+p[2]+')')+'</li>').join('')+'</ul></div>';
const col=(n,l,c)=>'<div class="'+c+'"><h4>'+n+'</h4><ul>'+l.map(rei).join('')+'</ul></div>';
let curto=false; // no link do WhatsApp o texto grande demais não abre: vai só nome, data e avaliação
const treis=l=>l.map(r=>'- '+r[0]+' ('+r[1]+(curto?'':' a.C., '+r[2])+'): '+r[3].slice(2)+(curto?'':'. '+r[4]+'. '+r[5])).join('\n');
const tprof=l=>l.map(p=>'- '+p[0]+(curto?'':': '+p[1]+' ('+p[2]+')')).join('\n');
const PARTES={
historia:{t:'Resumo da Bíblia',c:'A história toda em 10 partes.',
 h:()=>'<ol>'+HISTORIA.map(x=>'<li><span class="nome">'+x[0]+'</span>'+esc(x[1])+'<br>'+ref(x[2])+'</li>').join('')+'</ol><h3>Como a Bíblia é dividida</h3><p class="cap">São 66 livros: 39 no Antigo Testamento e 27 no Novo.</p><ul>'+LIVROS.map(x=>'<li><b>'+x[0]+'</b><br>'+x[1]+'</li>').join('')+'</ul>',
 p:()=>HISTORIA.map(x=>'*'+x[0]+'*\n'+x[1]+' ('+x[2]+')').join('\n\n')+'\n\n*Como a Bíblia é dividida*\n'+LIVROS.map(x=>'- '+x[0]+': '+x[1]).join('\n')},
fatos:{t:'Ordem dos fatos',c:'Da criação ao Apocalipse, do mais antigo ao mais novo.',
 h:()=>FATOS.map(([e,l])=>'<h3>'+e+'</h3><ol>'+l.map(f=>'<li><span class="qd">'+f[0]+'</span>'+esc(f[1])+(f[2]?'<br>'+ref(f[2]):'')+'</li>').join('')+'</ol>').join(''),
 p:()=>FATOS.map(([e,l])=>'*'+e+'*\n'+l.map(f=>'- '+f[0]+': '+f[1]+(f[2]?' ('+f[2]+')':'')).join('\n')).join('\n\n')},
reis:{t:'Reis e profetas',c:'Israel (norte) e Judá (sul) lado a lado, com os profetas de cada época.',
 h:()=>'<h3>Um só reino</h3><p class="cap">c. 1050 a 931 a.C.</p><ul>'+UNIDO.map(rei).join('')+'</ul>'+prof(UNIDOP)
  +EPOCAS.map(e=>'<h3>'+e.t+'</h3><p class="cap">'+e.q+'</p>'+(e.i?'<div class="dois">'+col('Israel',e.i,'is')+col('Judá',e.j,'ju')+'</div>':'<p>'+e.so+'</p><ul>'+e.j.map(rei).join('')+'</ul>')+prof(e.p)).join('')
  +'<h3>Exílio e volta</h3><p class="cap">Depois de 586 a.C., sem rei em Israel e Judá.</p>'+prof(DEPOIS),
 p:()=>'*Um só reino*\n'+treis(UNIDO)+'\nProfetas:\n'+tprof(UNIDOP)+'\n\n'+EPOCAS.map(e=>'*'+e.t+' ('+e.q+')*\n'+(e.i?'Israel:\n'+treis(e.i)+'\n':e.so+'\n')+'Judá:\n'+treis(e.j)+'\nProfetas:\n'+tprof(e.p)).join('\n\n')+'\n\n*Exílio e volta*\n'+tprof(DEPOIS)}};
function mostra(){const k=PARTES[location.hash.slice(1)]?location.hash.slice(1):'historia',o=PARTES[k];
 $('d').innerHTML='<h2>'+o.t+'</h2><p class="cap">'+o.c+'</p>'+o.h()+'<div class="ac"><button class="b s p" type="button" id="cp">Copiar</button><a class="b p" id="zap" target="_blank" rel="noopener">WhatsApp</a><button class="b s p" type="button" id="im">Imprimir</button><button class="b p" type="button" id="tp">Voltar ao alto</button></div>';
 const texto=c=>{curto=c;return'*'+o.t+'*\n(datas aproximadas)\n\n'+o.p()},t=texto(false);
 $('zap').href='https://wa.me/?text='+encodeURIComponent(texto(true));$('im').onclick=()=>print();$('tp').onclick=()=>scrollTo(0,0);
 $('cp').onclick=async e=>{const b=e.target;try{await navigator.clipboard.writeText(t);b.textContent='Copiado'}catch{b.textContent='Não deu para copiar'}setTimeout(()=>{b.textContent='Copiar'},2000)};
 for(const b of document.querySelectorAll('[data-s]')){const x=b.dataset.s===k;b.classList.toggle('on',x);b.setAttribute('aria-pressed',x)}
 document.title=o.t}
for(const b of document.querySelectorAll('[data-s]'))b.onclick=()=>{location.hash=b.dataset.s};
addEventListener('hashchange',()=>{mostra();$('d').scrollIntoView()});
mostra();
}
