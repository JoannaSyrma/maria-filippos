window.WEDDING = {
  date: '2027-05-30T19:00:00+03:00',
  names: { el: 'Μαρία & Φίλιππος', en: 'Maria & Filippos' },
  fullNames: { el: 'Μαρία Κουτούπη & Φίλιππος Σύρμας', en: 'Maria Koutoupi & Filippos Syrmas' },
  venue: { el: 'Ιερός Ναός Προφήτη Ηλία, Πειραιάς', en: 'Church of Prophet Elias, Piraeus' },
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=%CE%99%CE%B5%CF%81%CF%8C%CF%82+%CE%9D%CE%B1%CF%8C%CF%82+%CE%A0%CF%81%CE%BF%CF%86%CE%AE%CF%84%CE%B7+%CE%97%CE%BB%CE%AF%CE%B1+%CE%A0%CE%B5%CE%B9%CF%81%CE%B1%CE%B9%CE%AC%CF%82',
  reception: { el: 'Κτήμα Αμάλθεια, Κορωπί', en: 'Amaltheia The Place, Koropi' },
  receptionMap: 'https://www.google.com/maps/search/?api=1&query=Amaltheia+The+Place+Koropi',
  brideParents: { el: 'Ιωάννα Σπληνάκη & Ανδρέας Κουτούπης', en: 'Ioanna Splinaki & Andreas Koutoupis' },
  groomParents: { el: 'Αντιγόνη Πατίκα & Νικόλαος Σύρμας', en: 'Antigoni Patika & Nikolaos Syrmas' },
  sponsors: { el: 'Ιωάννα Σύρμα & Χρήστος Αλεξίου', en: 'Ioanna Syrma & Christos Alexiou' },
  timeline: [
    { time:'19:00', icon:'church', el:'Το μυστήριο', en:'Wedding ceremony' },
    { time:'20:45', icon:'glass', el:'Υποδοχή στο Κτήμα Αμάλθεια', en:'Reception at Amaltheia' },
    { time:'', icon:'plate', el:'Δείπνο', en:'Dinner' },
    { time:'', icon:'music', el:'Χορός & πάρτι', en:'Dancing & celebration' }
  ],
  // Draft IMG_6916.JPG and IMG_6820.JPG; enable only after couple confirms.
  useDraftTimeline: false,
  draftRsvpDeadline: {el:'30 Απριλίου 2027', en:'30 April 2027'},
  draftTimeline: [
    {time:'19:00',icon:'church',el:'Το μυστήριο',en:'Wedding ceremony'},
    {time:'20:45',icon:'glass',el:'Καλωσόρισμα',en:'Welcome drinks'},
    {time:'20:45 – 21:30',icon:'plate',el:'Προσέλευση στα τραπέζια',en:'Guest seating'},
    {time:'22:00',icon:'glass',el:'Είσοδος του ζευγαριού',en:'Couple’s entrance'},
    {time:'22:20',icon:'plate',el:'Δείπνο',en:'Dinner'},
    {time:'23:00',icon:'music',el:'Πρώτος χορός',en:'First dance'},
    {time:'23:15',icon:'glass',el:'Ποτά',en:'Drinks'},
    {time:'23:30',icon:'gift',el:'Ρίψη ανθοδέσμης',en:'Bouquet toss'},
    {time:'00:00 – 04:00',icon:'music',el:'Πάρτι',en:'Party'}
  ],
  photos: { hero: 'assets/art-3b050d96755e.svg', closing: 'assets/art-3b050d96755e.svg' },
  music: 'assets/paulyudin-romantic-wedding-inspiring-piano.mp3',
  introHoldMs: 0,
  autoOpenMs: 5000,
  musicVolume: 0.65,
  musicFadeMs: 450,
  scrollAnimations: true,
  rsvpDeadline: {el:'30 Απριλίου 2027', en:'30 April 2027'},
  rsvpFields: { guests:true, children:true, allergies:true, wishes:true },
  rsvpEndpoint: '',
  photoShareUrl: '', // public upload link; set QR image below to match
  photoQrImage: '', // generate via included make_qr.py
  registryUrl: '',
  // Replace the placeholder below with your actual IBAN when ready.
  iban: {el:'GR__ ____ ____ ____ ____ ____ ___', en:'GR__ ____ ____ ____ ____ ____ ___'},
  registryMessage: {el:'Εάν επιθυμείτε να μας τιμήσετε και με ένα γαμήλιο δώρο, θα εκτιμούσαμε ιδιαίτερα, αντί ενός παραδοσιακού δώρου, μια προαιρετική συμβολή στην αρχή της κοινής μας ζωής.', en:'If you would also like to honour us with a wedding gift, we would especially appreciate, in place of a traditional gift, an optional contribution to the beginning of our life together.'},
  registryText: { el:'Η παρουσία σας είναι το πιο όμορφο δώρο.', en:'Your presence is the most beautiful gift.' }
};

