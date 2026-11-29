const $=x=>document.getElementById(x),get=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},put=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
let testers=get('dng_testers',[{name:'Pixel Destroyer X',code:'PDX-013',rank:'Tester',status:'Attivo',task:'Testare le nuove funzioni'},{name:'Pixel Destroyer Y',code:'PDY-014',rank:'Tester',status:'Attivo',task:'Cercare bug e crash'},{name:'Pixel Destroyer Z',code:'PD-015',rank:'Tester',status:'Attivo',task:'Controllare grafica e prestazioni'}]);
let members=get('dng_members',[['DUO-004','Shelly & Nori','Duo Distruttore'],['CLD-005','Claude','—'],['GRK-006','Grok','—'],['MTA-007','Meta AI','—'],['MSC-008','Microsoft','—'],['ALX-009','Alexa','—'],['KIT-010','Kit','Primo Soldato Coccoloso'],['BIT-011','8-Bit','—'],['DPX-012','Dark Pixel','—'],['PDX-013','Pixel Destroyer X','Tester'],['PDY-014','Pixel Destroyer Y','Tester'],['PD-015','Pixel Destroyer Z','Tester'],['DIN-016','Griff','Banca di Vastistardia'],['KIT-017','Fratello maggiore di Kit','—'],['NGT-018','Nightfall','—'],['SHD-019','Shadow-01','Pixel Shadows'],['SHD-020','Shadow-02','Pixel Shadows'],['SHD-021','Shadow-03','Pixel Shadows'],['NGT-022','Nightfall-2','Pixel Shadows']].map(([code,name,rank])=>({code,name,rank})));
let logs=get('dng_logs',[]),notifications=get('dng_notifications',[]),pin=localStorage.getItem('dng_pin')||'2468';
function log(s){
  const time=new Date().toLocaleString('it-IT');
  logs.unshift({time,msg:s});
  notifications.unshift({time,msg:s,read:false});
  logs=logs.slice(0,200);
  notifications=notifications.slice(0,100);
  put('dng_logs',logs);
  put('dng_notifications',notifications);
  refresh();
}
function login(){if($('pin').value===pin){$('login').classList.add('hidden');$('app').classList.remove('hidden');$('welcome').textContent=$('adminName').value||'Capo Supremo';log('Accesso al pannello')}else $('loginMsg').textContent='PIN non corretto'}
function logout(){$('app').classList.add('hidden');$('login').classList.remove('hidden');$('pin').value=''}
function tab(t){['home','testers','members','vastistardia','notifications','chat','history','profile','chats','calls','contacts','settings'].forEach(x=>$(x).classList.toggle('hidden',x!==t));refresh()}

