/* IA do manual (Gemini). Só funciona quando a pessoa toca num botão. A chave é a do aparelho (manual-chave.js), nunca fica aqui.
   Os versículos não vêm da IA: são buscados na Bíblia (Almeida Revista e Atualizada) pela referência. */
window.MMIA=(()=>{
const MODELOS = ['gemini-3.8-flash', 'gemini-3.7-flash', 'gemini-3.6-flash', 'gemini-3.5-flash', 'gemini-3.5-flash-lite'];
const LIVROS='GEN Gênesis,EXO Êxodo,LEV Levítico,NUM Números,DEU Deuteronômio,JOS Josué,JDG Juízes,RUT Rute,1SA 1 Samuel,2SA 2 Samuel,1KI 1 Reis,2KI 2 Reis,1CH 1 Crônicas,2CH 2 Crônicas,EZR Esdras,NEH Neemias,EST Ester,JOB Jó,PSA Salmos,PRO Provérbios,ECC Eclesiastes,SNG Cantares,ISA Isaías,JER Jeremias,LAM Lamentações,EZK Ezequiel,DAN Daniel,HOS Oseias,JOL Joel,AMO Amós,OBA Obadias,JON Jonas,MIC Miqueias,NAM Naum,HAB Habacuque,ZEP Sofonias,HAG Ageu,ZEC Zacarias,MAL Malaquias,MAT Mateus,MRK Marcos,LUK Lucas,JHN João,ACT Atos,ROM Romanos,1CO 1 Coríntios,2CO 2 Coríntios,GAL Gálatas,EPH Efésios,PHP Filipenses,COL Colossenses,1TH 1 Tessalonicenses,2TH 2 Tessalonicenses,1TI 1 Timóteo,2TI 2 Timóteo,TIT Tito,PHM Filemom,HEB Hebreus,JAS Tiago,1PE 1 Pedro,2PE 2 Pedro,1JN 1 João,2JN 2 João,3JN 3 João,JUD Judas,REV Apocalipse'.split(',').map(x=>[x.slice(0,3),x.slice(4)]);
const BASES=['https://raw.githubusercontent.com/damarals/biblias/main/data/canonical/ARA/','https://cdn.jsdelivr.net/gh/damarals/biblias@main/data/canonical/ARA/'];
const chato=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f\s]/g,'').toLowerCase();
const NOMES=LIVROS.map(x=>chato(x[1])),APELIDO={salmo:'salmos',canticos:'cantares',canticodoscanticos:'cantares',atosdosapostolos:'atos',filemon:'filemom'},UM=['OBA','PHM','2JN','3JN','JUD'],BIB={};
async function livro(c){if(BIB[c])return BIB[c];for(const b of BASES)try{const r=await fetch(b+c+'.json',{signal:AbortSignal.timeout(20000)});if(r.ok)return BIB[c]=await r.json()}catch{}throw Error('REDE')}
async function versiculo(ref){const m=String(ref).trim().match(/^((?:[123]\s*)?[^\d]+?)\s*(\d+)(?:[:.](\d+)(?:\s*[-–]\s*(\d+))?)?$/);if(!m)return null;const n=chato(m[1]),i=NOMES.indexOf(APELIDO[n]||n);if(i<0)return null;
 let c=+m[2],v=+m[3];if(!v){if(!UM.includes(LIVROS[i][0]))return null;v=c;c=1}const f=Math.max(v,Math.min(+(m[4]||v),v+5)),L=(await livro(LIVROS[i][0])).chapters.find(x=>x.number===c)?.verses.filter(x=>x.number>=v&&x.number<=f&&x.text)||[];
 return L.length?{ref:LIVROS[i][1]+' '+c+'.'+v+(f>v?'-'+f:''),t:L.map(x=>x.text.trim()).join(' ')}:null}
const versiculos=async l=>(await Promise.all([].concat(l||[]).slice(0,5).map(versiculo))).filter(Boolean);
const parado={}; // modelo sem cota vai para o fim da fila por 10 minutos
async function json(sistema,texto,calor=.4,primeiro=''){const chaves=window.MMChave?.todas()||[];if(!chaves.length)throw Error('SEMCHAVE');let falha,pref='';try{pref=localStorage.getItem('esboco_modelo')||''}catch{}
 // modelo ocupado, sem cota, retirado ou mais de 1 minuto sem responder: passa para o próximo
 const livre=m=>Date.now()-(parado[m]||0)>6e5,todos=[...new Set([primeiro,pref,...MODELOS])].filter(Boolean),fila=[...todos.filter(livre),...todos.filter(m=>!livre(m))];
 if(primeiro)fila.splice(1,0,fila[0]); // com pressa (ler foto): repete o mais rápido antes de ir para os lentos
 let antes='';
 for(const[m,chave]of[...chaves.flatMap(c=>fila.map(m=>[m,c])),...fila.map(m=>[m,chaves[0]])]){if(m===antes)await new Promise(ok=>setTimeout(ok,2500));antes=m;let r,j;try{r=await fetch('https://generativelanguage.googleapis.com/v1beta/models/'+encodeURIComponent(m)+':generateContent',{method:'POST',signal:AbortSignal.timeout(primeiro?3e4:6e4),headers:{'Content-Type':'application/json','x-goog-api-key':chave},body:JSON.stringify({systemInstruction:{parts:[{text:sistema}]},contents:Array.isArray(texto)?texto:[{role:'user',parts:[{text:texto}]}],generationConfig:{temperature:calor,responseMimeType:'application/json',maxOutputTokens:8192,...(/^gemini-[3-9]/.test(m)?{thinkingConfig:{thinkingLevel:'low'}}:{})}})});j=await r.json()}catch(e){if(e.name==='TimeoutError')parado[m]=Date.now();falha=Error('REDE');continue}
  if(!r.ok){if(r.status===429&&chave===chaves.at(-1))parado[m]=Date.now();const e=j?.error?.message||'';const x=/API key/i.test(e)?'CHAVE':r.status===429?'LIMITE':'SERVIDOR';if(!/CHAVE|LIMITE/.test(falha?.message))falha=Error(x);continue}
  if(j.promptFeedback?.blockReason)throw Error('RECUSA');
  const t=(j.candidates?.[0]?.content?.parts||[]).filter(p=>!p.thought).map(p=>p.text||'').join('');try{return JSON.parse(t.slice(t.indexOf('{'),t.lastIndexOf('}')+1).replace(/,\s*([}\]])/g,'$1'))}catch{falha=Error('FORMATO')}}
 throw falha}
const erro=e=>({SEMCHAVE:'Falta a chave do Google neste aparelho. Toque em "Entrar na nuvem", no canto da tela, para ela vir sozinha.',REDE:'Sem conexão. Confira a internet e tente de novo.',CHAVE:'A chave do Google não funcionou. Troque a chave no gerador de esboço.',LIMITE:'O limite de uso do Google acabou por agora. Espere um pouco.',RECUSA:'A IA não respondeu a esse pedido. Escreva de outro jeito.'}[e.message]||'Não deu certo desta vez. Tente de novo.');
return{json,versiculo,versiculos,erro}})();
