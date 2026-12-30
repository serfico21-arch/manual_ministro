/* Agenda e anotações: calendário, lembretes, notas e aulas de batismo. A base (datas, repetições e avisos) está em agenda-base.js */
{
const $=i=>document.getElementById(i),A=MMAgenda,{E,data,iso,mais,hoje,hora}=A;
const AULAS=['Aula 1: Deus e a Bíblia','Aula 2: Pecado, arrependimento e salvação','Aula 3: A nova vida com Cristo','Aula 4: O batismo nas águas','Aula 5: O Espírito Santo','Aula 6: A igreja, a Santa Ceia e o compromisso','Encontro final: conversa e ensaio'];
const IOS=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1;
const REP={sem:'toda semana',mes:'todo mês',ano:'todo ano'};
let dia=hoje(),mes=data(dia),ed=null;mes.setDate(1);

// feriados nacionais e datas da igreja
function datas(y){const a=y%19,b=y/100|0,c=y%100,d=b/4|0,e=b%4,g=(8*b+13)/25|0,h=(19*a+b-d-g+15)%30,j=c/4|0,k=c%4,m=(a+11*h)/319|0,r=(2*e+2*j-k-h+m+32)%7,n=(h-m+r+90)/25|0,p=(h-m+r+n+19)%32;
 const pa=y+'-'+String(n).padStart(2,'0')+'-'+String(p).padStart(2,'0'),dom=(m,q)=>{const d=new Date(y,m,1);d.setDate(1+(7-d.getDay())%7+7*(q-1));return iso(d)};
 const o={},f=(s,t,v)=>{(o[s]??=[]).push({t,v})};
 f(y+'-01-01','Ano Novo',1);f(mais(pa,-2),'Sexta-feira da Paixão',1);f(pa,'Páscoa');f(y+'-04-21','Tiradentes',1);f(y+'-05-01','Dia do Trabalho',1);f(dom(4,2),'Dia das Mães');f(mais(pa,49),'Pentecostes');f(dom(7,2),'Dia dos Pais');f(y+'-09-07','Independência do Brasil',1);f(y+'-10-12','Feriado nacional e Dia das Crianças',1);f(y+'-10-31','Dia da Reforma');f(y+'-11-02','Finados',1);f(y+'-11-15','Proclamação da República',1);f(y+'-11-20','Consciência Negra',1);f(dom(11,2),'Dia da Bíblia');f(y+'-12-25','Natal',1);return o}
const especiais=s=>datas(+s.slice(0,4))[s]||[];
const longo=s=>data(s).toLocaleDateString('pt-BR',{weekday:'long',day:'numeric',month:'long',year:'numeric'});

function item(o,s){const ok=s&&A.feito(o,s),k='data-id="'+E(o.id)+'" data-s="'+(s||'')+'"';
 if(o.visita)return'<div class="it"><h4>'+E(o.t)+'</h4><p class="q">'+E(A.quando(o,s))+'</p><p>Marcada em Visitas.</p></div>';
 return'<div class="it'+(ok?' ok':'')+'"><h4>'+E(o.t||'Anotação')+'</h4>'+(s?'<p class="q">'+E(A.quando(o,s))+(o.r?', '+REP[o.r]:'')+'</p>':'')+(o.x?'<p>'+E(o.x)+'</p>':'')
 +'<div class="ac">'+(s?'<button class="b p" type="button" data-f="feito" '+k+'>'+(ok?'Desmarcar':'Feito')+'</button>':'')+'<button class="b s p" type="button" data-f="edita" '+k+'>Editar</button>'+(s&&!ok?'<button class="b s p" type="button" data-f="cal" '+k+'>Pôr no calendário do celular</button>':'')+'<button class="b s p" type="button" data-f="apaga" '+k+'>Apagar</button></div></div>'}

function pinta(){
 const y=mes.getFullYear(),m=mes.getMonth(),u=new Date(y,m+1,0).getDate(),v=mes.getDay();
 $('mt').textContent=mes.toLocaleDateString('pt-BR',{month:'long',year:'numeric'});
 let h='<tr>'+'<td></td>'.repeat(v);
 for(let d=1;d<=u;d++){const s=iso(new Date(y,m,d)),l=A.em(s),e=especiais(s);if(d>1&&(d+v)%7===1)h+='</tr><tr>';
  h+='<td><button type="button" data-d="'+s+'" aria-pressed="'+(s===dia)+'"'+(s===hoje()?' aria-current="date"':'')+' class="'+(s===hoje()?'hj ':'')+(e.some(x=>x.v)?'fer':'')+'" aria-label="'+E(longo(s)+(l.length?', '+l.length+(l.length>1?' lembretes':' lembrete'):'')+e.map(x=>', '+x.t).join(''))+'">'+d+'<i>'+l.slice(0,3).map(o=>'<u class="'+(o.visita?'v':A.feito(o,s)?'k':'')+'"></u>').join('')+'</i></button></td>'}
 $('ds').innerHTML=h+'<td></td>'.repeat((7-(u+v)%7)%7)+'</tr>';
 const l=A.em(dia),e=especiais(dia);
 $('dia').innerHTML='<h3>'+E(longo(dia))+'</h3>'+(e.length?'<p>'+e.map(x=>E(x.t)).join('. ')+'.</p>':'')+(l.map(o=>item(o,dia)).join('')||'<p class="vz">Nada marcado neste dia.</p>')+'<div class="ac"><button class="b" type="button" data-f="novo">Marcar neste dia</button>'+(dia!==hoje()?'<button class="b s" type="button" data-f="hoje">Ir para hoje</button>':'')+'</div>';
 // próximos 60 dias; cada repetição aparece uma vez só
 const vis=new Set,px=[];for(let i=0;i<=60;i++){const s=mais(hoje(),i);for(const o of A.em(s))if(!A.feito(o,s)&&!vis.has(o.id)){vis.add(o.id);px.push(item(o,s))}}
 const atr=A.ler().filter(o=>o.d&&!o.r&&o.d<hoje()&&!A.feito(o,o.d)).sort((a,b)=>b.d.localeCompare(a.d)).slice(0,10);
 $('px').innerHTML=(px.join('')||'<p class="vz">Nenhum lembrete nos próximos 60 dias.</p>')+(atr.length?'<h2 style="margin:26px 0 6px">Já passaram e não foram marcados como feitos</h2>'+atr.map(o=>item(o,o.d)).join(''):'');
 $('nt').innerHTML=A.ler().filter(o=>!o.d).sort((a,b)=>b.id.localeCompare(a.id)).map(o=>item(o,'')).join('')||'<p class="vz">Nenhuma anotação. Escreva acima e deixe o dia vazio.</p>'}

function salva(l,av){try{A.gravar(l)}catch{$(av||'st').textContent='Não consegui salvar neste aparelho.';return false}pinta();return true}
function limpa(){ed=null;for(const i of['t','d','h','x'])$('c_'+i).value='';$('c_r').value='';$('c_a').value='60';$('ft').textContent='Novo lembrete ou anotação';$('cn').hidden=true}
const mostra=e=>e.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'start'});
const vai=s=>{dia=s;mes=data(s);mes.setDate(1)};
$('fm').onsubmit=e=>{e.preventDefault();const l=A.ler(),c=i=>$('c_'+i).value.trim(),n={t:c('t'),x:c('x'),d:c('d'),h:c('h'),r:c('r'),a:$('c_a').value===''?'':+$('c_a').value};
 if(!n.t&&!n.x){$('st').textContent='Escreva o que é.';$('c_t').focus();return}
 if(!n.d&&(n.h||n.r)){$('st').textContent='Escolha o dia do lembrete.';$('c_d').focus();return}
 if(!n.d){n.h=n.r='';n.a=''}
 const i=l.findIndex(o=>o.id===ed);if(i>=0)l[i]={...l[i],...n};else l.push({id:Date.now().toString(36)+Math.random().toString(36).slice(2,5),...n});
 if(n.d)vai(n.d);if(!salva(l))return;limpa();$('st').textContent=n.d?'Salvo na agenda.':'Anotação guardada.'};
