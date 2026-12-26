/* Conversa sobre a Bíblia, com IA (Gemini), por escrito ou falando. A chave é a do aparelho e a IA só é chamada quando a pessoa envia.
   O texto dos versículos vem da Bíblia de verdade, e a resposta é conferida com ele antes de aparecer. A conversa fica só neste aparelho. */
{
const q=i=>document.getElementById(i),E=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';'),K='mm-conversas';
let G=[];try{G=JSON.parse(localStorage.getItem(K))||[]}catch{}if(!Array.isArray(G))G=[];
// perguntas da versão anterior viram uma conversa guardada
try{const v=JSON.parse(localStorage.getItem('mm-perguntas'));if(Array.isArray(v)&&v.length)G.push({m:v.slice(0,15).reverse().flatMap(x=>[{e:1,t:x.p},{t:x.r,o:x.o,v:x.v||[]}])});localStorage.removeItem('mm-perguntas')}catch{}
let C={m:[]},ocupado=false;
const guarda=()=>{if(C.m.length&&!G.includes(C))G.unshift(C);G=G.filter(c=>Array.isArray(c?.m)&&c.m.length).slice(0,15);try{localStorage.setItem(K,JSON.stringify(G))}catch{}};
const SELO={biblia:'Está na Bíblia',historia:'História ou tradição, não está escrito na Bíblia',nao_informa:'A Bíblia não informa'};
const FORMA='{"resposta":"","origem":"conversa","referencias":[""],"sugestoes":[""]}';
const REGRA='Você conversa com um pastor evangélico pentecostal brasileiro sobre a Bíblia, a fé, o sermão e o cuidado das pessoas. Converse de modo natural, caloroso e respeitoso, em português do Brasil, com palavras simples e frases curtas, como um bom professor de escola bíblica. Lembre o que já foi dito e entenda perguntas ligadas às anteriores, como "e o pai dele?". A mensagem pode ter erros de digitação ou vir ditada por voz: entenda a intenção; se ficar em dúvida, pergunte. Responda só com JSON: '+FORMA+
 '. resposta: até 70 palavras, ou até 150 se ele pedir para explicar mais; texto corrido, sem asteriscos nem listas, porque pode ser lido em voz alta; comece pela resposta direta; de vez em quando termine com uma pergunta curta. origem: "biblia" se o texto bíblico afirma; "historia" se vem da história ou da tradição; "nao_informa" se a Bíblia não diz e não há fonte segura; "conversa" para saudação, conselho, opinião, ideia de sermão ou oração. referencias: até 3 versículos que provam ou ilustram, com o nome completo do livro, no formato "2 Timóteo 1:5"; vazio se não precisar. sugestoes: até 2 próximas perguntas curtas que ele poderia fazer. '+
 'Use só os 66 livros. Nunca invente nome, número, citação nem referência. Se os cristãos têm opiniões diferentes, diga com respeito. Você é uma inteligência artificial: não finja ser pessoa, não diga que Deus lhe revelou algo e não prometa cura nem resultado. Sobre saúde ou remédio, oriente a falar com o médico. Se alguém falar em morrer, em se machucar, em violência ou abuso, acolha primeiro, diga para não ficar sozinho e indique ajuda: CVV 188, SAMU 192, Polícia 190, Disque 100 ou Ligue 180, conforme o caso. Se o assunto não tiver ligação com a fé, a Bíblia ou o ministério, responda em uma frase gentil e volte ao tema.';
const CONFERE='Você confere respostas sobre a Bíblia numa conversa. Recebe a conversa, um rascunho e o texto real dos versículos citados. Corrija só o que o texto não confirma: tire a afirmação errada e as referências que não servem; se nada prova, troque origem para "historia" ou "nao_informa" e diga isso com clareza. Se estiver certo, devolva igual. Mantenha o tom natural de conversa e o tamanho. Não comente a conferência. Responda só com JSON: '+FORMA+'.';
const diz=t=>{q('ps').textContent=t};