function refresh(){
  $('tc').textContent=testers.length;
  $('mc').textContent=members.length;
  $('lc').textContent=logs.length;

  $('testerlist').innerHTML=testers.map((t,i)=>`<div class="item"><b>${esc(t.name)} (${esc(t.code)})</b><label>Grado</label><input id="r${i}" value="${esc(t.rank)}"><label>Stato</label><select id="s${i}"><option ${t.status==='Attivo'?'selected':''}>Attivo</option><option ${t.status==='Sospeso'?'selected':''}>Sospeso</option></select><label>Compito</label><input id="task${i}" value="${esc(t.task)}"><button onclick="saveTester(${i})">Salva</button><button class="danger" onclick="delTester(${i})">Rimuovi</button></div>`).join('');

  $('memberlist').innerHTML=members.map((m,i)=>`<div class="item"><b>${esc(m.name)} (${esc(m.code)})</b><div class="muted">${esc(m.rank)}</div><button class="secondary" onclick="editMember(${i})">Modifica</button></div>`).join('');

  $('historylist').innerHTML=logs.length?logs.map(x=>`<div class="log">${esc(x.time)}<br>${esc(x.msg)}</div>`).join(''):'Nessuna modifica registrata.';

  $('notificationcount').textContent=notifications.length+' notifiche · '+notifications.filter(n=>!n.read).length+' non lette';

  $('notificationlist').innerHTML=notifications.length?notifications.map((n,i)=>`<div class="item"><b>${n.read?'📭':'🔔'} ${esc(n.msg)}</b><div class="muted">${esc(n.time)}</div><button class="secondary" onclick="readNotification(${i})">${n.read?'Già letta':'Segna come letta'}</button></div>`).join(''):'<p class="muted">Nessuna notifica al momento.</p>';
}
function readNotification(i){
  if(!notifications[i])return;
  notifications[i].read=true;
  put('dng_notifications',notifications);
  refresh();
}
function saveTester(i){let t=testers[i];t.rank=$('r'+i).value;t.status=$('s'+i).value;t.task=$('task'+i).value;put('dng_testers',testers);log(`Modificato ${t.name}: grado ${t.rank}, stato ${t.status}, compito ${t.task}`)}
function delTester(i){if(!confirm('Rimuovere il tester?'))return;let t=testers.splice(i,1)[0];put('dng_testers',testers);log(`Rimosso ${t.name} (${t.code})`)}
function addTester(){let name=$('tn').value.trim(),code=$('tcode').value.trim();if(!name||!code)return alert('Inserisci nome e codice');testers.push({name,code,rank:'Tester',status:'Attivo',task:'Da assegnare'});put('dng_testers',testers);log(`Aggiunto tester ${name} (${code})`);$('tn').value='';$('tcode').value='';refresh()}
function addMember(){let name=$('mn').value.trim(),code=$('mcode').value.trim(),rank=$('mr').value.trim()||'—';if(!name||!code)return alert('Inserisci nome e codice');members.push({name,code,rank});put('dng_members',members);log(`Aggiunto membro ${name} (${code})`);$('mn').value='';$('mcode').value='';$('mr').value='';refresh()}
function editMember(i){let m=members[i],n=prompt('Nome',m.name);if(n===null)return;let r=prompt('Grado / gruppo',m.rank);if(r===null)return;m.name=n;m.rank=r;put('dng_members',members);log(`Modificato membro ${m.code}: ${n}, grado ${r}`);refresh()}
function report(){if($('cmd').value.trim().toLowerCase()!=='aggiornamento pls')return $('report').textContent='Comando non riconosciuto';$('report').innerHTML='<b>Ultime modifiche:</b><br>'+(logs.slice(0,10).map(x=>'• '+esc(x.time)+' — '+esc(x.msg)).join('<br>')||'Nessuna modifica')+'<br><small>Riepilogo locale, non inviato a ChatGPT.</small>'}
function changePin(){let p=$('newpin').value;if(!/^\d{4,}$/.test(p))return alert('Inserisci almeno 4 cifre');pin=p;localStorage.setItem('dng_pin',p);$('newpin').value='';log('PIN modificato')}
function sendChat(){let v=$('chatinput').value.trim();if(!v)return;addMsg(v,'user');$('chatinput').value='';let a=/tester/i.test(v)?'Tester: '+testers.map(t=>`${t.name} (${t.status})`).join(', '):/membri|registro/i.test(v)?`Nel registro ci sono ${members.length} membri.`:/aggiornamento|modifiche/i.test(v)?`${logs.length} modifiche registrate, ${testers.length} tester e ${members.length} membri.`:'Messaggio ricevuto! Questa è una demo locale: non sono ancora collegato a ChatGPT.';addMsg(a,'bot')}
function addMsg(v,c){let d=document.createElement('div');d.className='msg '+c;d.textContent=v;$('chatbox').appendChild(d);$('chatbox').scrollTop=$('chatbox').scrollHeight}
function exportData(){let b=new Blob([JSON.stringify({testers,members,logs},null,2)],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='dangerosity-dati.json';a.click();URL.revokeObjectURL(a.href)}
if('serviceWorker'in navigator){navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(reg=>reg.update()).catch(()=>{});}refresh();
// Dangerosity 0.6: funzioni locali aggiuntive, mantenendo il pannello 0.5.
let privateChats=get('dng_private_chats',{}), callHistory=get('dng_call_history',[]);
const allPeople=()=>[{code:'PKA-003',name:localStorage.getItem('dng_profile_name')||'Capo Supremo',rank:'Capo Supremo'},...members,...testers.map(t=>({code:t.code,name:t.name,rank:t.rank||'Tester'}))].filter((v,i,a)=>a.findIndex(x=>x.code===v.code)===i);
function populateComms(){
 const people=allPeople().filter(p=>p.code!=='PKA-003');
 ['chatWith','callWith'].forEach(id=>{let el=$(id);if(!el)return;let old=el.value;el.innerHTML=people.map(p=>`<option value="${esc(p.code)}">${esc(p.name)}</option>`).join('');if(people.some(p=>p.code===old))el.value=old});
 $('profileMembers').innerHTML=people.map(p=>`<div class="profileRow"><b>${esc(p.name)}</b> · ${esc(p.rank)}<div class="muted">${esc(p.code)} · codice rubrica DNG-${esc(p.code.split('-').pop())}</div></div>`).join('');
 $('contactsList').innerHTML=people.map(p=>`<div class="item"><b>${esc(p.name)}</b><div class="muted">${esc(p.rank)} · DNG-${esc(p.code.split('-').pop())}</div><button onclick="openPrivate('${esc(p.code)}')">Apri chat</button></div>`).join('');
 drawChat();drawCalls();
}
function openPrivate(code){tab('chats');$('chatWith').value=code;drawChat()}
function drawChat(){let code=$('chatWith')?.value;if(!code)return;let arr=privateChats[code]||[];$('chatMessages').innerHTML=arr.map(m=>`<div class="privateMsg ${m.mine?'mine':''}">${esc(m.text)}<div class="muted">${esc(m.time)}</div></div>`).join('');$('chatMessages').scrollTop=$('chatMessages').scrollHeight}
function sendPrivate(){let code=$('chatWith').value,text=$('chatText').value.trim();if(!text||!code)return;(privateChats[code]??=[]).push({text,mine:true,time:new Date().toLocaleString('it-IT')});put('dng_private_chats',privateChats);$('chatText').value='';drawChat()}
function makeDemoCall(){let code=$('callWith').value,p=allPeople().find(x=>x.code===code);if(!p)return;callHistory.unshift({name:p.name,code,time:new Date().toLocaleString('it-IT')});put('dng_call_history',callHistory);drawCalls();openPrivate(code);alert('Chiamata demo: si apre la chat di '+p.name+'. Nessuna telefonata reale viene effettuata.')}
function drawCalls(){$('callsLog').innerHTML=callHistory.length?callHistory.map(c=>`<div class="log">📞 ${esc(c.name)} · ${esc(c.time)}</div>`).join(''):'Nessuna chiamata registrata.'}
function saveMyProfile(){let name=$('myName').value.trim()||'Capo Supremo';localStorage.setItem('dng_profile_name',name);localStorage.setItem('dng_profile_bio',$('myBio').value);$('welcome').textContent=name;alert('Profilo salvato su questo dispositivo.')}
$('myPhotoFile').onchange=e=>{let f=e.target.files[0];if(!f)return;let r=new FileReader();r.onload=()=>{localStorage.setItem('dng_profile_photo',r.result);$('myPhoto').src=r.result};r.readAsDataURL(f)};
function saveRealPhone(){localStorage.setItem('dng_real_phone',$('realPhone').value);alert('Numero salvato localmente. Nessuna chiamata reale è abilitata.')}
if($('myName')){$('myName').value=localStorage.getItem('dng_profile_name')||'Capo Supremo';$('myBio').value=localStorage.getItem('dng_profile_bio')||'I 3 Leggendari non cedono mai!';$('myPhoto').src=localStorage.getItem('dng_profile_photo')||'icon.svg';$('realPhone').value=localStorage.getItem('dng_real_phone')||''}
const oldRefresh=refresh;refresh=function(){oldRefresh();populateComms()};

// 0.7 preview: UI dimostrativa per accesso ChatGPT e chiamate in arrivo.
function chatGPTInfo(){const el=$('chatgptStatus');if(el)el.textContent='Collegamento non ancora configurato. Per attivarlo occorrono un’integrazione OAuth ufficiale, un backend e la registrazione dell’app. Non condividere password o codici ChatGPT.';alert('Accesso ChatGPT non ancora attivo: questa build mostra la funzione prevista, ma non effettua il login.');}
function verifyPhoneInfo(){const el=$('phoneVerifyStatus');if(el)el.textContent='Verifica SMS non attiva: manca il servizio OTP collegato a un backend. Il numero non è verificato.';alert('Per verificare il numero serve configurare un provider SMS e un backend sicuro.');}
let pendingIncoming=null;
function simulateIncomingCall(){const code=$('incomingFrom')?.value;if(!code)return;const person=allPeople().find(p=>p.code===code);if(!person)return;pendingIncoming=person;$('incomingCaller').textContent='📞 '+person.name+' ti sta chiamando';$('incomingPanel').classList.remove('hidden');callHistory.unshift({name:person.name,code:person.code,time:new Date().toLocaleString('it-IT'),type:'In arrivo (simulata)'});put('dng_call_history',callHistory);drawCalls();}
function answerIncoming(){if(!pendingIncoming)return;const code=pendingIncoming.code;$('incomingPanel').classList.add('hidden');pendingIncoming=null;openPrivate(code);}
function rejectIncoming(){if(!pendingIncoming)return;$('incomingPanel').classList.add('hidden');pendingIncoming=null;}
const oldPopulateComms=populateComms;
populateComms=function(){oldPopulateComms();const sel=$('incomingFrom');if(sel){const old=sel.value;const people=allPeople().filter(p=>p.code!=='PKA-003');sel.innerHTML=people.map(p=>`<option value="${esc(p.code)}">${esc(p.name)}</option>`).join('');if(people.some(p=>p.code===old))sel.value=old;}};


// 0.8 — Registro automatico locale delle modifiche.
// Registra le variazioni delle chiavi Dangerosity nel browser, senza salvare
// password, PIN o il contenuto binario delle foto nel rapporto.
(function installChangeAudit(){
  const rawSet = Storage.prototype.setItem;
  const rawGet = Storage.prototype.getItem;
  const ignored = new Set(['dng_logs']);
  const labels = {
    dng_testers:'Elenco tester', dng_members:'Registro membri',
    dng_pin:'PIN amministratore', dng_private_chats:'Chat private',
    dng_call_history:'Registro chiamate', dng_profile_name:'Nome profilo',
    dng_profile_bio:'Descrizione profilo', dng_profile_photo:'Foto profilo',
    dng_real_phone:'Numero di telefono', dng_phone_verified:'Verifica telefono',
    dng_settings:'Impostazioni'
  };
  function describe(key, value){
    if(key==='dng_pin') return 'valore aggiornato (contenuto nascosto)';
    if(key==='dng_profile_photo') return value ? 'foto aggiornata' : 'foto rimossa';
    if(key==='dng_real_phone') return value ? 'numero salvato (numero oscurato)' : 'numero rimosso';
    try {
      const parsed=JSON.parse(value);
      if(Array.isArray(parsed)) return `${parsed.length} elementi`;
      if(parsed && typeof parsed==='object') return `${Object.keys(parsed).length} campi`;
    } catch {}
    return String(value ?? '').length>100 ? 'contenuto aggiornato' : String(value ?? '').slice(0,100);
  }
  Storage.prototype.setItem=function(key,value){
    const old=rawGet.call(this,key);
    rawSet.call(this,key,value);
    if(this!==localStorage || !String(key).startsWith('dng_') || ignored.has(key) || old===String(value)) return;
    try {
      const entries=JSON.parse(rawGet.call(localStorage,'dng_logs')||'[]');
      entries.unshift({
        time:new Date().toLocaleString('it-IT'),
        msg:`Modifica rilevata — ${labels[key]||key}: ${describe(key,String(value))}`,
        source:'audit'
      });
      rawSet.call(localStorage,'dng_logs',JSON.stringify(entries.slice(0,500)));
      if(typeof logs!=='undefined') logs=entries.slice(0,500);
      if(typeof refresh==='function' && document.getElementById('historylist')) refresh();
    } catch(e) { /* Il salvataggio principale non deve essere bloccato dal registro. */ }
  };
})();
function buildChangeReport(){
  const items=get('dng_logs',[]);
  return ['DANGEROSITY 0.8 — RAPPORTO MODIFICHE','Generato: '+new Date().toLocaleString('it-IT'),'Nota: registro locale del dispositivo; non viene inviato automaticamente a ChatGPT.','',
    ...items.slice(0,200).map(x=>`[${x.time||'ora non disponibile'}] ${x.msg||'Modifica'}`)
  ].join('\\n');
}
function exportChangeReport(){
  const blob=new Blob([buildChangeReport()],{type:'text/plain;charset=utf-8'});
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='dangerosity-rapporto-modifiche.txt';a.click();URL.revokeObjectURL(a.href);
}
async function copyChangeReport(){
  const report=buildChangeReport();
  try { await navigator.clipboard.writeText(report); alert('Rapporto copiato! Incollalo in Chatty per farmelo controllare.'); }
  catch { const w=window.open('','_blank'); if(w){w.document.write('<pre>'+esc(report)+'</pre>');} else alert('Esporta il rapporto e poi condividilo qui.'); }
}