'use strict';
const C=window.WEDDING, $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
let lang='el';
const date=new Date(C.date), athens=new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Athens',year:'numeric',month:'numeric',day:'numeric'}); const parts=Object.fromEntries(athens.formatToParts(date).map(x=>[x.type,x.value])); const y=+parts.year,m=+parts.month-1,d=+parts.day;
const icons={church:'<path d="M13 76V39L42 19L71 39V76M8 76H76M42 19V5M35 11H49M29 76V58Q42 41 55 58V76M18 45H25V54H18ZM59 45H66V54H59Z"/>',glass:'<path d="M16 8H38L35 35Q27 48 19 35ZM27 43V70M15 70H39M49 8H71L68 35Q60 48 52 35ZM60 43V70M48 70H72M19 24H35M52 24H68"/>',plate:'<circle cx="42" cy="42" r="24"/><circle cx="42" cy="42" r="17"/><path d="M8 12V34Q13 42 18 34V12M13 12V72M76 12Q65 26 70 41H76V72Z"/>',music:'<path d="M28 58V19L65 10V49M28 28L65 19"/><ellipse cx="19" cy="59" rx="9" ry="6"/><ellipse cx="56" cy="50" rx="9" ry="6"/>',gift:'<path d="M12 30H72V42H12ZM17 42V72H67V42M42 30V72M42 30Q8 25 21 12Q34 3 42 30Q50 3 63 12Q76 25 42 30Z"/>'};
const I18N_FORM={el:{name:'Ονοματεπώνυμο *', attendLegend:'Θα παρευρεθείτε; *', yes:'Με χαρά!', no:'Δυστυχώς όχι', guests:'Αριθμός ενηλίκων (μαζί με εσάς)', children:'Αριθμός παιδιών', allergies:'Αλλεργίες / διατροφικές προτιμήσεις', wishes:'Οι ευχές σας', consent:'Συμφωνώ να χρησιμοποιηθούν τα στοιχεία μου αποκλειστικά για την οργάνωση του γάμου.', submit:'Αποστολή απάντησης', test:'Δοκιμαστική έκδοση: η φόρμα δεν είναι ακόμη συνδεδεμένη με Google Sheets. Δεν αποθηκεύτηκαν στοιχεία.', sending:'Αποστολή…', ok:'Ευχαριστούμε! Η απάντησή σας καταχωρίστηκε.', error:'Δεν μπορέσαμε να επιβεβαιώσουμε την καταχώριση. Παρακαλούμε επικοινωνήστε με το ζευγάρι πριν επαναλάβετε την αποστολή.', replyBy:'Παρακαλούμε απαντήστε μας μέχρι ', pending:'Ώρα προς επιβεβαίωση'},en:{name:'Full name *', attendLegend:'Will you attend? *', yes:'With pleasure!', no:'Unfortunately not', guests:'Number of adults (including you)', children:'Number of children', allergies:'Allergies / dietary preferences', wishes:'Your wishes', consent:'I agree that my details will be used only for the organisation of the wedding.', submit:'Send RSVP', test:'Demo version: the form is not connected to Google Sheets yet. No information was saved.', sending:'Sending…', ok:'Thank you! Your RSVP has been recorded.', error:'We could not confirm the submission. Please contact the couple before trying again.', replyBy:'Please reply by ', pending:'Time to be confirmed'}};
function icon(k){return `<svg viewBox="0 0 84 84" aria-hidden="true">${icons[k]||icons.gift}</svg>`}
$$('[data-icon]').forEach(e=>e.innerHTML=icon(e.dataset.icon));
function applyFormI18n(){const t=I18N_FORM[lang];$('#lbl-name span').textContent=t.name;$('#legend-attend').textContent=t.attendLegend;$('#opt-yes span').textContent=t.yes;$('#opt-no span').textContent=t.no;$('#lbl-guests span').textContent=t.guests;$('#lbl-children span').textContent=t.children;$('#lbl-allergies span').textContent=t.allergies;$('#lbl-wishes span').textContent=t.wishes;$('#lbl-consent span').textContent=t.consent;$('#submitRsvp').textContent=t.submit;}
function render(){document.documentElement.lang=lang;$$('[data-el]').forEach(e=>e.textContent=e.dataset[lang]);$$('[data-config]').forEach(e=>{e.textContent=C[e.dataset.config]?.[lang]||'';e.hidden=!e.textContent});$$('[data-short-name]').forEach(e=>e.textContent=(C.names[lang].split(' & ')[Number(e.dataset.shortName)]||''));$$('[data-name-part]').forEach(e=>e.textContent=(C.fullNames[lang].split(' & ')[Number(e.dataset.namePart)]||''));$('#lang').textContent=lang==='el'?'GR | EN':'EN | GR';$('#month').textContent=new Intl.DateTimeFormat(lang,{month:'long',year:'numeric',timeZone:'Europe/Athens'}).format(date);$('#eventDate').textContent=new Intl.DateTimeFormat(lang,{dateStyle:'full',timeStyle:'short',timeZone:'Europe/Athens'}).format(date);const cal=$('#calendar');cal.replaceChildren();let weekdays=lang==='el'?['Δε','Τρ','Τε','Πε','Πα','Σα','Κυ']:['Mo','Tu','We','Th','Fr','Sa','Su'];function cell(t,cls){const s=document.createElement('span');s.textContent=t;if(cls)s.className=cls;cal.append(s)}weekdays.forEach(w=>cell(w,'weekday'));for(let i=0;i<(new Date(y,m,1).getDay()+6)%7;i++)cell('');for(let i=1;i<=new Date(y,m+1,0).getDate();i++)cell(i,i===d?'selected':'');const tl=$('#timeline');tl.replaceChildren();(C.useDraftTimeline?C.draftTimeline:C.timeline).forEach(t=>{const row=document.createElement('div');row.className='timeline-item';const i=document.createElement('div');i.className='line-icon';i.dataset.timelineIcon=t.icon;i.innerHTML=icon(t.icon);const text=document.createElement('div'), label=document.createElement('strong'),time=document.createElement('small');label.textContent=t[lang];time.textContent=t.time||(I18N_FORM[lang].pending);text.append(label,time);row.append(i,text);tl.append(row)});const due=C.rsvpDeadline||(C.useDraftTimeline?C.draftRsvpDeadline:'');$('#deadline').textContent=due?I18N_FORM[lang].replyBy+(typeof due==='object'?due[lang]:due):'';applyFormI18n();count();musicUI()}
function count(){let s=Math.max(0,Math.floor((date-Date.now())/1000));const nums=[Math.floor(s/86400),Math.floor(s/3600)%24,Math.floor(s/60)%60,s%60];const labels=lang==='el'?['ΗΜΕΡΕΣ','ΩΡΕΣ','ΛΕΠΤΑ','ΔΕΥΤ.']:['DAYS','HOURS','MINUTES','SECONDS'];$('#count').innerHTML=nums.map((n,i)=>`<div><strong>${String(n).padStart(2,'0')}</strong><small>${labels[i]}</small></div>`).join('')}
$('#lang').addEventListener('click',()=>{lang=lang==='el'?'en':'el';render();$('#status').textContent='';$('#ibanCopyStatus').textContent='';});
const intro=$('#envelope'), site=$('#site');
let introDone=false,guardUntil=0; const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
if('scrollRestoration' in history) history.scrollRestoration='manual';
function resetTop(){window.scrollTo({top:0,left:0,behavior:'instant'});document.documentElement.scrollTop=0;document.body.scrollTop=0;}
resetTop();
function guardWheel(e){if(performance.now()<guardUntil)e.preventDefault()}
window.addEventListener('wheel',guardWheel,{passive:false});window.addEventListener('touchmove',guardWheel,{passive:false});
let autoOpenTimer;
function openInvitation(){if(introDone)return;introDone=true;clearTimeout(autoOpenTimer);$('#open').disabled=true;resetTop();site.classList.add('arrived');intro.classList.add('opening');startMusic();let finished=false;function finish(){if(finished)return;finished=true;guardUntil=performance.now()+600;intro.hidden=true;site.inert=false;try{prepareInk()}catch(e){document.querySelector('.hero-card')?.classList.add('ink-finished')}document.body.classList.remove('sealed');resetTop();beginScrollReveal();site.focus({preventScroll:true});requestAnimationFrame(resetTop)}if(reduced){finish();return}const bottom=intro.querySelector('.envelope-bottom');bottom.addEventListener('animationend',finish,{once:true});setTimeout(finish,3800)}
$('#open').addEventListener('click',openInvitation);
autoOpenTimer=setTimeout(openInvitation,Math.max(0,C.autoOpenMs-performance.now()));
$('#map').href=C.mapUrl;for(const [id,url] of [['receptionMap',C.receptionMap],['registry',C.registryUrl]]){const el=$('#'+id);if(url){el.href=url;el.hidden=false}else el.hidden=true}
if(C.photoShareUrl){$('#photoLink').href=C.photoShareUrl;$('#photoLink').hidden=false;$('#photoPending').hidden=true;if(C.photoQrImage){$('#photoQR').src=C.photoQrImage;$('#photoQR').hidden=false;$('#qrSymbol').hidden=true;}}
const audio=$('#audio');
audio.src=C.music;
let musicAwaitingGesture=false,musicAttempt=0;
function musicUI(){
  const playing=!audio.paused;
  const button=$('#music');
  button.setAttribute('aria-pressed',String(playing));
  button.classList.toggle('music-awaiting-gesture',musicAwaitingGesture&&!playing);
  const title=lang==='el'?(playing?'Παύση μουσικής':'Ενεργοποίηση μουσικής'):(playing?'Pause music':'Play music');
  button.setAttribute('aria-label',title);
  button.title=title;
  $('#record').classList.toggle('playing',playing);
  button.textContent=playing?'Ⅱ':(musicAwaitingGesture?(lang==='el'?'♫  Ενεργοποίηση μουσικής':'♫  Play music'):'♫');
  $('#musicLabel').textContent=lang==='el'?(playing?'ΡΟΜΑΝΤΙΚΟ ΠΙΑΝΟ • PAUSE':'ΡΟΜΑΝΤΙΚΟ ΠΙΑΝΟ • PLAY'):(playing?'ROMANTIC PIANO • PAUSE':'ROMANTIC PIANO • PLAY');
}
function setMusicAwaiting(value){musicAwaitingGesture=value;musicUI()}
async function startMusic(){
  const attempt=++musicAttempt;
  setMusicAwaiting(false);
  audio.volume=Math.max(0,Math.min(1,C.musicVolume??.65));
  // Try audible playback synchronously with a real user gesture, or at the exact
  // start of the automatic opening. A browser may reject the latter.
  try{
    await audio.play();
    if(attempt!==musicAttempt)return false;
    setMusicAwaiting(false);
    return true;
  }catch(e){
    if(attempt!==musicAttempt)return false;
    setMusicAwaiting(e?.name==='NotAllowedError');
    return false;
  }
}
function retryMusicOnGesture(event){
  if(!introDone || !musicAwaitingGesture || !audio.paused || !event.isTrusted)return;
  // Let the actual music controls handle their own click or keyboard activation.
  if(event.target?.closest?.('#music,#record'))return;
  if(event.type==='keydown' && (event.repeat || event.ctrlKey || event.metaKey || event.altKey || ['Escape','Shift','Control','Alt','Meta','Tab'].includes(event.key)))return;
  if(event.type==='pointerup' && event.pointerType==='mouse')return;
  if(event.type==='pointerdown' && event.pointerType!=='mouse')return;
  if((event.type==='pointerdown'||event.type==='mousedown') && event.button!==0)return;
  // Call play() in the same genuine activation event, not from a timer.
  startMusic();
}
document.addEventListener('click',retryMusicOnGesture,true);
if('PointerEvent' in window){
  document.addEventListener('pointerdown',retryMusicOnGesture,true);
  document.addEventListener('pointerup',retryMusicOnGesture,true);
}else{
  document.addEventListener('mousedown',retryMusicOnGesture,true);
  document.addEventListener('touchend',retryMusicOnGesture,true);
}
document.addEventListener('keydown',retryMusicOnGesture,true);
async function toggleMusic(){
  if(audio.paused)await startMusic();
  else{
    musicAttempt++;
    setMusicAwaiting(false);
    audio.pause();
  }
}
$('#music').onclick=toggleMusic;
$('#record').onclick=toggleMusic;
audio.onplay=()=>{setMusicAwaiting(false)};
audio.onpause=musicUI;
$('#addCalendar').onclick=()=>{const fmt=x=>x.toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'');const escapeICS=x=>x.replace(/\\/g,'\\\\').replace(/,/g,'\\,').replace(/;/g,'\\;').replace(/\n/g,'\\n');const ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//MF//Wedding//EL','BEGIN:VEVENT','UID:mf-wedding-20270530@invitation','DTSTAMP:'+fmt(new Date()),'DTSTART:'+fmt(date),'SUMMARY:'+escapeICS(C.fullNames[lang]),'LOCATION:'+escapeICS(`${C.venue[lang]} — ${C.reception[lang]}`),'END:VEVENT','END:VCALENDAR',''].join('\r\n');const url=URL.createObjectURL(new Blob([ics],{type:'text/calendar;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='wedding.ics';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000)};
function fields(){const no=$('input[name=attendance]:checked')?.value==='no';$$('[data-field]').forEach(e=>{const active=C.rsvpFields[e.dataset.field]&&(!no||e.dataset.field==='wishes');e.hidden=!active;const ctl=e.querySelector('input,textarea');if(ctl)ctl.disabled=!active});$('#attendingFields').hidden=no}$$('input[name=attendance]').forEach(e=>e.onchange=fields);fields();
$('#rsvpForm').addEventListener('submit',async e=>{e.preventDefault();const status=$('#status'),button=e.target.querySelector('button[type=submit]');if(!C.rsvpEndpoint){status.textContent=I18N_FORM[lang].test;return}button.disabled=true;status.textContent=I18N_FORM[lang].sending;const payload=Object.fromEntries(new FormData(e.target));payload.language=lang;try{const res=await fetch(C.rsvpEndpoint,{method:'POST',body:new URLSearchParams(payload),redirect:'follow'});const json=await res.json();if(!res.ok||!json.ok)throw Error('Submission failed');status.textContent=I18N_FORM[lang].ok;e.target.reset();fields()}catch(err){status.textContent=I18N_FORM[lang].error}finally{button.disabled=false}});
// Copy the actual configured account number, without spaces.
function getCopyableIban(value){
 const normalized=String(value||'').replace(/\s/g,'').toUpperCase();
 return /^[A-Z]{2}[0-9]{2}[A-Z0-9]{11,30}$/.test(normalized)?normalized:'';
}
async function writeIbanToClipboard(value){
 try{
   if(navigator.clipboard && typeof navigator.clipboard.writeText==='function'){
     await navigator.clipboard.writeText(value);
     return true;
   }
 }catch(e){ /* Some local files or older browsers require the fallback. */ }
 const previous=document.activeElement;
 const field=document.createElement('textarea');
 field.value=value;field.readOnly=true;
 field.style.cssText='position:fixed;left:0;top:0;opacity:0;pointer-events:none;';
 document.body.appendChild(field);
 try{
   field.focus({preventScroll:true});field.select();field.setSelectionRange(0,field.value.length);
   return typeof document.execCommand==='function' && document.execCommand('copy');
 }catch(e){return false}
 finally{field.remove();previous?.focus({preventScroll:true})}
}
$('#copyIban').addEventListener('click',async ()=>{
 const status=$('#ibanCopyStatus'), value=getCopyableIban(C.iban?.[lang]||C.iban?.el);
 if(!value){status.textContent=lang==='el'?'Το IBAN θα προστεθεί σύντομα.':'The IBAN will be added soon.';return}
 const copied=await writeIbanToClipboard(value);
 status.textContent=copied?(lang==='el'?'Το IBAN αντιγράφηκε!':'IBAN copied!'):(lang==='el'?'Δεν έγινε αντιγραφή. Παρακαλούμε επιλέξτε το IBAN και αντιγράψτε το.':'Unable to copy. Please select and copy the IBAN manually.');
});
render();setInterval(count,1000);
// Scroll effects fail open: all content is visible by default. Animations
// are short, one-shot effects created only when the element enters the viewport.
let beginScrollReveal=()=>{};
function initScrollReveal(){
 if(C.scrollAnimations===false || reduced)return;
 const selector=[
  '.invitation-card > .floral-crest','.invitation-card > h2',
  '.invitation-card > p','.invitation-card > #musicLabel',
  '.invitation-card .family > *',
  '.e2-content > :not(.venue-grid,.timeline,form)',
  '.timeline-item','.venue-card',
  '#rsvpForm > label','#rsvpForm > fieldset','#rsvpForm > button',
  '#attendingFields > label'
 ].join(',');
 const done=new WeakSet(), running=new WeakMap();
 let active=false, frame=0;
 function check(){
    frame=0;
    if(!active)return;
    const viewport=window.innerHeight||document.documentElement.clientHeight;
    let stagger=0;
    for(const el of $$(selector)){
       if(done.has(el) || el.hidden)continue;
       const box=el.getBoundingClientRect();
       if(!box.width || !box.height || box.top>=viewport || box.bottom<=0)continue;
       done.add(el);
       // Never hide any text when animation support is absent, restricted, or fails.
       if(typeof el.animate!=='function' || el.matches(':focus-within'))continue;
       const direction=el.matches('.timeline-item')?([...(el.parentElement.children)].indexOf(el)%2?18:-18):0;
       try{
         const animation=el.animate([
           {opacity:0,transform:direction?'translateX('+direction+'px)':'translateY(17px)'},
           {opacity:1,transform:'none'}
         ],{duration:850,delay:Math.min(stagger*85,170),easing:'cubic-bezier(.2,.7,.25,1)',fill:'backwards'});
         running.set(el,animation);
         animation.onfinish=()=>{running.delete(el);animation.cancel()};
         stagger++;
       }catch(e){ /* the original, visible styles remain in force */ }
    }
 }
 function schedule(){
    if(active && !frame)frame=requestAnimationFrame(check);
 }
 beginScrollReveal=()=>{
    if(active)return;
    active=true;
    window.addEventListener('scroll',schedule,{passive:true,capture:true});
    window.addEventListener('resize',schedule,{passive:true});
    window.addEventListener('pageshow',schedule);
    document.addEventListener('change',schedule);
    document.addEventListener('click',schedule);
    document.addEventListener('focusin',event=>{
      for(let el=event.target;el && el!==document.body;el=el.parentElement){
         const effect=running.get(el);
         if(effect){effect.cancel();running.delete(el)}
      }
      schedule();
    });
    if('ResizeObserver' in window){
      const sizeObserver=new ResizeObserver(schedule);
      sizeObserver.observe(site);
    }
    document.fonts?.ready.then(schedule);
    schedule();
 };
 if(!document.body.classList.contains('sealed'))beginScrollReveal();
}
initScrollReveal();