/* ---------- A tela ---------- */
const refs=x=>(x.v||[]).map(v=>v.t+' ('+v.ref+')').join('\n\n');
const balao=(x,i)=>x.e?'<div class="bl eu"><p>'+E(x.t)+'</p></div>'
 :'<div class="bl ia" data-i="'+i+'">'+(SELO[x.o]?'<span class="selo '+x.o+'">'+SELO[x.o]+'</span>':'')+String(x.t).split(/\n+/).map(p=>'<p>'+E(p)+'</p>').join('')+(x.v||[]).map(v=>'<blockquote>'+E(v.t)+' <b>('+E(v.ref)+')</b></blockquote>').join('')+'<div class="op">'+(self.speechSynthesis?'<button class="li" type="button" data-a="ouvir">Ouvir</button>':'')+'<button class="li" type="button" data-a="copiar">Copiar</button><a class="li" target="_blank" rel="noopener" href="https://wa.me/?text='+encodeURIComponent(x.t+(x.v?.length?'\n\n'+refs(x):''))+'">WhatsApp</a></div></div>';
function pinta(){const l=q('cv');l.innerHTML=C.m.map(balao).join('');l.hidden=!C.m.length;q('pc').hidden=!C.m.length;q('pq').placeholder=C.m.length?'Escreva aqui':'Ex.: Quem foi a avó de Timóteo?';
 const s=C.m.at(-1)?.s?.length?C.m.at(-1).s:C.m.length?[]:['Quem foi a avó de Timóteo?','Me explique a parábola do filho pródigo','Me dê uma ideia de sermão sobre perdão'];
 q('pe').innerHTML=s.length?(C.m.length?'Continue: ':'Exemplos: ')+s.map(x=>'<button class="li" type="button">'+E(x)+'</button>').join(' '):'';
 const u=l.lastElementChild;if(u)l.scrollTop=C.m.at(-1).e?l.scrollHeight:u.offsetTop-l.offsetTop-10;
 const o=G.filter(c=>c!==C);q('pa').hidden=!o.length;q('pa').innerHTML='<summary>Conversas guardadas</summary>'+o.map(c=>'<div><button class="li" type="button" data-g="'+G.indexOf(c)+'">'+E(c.m[0].t.slice(0,70))+'</button><button class="li" type="button" data-x="'+G.indexOf(c)+'" aria-label="Apagar esta conversa">Apagar</button></div>').join('')}

/* ---------- Uma vez da conversa ---------- */
const papo=()=>{const l=C.m.slice(-14);while(l.length&&!l[0].e)l.shift();return l.map(x=>({role:x.e?'user':'model',parts:[{text:x.e?x.t:JSON.stringify({resposta:x.t,origem:x.o,referencias:(x.v||[]).map(v=>v.ref)})}]}))};
async function envia(t){t=t.trim();if(!t||ocupado)return false;ocupado=true;cala();const c=C;c.m.push({e:1,t});pinta();q('pq').value='';q('pb').disabled=true;let ok=false;
 try{diz('Pensando...');let d=await MMIA.json(REGRA,papo(),.5),v=await MMIA.versiculos(d.referencias);
  if(d.origem!=='conversa'&&d.resposta){diz('Conferindo na Bíblia...');const f=await MMIA.json(CONFERE,'Conversa:\n'+c.m.slice(-6).map(x=>(x.e?'Pastor: ':'IA: ')+x.t).join('\n')+'\n\nRascunho: '+JSON.stringify(d)+'\n\nTexto dos versículos:\n'+(v.map(x=>'['+x.ref+'] '+x.t).join('\n')||'(nenhuma referência do rascunho foi encontrada na Bíblia)'),.1);if(f.resposta){d={...d,...f};v=await MMIA.versiculos(d.referencias)}}
  if(!d.resposta)throw Error('FORMATO');
  const limpo=s=>String(s).replace(/\*+/g,'').trim();c.m.push({t:limpo(d.resposta),o:d.origem==='biblia'&&!v.length?'historia':d.origem,v,s:[].concat(d.sugestoes||[]).map(limpo).filter(Boolean).slice(0,2)});diz('');ok=true}
 catch(e){c.m.pop();if(c===C)q('pq').value=t;diz(MMIA.erro(e))}
 ocupado=false;q('pb').disabled=false;if(c===C||ok){guarda();pinta();if(ok&&c===C)q('cv').scrollIntoView({block:'start'})}return ok&&c===C}