$('fm').oninput=()=>$('st').textContent='';
$('cn').onclick=()=>{limpa();$('st').textContent=''};
$('ds').onclick=e=>{const b=e.target.closest('[data-d]');if(!b)return;dia=b.dataset.d;pinta();$('ds').querySelector('[data-d="'+dia+'"]').focus()};
const muda=n=>()=>{mes.setMonth(mes.getMonth()+n);dia=hoje().startsWith(iso(mes).slice(0,7))?hoje():iso(mes);pinta()};$('ma').onclick=muda(-1);$('mp').onclick=muda(1);

// calendário do celular: no Android abre o Google Agenda já preenchido; no iPhone baixa o arquivo do calendário
const limpo=s=>s.replace(/-/g,'');
const zero=n=>String(n).padStart(2,'0');
const hor=(s,h,m=0)=>{const d=data(s),[a,b]=h.split(':');d.setHours(+a,+b+m);return limpo(iso(d))+'T'+zero(d.getHours())+zero(d.getMinutes())+'00'};
const regra=o=>{if(!o.r)return'';const d=+o.d.slice(8);return'RRULE:FREQ='+{sem:'WEEKLY',mes:'MONTHLY',ano:'YEARLY'}[o.r]+(o.r==='mes'&&d>28?';BYMONTHDAY='+Array.from({length:d-27},(_,i)=>28+i).join(',')+';BYSETPOS=-1':'')};
const google=(o,s)=>'https://calendar.google.com/calendar/render?'+new URLSearchParams({action:'TEMPLATE',text:o.t||'Lembrete',details:o.x||'',dates:o.h?hor(s,o.h)+'/'+hor(s,o.h,60):limpo(s)+'/'+limpo(mais(s,1)),ctz:Intl.DateTimeFormat().resolvedOptions().timeZone||'America/Sao_Paulo',...(o.r?{recur:regra(o)}:{})});
function ics(l){const x=t=>String(t).replace(/([\\;,])/g,'\\$1').replace(/\r?\n/g,'\\n'),dobra=t=>{let r='',n=0;for(const c of t){const b=new TextEncoder().encode(c).length;if(n+b>73){r+='\r\n ';n=1}r+=c;n+=b}return r};
 const ag=new Date().toISOString().replace(/[-:]|\.\d+/g,'');
 return['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Manual do Ministro Sérgio Costa//Agenda//PT','CALSCALE:GREGORIAN',...l.flatMap(({o,s})=>['BEGIN:VEVENT','UID:'+o.id+'@manual-do-ministro','DTSTAMP:'+ag,...(o.h?['DTSTART:'+hor(s,o.h),'DTEND:'+hor(s,o.h,60)]:['DTSTART;VALUE=DATE:'+limpo(s),'DTEND;VALUE=DATE:'+limpo(mais(s,1))]),'SUMMARY:'+x(o.t||'Lembrete'),...(o.x?['DESCRIPTION:'+x(o.x)]:[]),...(o.r?[regra(o)]:[]),...(o.a===''||o.a==null?[]:['BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+x(o.t||'Lembrete'),'TRIGGER:'+(o.h?'-PT'+o.a+'M':'PT'+(480-o.a)+'M').replace('PT-','-PT'),'END:VALARM']),'END:VEVENT']),'END:VCALENDAR'].map(dobra).join('\r\n')+'\r\n'}
const baixa=(t,n)=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:'text/calendar'}));a.download=n;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000)};
$('ics').onclick=()=>{const l=A.ler().filter(o=>o.d&&(o.r||o.d>=hoje())).map(o=>({o,s:o.d}));if(!l.length){$('avs').textContent='Não há lembretes para baixar.';return}baixa(ics(l),'agenda-do-ministro.ics');$('avs').textContent='Arquivo baixado. Abra o arquivo e confirme no calendário do celular.'};

document.querySelector('.mm-corpo').addEventListener('click',e=>{const b=e.target.closest('[data-f]');if(!b)return;const f=b.dataset.f,s=b.dataset.s,l=A.ler(),o=l.find(x=>x.id===b.dataset.id);
 if(f==='novo'){limpa();$('st').textContent='';$('c_d').value=dia;mostra($('fm'));$('c_t').focus({preventScroll:true});return}
 if(f==='hoje'){vai(hoje());pinta();return}
 if(!o)return;
 if(f==='feito'){o.f=A.feito(o,s)?o.f.filter(x=>x!==s):[...(o.f||[]),s];salva(l)}
 if(f==='edita'){ed=o.id;for(const i of['t','d','h','x','r'])$('c_'+i).value=o[i]||'';$('c_a').value=o.d?String(o.a??''):'60';$('ft').textContent='Mudar';$('cn').hidden=false;$('st').textContent='';mostra($('fm'))}
 if(f==='apaga'&&confirm('Apagar "'+(o.t||o.x.slice(0,40))+'"?'+(o.r?'\n\nEle se repete '+REP[o.r]+'. Todas as repetições serão apagadas.':''))){if(ed===o.id)limpa();salva(l.filter(x=>x!==o))}
 if(f==='cal'){if(IOS)baixa(ics([{o,s:o.r?o.d:s}]),'lembrete.ics');else open(google(o,s),'_blank','noopener')}});

$('au').onsubmit=e=>{e.preventDefault();const d=$('aud').value,h=$('auh').value,l=A.ler();if(!d||!h)return;
 if(l.some(o=>o.aula&&o.d>=hoje()&&!A.feito(o,o.d))&&!confirm('Já existem aulas marcadas. Marcar outra turma?'))return;
 const g=Date.now().toString(36);AULAS.forEach((t,i)=>l.push({id:g+'a'+i,t:'Batismo, '+t,x:'',d:mais(d,7*i),h,r:'',a:60,aula:1}));vai(d);if(salva(l,'aus'))$('aus').textContent='Pronto. A última é em '+longo(mais(d,42))+'. Para mudar uma aula, toque em Editar.'};

function avisos(){const p='Notification'in window?Notification.permission:'';$('avb').hidden=!p||p==='granted';if(p==='granted')$('avs').textContent='Avisos ligados neste aparelho.'}
$('avb').onclick=async()=>{const p=await Notification.requestPermission();avisos();if(p!=='granted')$('avs').textContent='O navegador não liberou os avisos. O lembrete ainda aparece na tela quando o manual está aberto.'};
limpa();avisos();pinta();
const aulas=()=>{if(location.hash==='#aulas')requestAnimationFrame(()=>mostra($('au')))};aulas();addEventListener('hashchange',aulas);
addEventListener('storage',e=>{if(e.key==='mm-agenda')pinta()});
}
