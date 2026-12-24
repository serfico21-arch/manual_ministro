/* Perguntas sobre a Bíblia, com IA (Gemini). A chave é a do manual e fica só neste aparelho.
   A IA indica a referência; o texto do versículo vem da Bíblia de verdade, e a resposta é conferida com ele antes de aparecer. */
{
const q=i=>document.getElementById(i),E=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';'),K='mm-perguntas';
const chato=s=>s.normalize('NFD').replace(/[\u0300-\u036f\s]/g,'').toLowerCase();
let H=[];try{H=JSON.parse(localStorage.getItem(K))||[]}catch{}if(!Array.isArray(H))H=[];
const FORMA='{"resposta":"","origem":"biblia","referencias":[""],"saiba":""}';
const REGRA='Você responde perguntas sobre a Bíblia para um pastor evangélico pentecostal brasileiro. Português do Brasil, palavras simples. A pergunta pode ter erros de digitação ou vir ditada por voz: entenda a intenção. Responda só com JSON: '+FORMA+'. resposta: direta, começando pelo nome ou fato pedido, até 40 palavras. origem: "biblia" se o texto bíblico afirma; "historia" se vem da história, da arqueologia ou da tradição, e não do texto bíblico; "nao_informa" se a Bíblia não diz e não há fonte segura; "fora" se a pergunta não é sobre a Bíblia, a fé cristã ou a história bíblica. referencias: de 1 a 4 versículos que provam a resposta, com o nome completo do livro, no formato "2 Timóteo 1:5"; vazio se não houver. saiba: um detalhe bíblico ligado ao assunto, até 35 palavras, ou vazio. Use só os 66 livros. Se houver mais de uma resposta certa (nomes repetidos, vários filhos), diga isso. Se os cristãos têm opiniões diferentes, diga em uma frase. Nunca invente nome, número nem referência.';
const CONFERE='Você confere respostas sobre a Bíblia. Recebe a pergunta, um rascunho e o texto real dos versículos citados. Corrija o rascunho no que o texto não confirma: tire a afirmação errada, tire as referências que não provam a resposta e, se nada prova, troque origem para "historia" ou "nao_informa" e diga isso com clareza. Se faltou um versículo melhor, pode acrescentar. Mantenha o rascunho quando estiver certo. Mesmo tamanho, palavras simples, português do Brasil, sem comentar a conferência. Responda só com JSON: '+FORMA+'.';
const SELO={biblia:'Está na Bíblia',historia:'História ou tradição, não está escrito na Bíblia',nao_informa:'A Bíblia não informa',fora:'Fora do assunto'};
const textos=MMIA.versiculos,ia=(r,t)=>MMIA.json(r,t,.1);
async function responde(p){p=p.trim();if(!p)return diz('Escreva a sua pergunta.');
 const ja=H.find(x=>chato(x.p)===chato(p));if(ja)return mostra(ja);
 q('pb').disabled=true;q('r').innerHTML='';
 try{diz('Procurando a resposta...');const a=await ia(REGRA,'Pergunta: '+p);let v=await textos(a.referencias),d=a;
  if(a.origem!=='fora'){diz('Conferindo com o texto da Bíblia...');d=await ia(CONFERE,'Pergunta: '+p+'\nRascunho: '+JSON.stringify(a)+'\nTexto dos versículos:\n'+(v.map(x=>'['+x.ref+'] '+x.t).join('\n')||'(nenhuma referência do rascunho foi encontrada na Bíblia)'));v=await textos(d.referencias)}
  if(!d.resposta)throw Error('FORMATO');if(d.origem==='biblia'&&!v.length)d.origem='historia';
  const x={p,r:String(d.resposta),o:SELO[d.origem]?d.origem:'historia',s:String(d.saiba||''),v};if(x.o!=='fora'){H=[x,...H].slice(0,30);try{localStorage.setItem(K,JSON.stringify(H))}catch{}}diz('');mostra(x);antigas()}
 catch(e){diz(E(MMIA.erro(e)))}
 finally{q('pb').disabled=false}}
const diz=t=>{q('ps').innerHTML=t};
function mostra(x){diz('');q('pq').value=x.p;q('r').innerHTML='<p class="selo '+x.o+'">'+SELO[x.o]+'</p><p class="rs">'+E(x.r)+'</p>'+x.v.map(v=>'<blockquote>'+E(v.t)+' <b>('+E(v.ref)+')</b></blockquote>').join('')+(x.s?'<p style="margin-top:18px"><b>Saiba mais:</b> '+E(x.s)+'</p>':'')+'<div class="ac"><button class="b s p" type="button" id="rc">Copiar</button><a class="b p" target="_blank" rel="noopener" href="https://wa.me/?text='+encodeURIComponent(plano(x))+'">WhatsApp</a></div><p class="nt">Resposta feita com inteligência artificial. Confira os versículos na sua Bíblia. Texto: Almeida Revista e Atualizada.</p>';
 q('rc').onclick=async e=>{try{await navigator.clipboard.writeText(plano(x));e.target.textContent='Copiado'}catch{e.target.textContent='Não deu para copiar'}};q('r').scrollIntoView({block:'nearest'})}
const plano=x=>'*'+x.p+'*\n\n'+x.r+(x.v.length?'\n\n'+x.v.map(v=>v.t+' ('+v.ref+')').join('\n\n'):'');
function antigas(){q('pa').innerHTML=H.length?'<summary>Perguntas já feitas</summary>'+H.map((x,i)=>'<button class="li" type="button" data-h="'+i+'">'+E(x.p)+'</button>').join(''):'';q('pa').hidden=!H.length}
q('pa').onclick=e=>{const i=e.target.dataset.h;if(i){q('pa').open=false;mostra(H[i])}};
q('fp').onsubmit=e=>{e.preventDefault();q('pq').blur();responde(q('pq').value)};
q('pe').onclick=e=>{const b=e.target.closest('button');if(b){q('pq').value=b.textContent;responde(b.textContent)}};
// falar em vez de digitar, onde o navegador permite
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(SR){q('pf').hidden=false;let s=null;q('pf').onclick=()=>{if(s)return s.stop();s=new SR;s.lang='pt-BR';q('pf').textContent='Ouvindo...';s.onresult=e=>{q('pq').value=e.results[0][0].transcript;responde(q('pq').value)};s.onerror=e=>{if(e.error!=='no-speech'&&e.error!=='aborted')diz('O microfone não funcionou. Escreva a pergunta.')};s.onend=()=>{s=null;q('pf').textContent='Falar'};try{s.start()}catch{s=null;q('pf').textContent='Falar'}}}
antigas();
}