/* ---------- Voz ---------- */
const SR=window.SpeechRecognition||window.webkitSpeechRecognition,F=window.speechSynthesis;let voz=false,rec=null,vez=0;
function cala(){vez++;F?.cancel();for(const b of document.querySelectorAll('[data-a=ouvir]'))b.textContent='Ouvir'}
// lê em pedaços: textos longos param no meio em alguns celulares
function le(x,fim){if(!F)return fim?.();cala();const n=vez,ped=(x.t+' '+(x.v||[]).map(v=>v.ref.replace(/^([123]) /,(m,a)=>['','Primeiro ','Segundo ','Terceiro '][a]).replace(/ (\d+)\.(\d+)/,' capítulo $1, versículo $2')).join('. ')).match(/[^.!?]+[.!?]*/g)||[x.t],pt=F.getVoices().find(v=>/^pt.BR/i.test(v.lang));
 const vai=i=>{if(n!==vez)return;if(i>=ped.length)return fim?.();const u=new SpeechSynthesisUtterance(ped[i].trim());u.lang='pt-BR';if(pt)u.voice=pt;u.rate=.95;u.onend=()=>vai(i+1);u.onerror=()=>{if(n===vez)fim?.()};F.speak(u)};vai(0)}
function paraVoz(m=''){voz=false;cala();rec?.abort();rec=null;q('pf').textContent='Conversar falando';q('pf').classList.remove('on');diz(m)}
function escuta(){if(!voz)return;let ouvi='';diz('Estou ouvindo. Pode falar.');const r=rec=new SR;r.lang='pt-BR';r.interimResults=true;
 r.onresult=e=>{ouvi=[...e.results].map(x=>x[0].transcript).join(' ');q('pq').value=ouvi};
 r.onerror=e=>{if(/not-allowed|service-not-allowed|audio-capture/.test(e.error))paraVoz('O microfone não foi liberado. Toque no cadeado, ao lado do endereço, e permita.');else if(e.error==='network')paraVoz('A voz não funcionou agora. Escreva a mensagem.')};
 r.onend=async()=>{if(rec!==r)return;rec=null;if(!voz)return;if(!ouvi.trim())return paraVoz('Não ouvi nada. Toque em "Conversar falando" para continuar.');
  if(await envia(ouvi)){if(voz){diz('Respondendo. Toque em "Parar" para interromper.');le(C.m.at(-1),escuta)}}else if(voz)paraVoz(q('ps').textContent)};
 try{r.start()}catch{paraVoz('O microfone não abriu. Escreva a mensagem.')}}
if(SR&&F){q('pf').hidden=false;q('pf').onclick=()=>{if(voz)return paraVoz();if(ocupado)return;voz=true;cala();F.speak(new SpeechSynthesisUtterance(''));q('pf').textContent='Parar';q('pf').classList.add('on');escuta()}}
addEventListener('pagehide',()=>{F?.cancel();rec?.abort()});

/* ---------- Botões ---------- */
q('fp').onsubmit=e=>{e.preventDefault();if(voz)paraVoz();envia(q('pq').value)};
q('pq').onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();q('fp').requestSubmit()}};
q('pe').onclick=e=>{const b=e.target.closest('button');if(b){if(voz)paraVoz();envia(b.textContent)}};
const outra=()=>{if(voz)paraVoz();cala();guarda();C={m:[]};diz('');pinta();q('fp').scrollIntoView();q('pq').focus({preventScroll:true})};
q('pn').onclick=outra;
q('px').onclick=()=>{if(!confirm('Apagar esta conversa e começar outra? Não dá para desfazer.'))return;G=G.filter(c=>c!==C);C={m:[]};outra()};
q('pa').onclick=e=>{const{g,x}=e.target.dataset;if(g){if(voz)paraVoz();cala();guarda();C=G[g];q('pa').open=false;diz('');pinta();q('fp').scrollIntoView()}if(x&&confirm('Apagar esta conversa?')){G.splice(x,1);guarda();pinta()}};
q('cv').onclick=async e=>{const b=e.target.closest('[data-a]');if(!b)return;const x=C.m[b.closest('[data-i]').dataset.i];
 if(b.dataset.a==='ouvir'){if(b.textContent==='Parar')return cala();if(voz)paraVoz();le(x,()=>{b.textContent='Ouvir'});b.textContent='Parar'}
 else{try{await navigator.clipboard.writeText(x.t+(x.v?.length?'\n\n'+refs(x):''));b.textContent='Copiado'}catch{b.textContent='Não deu para copiar'}setTimeout(()=>{b.textContent='Copiar'},2000)}};
if(G[0]&&G[0].m.at(-1)&&!G[0].m.at(-1).e)C=G[0];
pinta();
// pergunta que veio da busca da capa: já fica escrita; a IA só responde quando a pessoa toca em enviar
{const p=new URLSearchParams(location.search).get('pergunta');if(p){q('pq').value=p.slice(0,300);scrollTo(0,q('pq').getBoundingClientRect().top+scrollY-120)}}
}