function prepareInk(){const hero=document.querySelector('.hero-card');if(!hero)return;if(reduced){hero.classList.add('ink-finished');return}hero.classList.add('inking');hero.classList.remove('ink-finished');let elapsed=0;for(const el of hero.querySelectorAll('.cover-names>span,.date,.hero-venue')){const text=el.textContent;const isName=!!el.closest('.cover-names');const step=isName?.54:.26;const duration=isName?1.12:.64;el.replaceChildren();for(const part of text.split(/(\s+)/)){if(!part.trim()){el.append(document.createTextNode(part));continue}const word=document.createElement('span');word.className='ink-word';word.style.setProperty('--ink-delay',elapsed.toFixed(2)+'s');word.style.setProperty('--ink-duration',duration+'s');word.textContent=part;el.append(word);elapsed+=step}if(isName)elapsed+=.10}setTimeout(()=>hero.classList.add('ink-finished'),Math.round((elapsed+.55)*1000))}
function placePearls(){for(const track of document.querySelectorAll('.v99-pearl-track')){const owner=track.parentElement;const w=track.clientWidth,h=track.clientHeight;if(!w||!h)continue;track.replaceChildren();const e3=owner.classList.contains('e3-card');const corner=owner.querySelector('.corner-top');const c=corner?corner.getBoundingClientRect():null;const gap=14;const step=84;const top=owner.querySelector('.e3-top');const bot=owner.querySelector('.e3-bottom');const t=track.getBoundingClientRect();const start=e3?Math.max(28,(top?.getBoundingClientRect().bottom||t.top)-t.top+gap):Math.min(h, (c?.bottom||t.top)-t.top+gap);const end=e3?Math.min(h,(bot?.getBoundingClientRect().top||t.bottom)-t.top-gap):h-Math.min(h,(c?.height||0)+gap);function dot(x,y){const i=document.createElement('i');i.style.left=x+'px';i.style.top=y+'px';track.append(i)}function run(a,b,fn){if(b<a)return;const count=Math.max(1,Math.floor((b-a)/step)+1);for(let i=0;i<count;i++)fn(count===1?(a+b)/2:a+(b-a)*i/(count-1))}if(e3){run(start,end,y=>{dot(0,y);dot(w,y)})}else{const cw=(c?.width||0)+gap;run(cw,w-12,x=>dot(x,0));run(12,w-cw,x=>dot(x,h));run(start,h-12,y=>dot(0,y));run(12,end,y=>dot(w,y))}}}
requestAnimationFrame(placePearls);window.addEventListener('resize',placePearls);if('ResizeObserver'in window){const obs=new ResizeObserver(()=>requestAnimationFrame(placePearls));document.querySelectorAll('.e3-card,.e2-frame').forEach(x=>obs.observe(x))}document.fonts?.ready.then(placePearls);
