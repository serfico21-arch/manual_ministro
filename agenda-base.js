/* Base da agenda do manual: datas, repetições, faixa "Hoje" da página inicial e avisos na hora.
   Dado mm-agenda: [{id,t título,x anotação,d dia,h hora,r repetir (sem|mes|ano),a minutos antes ('' sem aviso),f dias já feitos}].
   O navegador só avisa com o manual aberto; por isso cada lembrete também pode ir para o calendário do celular. */
window.MMAgenda=(()=>{
const K='mm-agenda',V='mm-agenda-avisados';
const E=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const z=n=>String(n).padStart(2,'0'),iso=d=>d.getFullYear()+'-'+z(d.getMonth()+1)+'-'+z(d.getDate());
const data=s=>{const [a,m,d]=s.split('-');return new Date(+a,m-1,+d)},mais=(s,n)=>{const d=data(s);d.setDate(d.getDate()+n);return iso(d)};
const hoje=()=>iso(new Date);
const hora=h=>h?h.replace(/^0(?=\d)/,'').replace(':00','h').replace(':','h'):'';
const lista=k=>{try{const a=JSON.parse(localStorage.getItem(k)||'[]');return Array.isArray(a)?a:[]}catch{return[]}};
const ler=()=>lista(K).filter(o=>o&&o.id&&(o.t||o.x)),gravar=a=>localStorage.setItem(K,JSON.stringify(a));
// o compromisso cai neste dia? no mês mais curto, o dia 31 vira o último dia
function cai(o,s){if(!o.d||s<o.d)return false;if(s===o.d)return true;if(!o.r)return false;const a=data(o.d),b=data(s);
 if(o.r==='sem')return a.getDay()===b.getDay();
 const fim=new Date(b.getFullYear(),b.getMonth()+1,0).getDate();
 return b.getDate()===Math.min(a.getDate(),fim)&&(o.r==='mes'||a.getMonth()===b.getMonth())}
const feito=(o,s)=>(o.f||[]).includes(s);
// próximo contato marcado em Visitas aparece junto, só para ver
const visitas=s=>lista('fc_visitas').filter(v=>v&&v.prox===s&&v.nome).map(v=>({id:'v'+v.id,t:'Visita: '+v.nome,d:s,h:'',visita:true}));
const em=s=>[...ler().filter(o=>cai(o,s)),...visitas(s)].sort((a,b)=>(a.h||'').localeCompare(b.h||''));
// lembretes cuja hora de avisar já chegou, nas últimas 12 horas
function devidos(agora=new Date){const r=[],ja=lista(V);
 for(let i=0;i<=1;i++){const s=mais(iso(agora),i);for(const o of em(s)){if(o.visita||o.a===''||o.a==null||feito(o,s))continue;
  const q=data(s),[h,m]=(o.h||'08:00').split(':');q.setHours(+h,+m-o.a,0,0);const k=o.id+'|'+s+'|'+(o.h||'')+'|'+o.a,p=agora-q;
  if(p>=0&&p<432e5&&!ja.includes(k))r.push({o,s,k})}}return r}
const quando=(o,s)=>(s===hoje()?'Hoje':s===mais(hoje(),1)?'Amanhã':data(s).toLocaleDateString('pt-BR',{weekday:'long',day:'numeric',month:'long'}))+(o.h?', às '+hora(o.h):'');
function vigia(){const l=devidos();if(!l.length)return;localStorage.setItem(V,JSON.stringify([...lista(V),...l.map(x=>x.k)].slice(-200)));
 for(const {o,s,k} of l){const t=o.t||'Lembrete',c=quando(o,s);
  let b=document.getElementById('mm-lembra');if(!b){b=document.createElement('div');b.id='mm-lembra';b.setAttribute('role','alert');document.body.append(b)}
  const d=document.createElement('div');d.innerHTML='<b>'+E(t)+'</b><span>'+E(c)+'</span><button type="button">Entendi</button>';d.querySelector('button').onclick=()=>{d.remove();if(!b.children.length)b.remove()};b.append(d);
  if('Notification'in window&&Notification.permission==='granted'&&navigator.serviceWorker)navigator.serviceWorker.getRegistration().then(r=>r&&r.showNotification(t,{body:c,tag:k,icon:'icone-192.png',vibrate:[300,150,300]})).catch(()=>{})}}
function faixa(e,u){if(!e)return;const h=hoje(),l=[0,1].flatMap(i=>{const s=mais(h,i);return em(s).filter(o=>!feito(o,s)).map(o=>({o,s}))});
 e.innerHTML=l.length?'<a class="mm-hoje" href="'+u+'"><b>Na sua agenda</b>'+l.slice(0,5).map(({o,s})=>'<span><i>'+E(quando(o,s))+'</i> '+E(o.t||o.x.slice(0,60))+'</span>').join('')+(l.length>5?'<span>e mais '+(l.length-5)+'</span>':'')+'</a>':''}
if(self===top){const st=document.createElement('style');st.textContent='#mm-lembra{position:fixed;left:12px;right:12px;top:12px;z-index:2147483002;display:grid;gap:10px;max-width:560px;margin:auto}#mm-lembra div{display:grid;grid-template-columns:1fr auto;gap:2px 14px;align-items:center;padding:16px 18px;border-radius:12px;background:#fff3c4;color:#14213d;box-shadow:0 0 0 3px #0a2f7a,0 10px 24px rgba(0,0,0,.45);font:18px/1.35 Figtree,Arial,sans-serif}#mm-lembra b{font-size:21px}#mm-lembra span{grid-row:2}#mm-lembra button{grid-area:1/2/3/3;min-height:50px;padding:8px 18px;border:0;border-radius:10px;background:#0f4fc4;color:#fff;font:700 18px Figtree,Arial,sans-serif;cursor:pointer}@media print{#mm-lembra{display:none}}';document.head.append(st);
 const v=()=>{try{vigia()}catch{}};setTimeout(v,1200);setInterval(v,20000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)v()})}
return{E,iso,data,mais,hoje,hora,ler,gravar,cai,feito,em,devidos,quando,faixa}})();
