// ===== نجوم الضرب — js/core.js: الأساس: الحالة والحفظ، الصوت، الذهب وسجلّه، الجلسات، الصفحة الرئيسية وجداول الضرب =====
const VER='2.45.0';
const $=s=>document.querySelector(s),app=$('#app');
let S={f:{},stars:{},sound:true};
try{Object.assign(S,JSON.parse(localStorage.getItem('mt')||'{}'))}catch(e){}
const localSave=()=>{try{localStorage.setItem('mt',JSON.stringify(S))}catch(e){}};
const save=()=>{S.ts=Date.now();localSave();push()};
const R=n=>Math.floor(Math.random()*n),sh=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);
let T=[],cur=S.cur==null?0:S.cur,AC,Q,B,M,U='';
const later=(f,ms)=>{T.push(setTimeout(f,ms))};
const clr=()=>{T.forEach(clearTimeout);T=[];stopA();try{speechSynthesis.cancel()}catch(e){}};
function tone(f,d,t,v,at){if(!S.sound)return;try{AC=AC||new(window.AudioContext||webkitAudioContext)();const o=AC.createOscillator(),g=AC.createGain();o.type=t||'sine';o.frequency.value=f;g.gain.value=v||.15;o.connect(g);g.connect(AC.destination);const s=AC.currentTime+(at||0);o.start(s);g.gain.exponentialRampToValueAtTime(.001,s+d);o.stop(s+d)}catch(e){}}
const good=()=>{tone(523,.15,'triangle',.2);tone(659,.15,'triangle',.2,.1);tone(784,.3,'triangle',.2,.2)};
const oops=()=>tone(180,.3,'sawtooth',.1);
function clap(n){if(!S.sound)return;try{AC=AC||new(window.AudioContext||webkitAudioContext)();for(let i=0;i<n;i++){const len=AC.sampleRate*.05,buf=AC.createBuffer(1,len,AC.sampleRate),d=buf.getChannelData(0);for(let j=0;j<len;j++)d[j]=(Math.random()*2-1)*(1-j/len);const s=AC.createBufferSource(),g=AC.createGain(),f=AC.createBiquadFilter();f.type='bandpass';f.frequency.value=1800;s.buffer=buf;g.gain.value=.5;s.connect(f);f.connect(g);g.connect(AC.destination);s.start(AC.currentTime+i*.09+Math.random()*.05)}}catch(e){}}
// ===== الصوت المسجّل (ملفات audio/NN.mp3 بترتيب القائمة PH) =====
const NW={1:'واحد',2:'اثنان',3:'ثلاثة',4:'أربعة',5:'خمسة',6:'ستة',7:'سبعة',8:'ثمانية',9:'تسعة',10:'عشرة',11:'أحد عشر',12:'اثنا عشر',13:'ثلاثة عشر',14:'أربعة عشر',15:'خمسة عشر',16:'ستة عشر',17:'سبعة عشر',18:'ثمانية عشر',19:'تسعة عشر',20:'عشرون',30:'ثلاثون',40:'أربعون',50:'خمسون',60:'ستون',70:'سبعون',80:'ثمانون',90:'تسعون',100:'مئة'};
const PH=[...Object.keys(NW).map(k=>[k,NW[k]]),...[20,30,40,50,60,70,80,90].map(k=>['w'+k,'و'+NW[k]]),['ضرب','ضرب'],['يساوي','يساوي'],
...['أحسنت يا بطل','أحسنت يا بطل، فزت بالسباق','المركز الثاني، كنت قريبًا جدًا','انطلق','حاول مرة أخرى','ربحت قفزة',
'الببغاء جاء بخشبة الجسر','السلحفاة صارت جسرًا','الفيل وضع جذع الشجرة','القندس بنى الجسر','السنجاب جاء بالألواح',
'الفيل فتح ممرًا','القندس حفر نفقًا','النمل حفر طريقًا','الدب أزاح الصخرة',
'صخرة كبيرة في الطريق','الفيل دفع الصخرة','شجرة سقطت على الطريق','القندس قطع الشجرة','الطريق مغلق بحاجز','العامل فتح الحاجز','بقرة تقف في الطريق','المزارع أبعد البقرة','صناديق وقعت على الطريق','الشاحنة حملت الصناديق','جذع ثقيل في الطريق','الغوريلا رفع الجذع','رجل ثلج في الطريق','الشمس أذابت الثلج','قطيع خراف يعبر','الكلب جمع الخراف'].map(t=>[t,t])];
const PI={};PH.forEach((p,i)=>PI[p[0]]=i);
let HAS_A=false,ACX=null,AQT=0,ASRC=[];const BUF={};
const afile=i=>'audio/'+String(i+1).padStart(2,'0')+'.mp3';
try{if(location.protocol.startsWith('http')){fetch(afile(0),{method:'HEAD'}).then(r=>{HAS_A=r.ok}).catch(()=>{})}}catch(e){}
const numK=n=>n<=19||n%10==0?[String(n)]:[String(n%10),'w'+(n-n%10)];
function actx(){if(!ACX)ACX=new(window.AudioContext||webkitAudioContext)();if(ACX.state=='suspended')ACX.resume();return ACX}
// تحميل المقطع وقصّ الصمت من طرفيه حتى تتصل الكلمات بسلاسة
function loadB(i){if(!BUF[i])BUF[i]=fetch(afile(i)).then(r=>r.arrayBuffer()).then(b=>new Promise((ok,no)=>actx().decodeAudioData(b,ok,no))).then(bf=>{const d=bf.getChannelData(0),th=.02;let a=0,z=d.length-1;while(a<z&&Math.abs(d[a])<th)a++;while(z>a&&Math.abs(d[z])<th)z--;const sr=bf.sampleRate,o=Math.max(0,a/sr-.015);return{bf,o,d:Math.min(bf.duration-o,(z-a)/sr+.04)}}).catch(e=>{delete BUF[i];throw e});return BUF[i]}
let PRE=0;addEventListener('pointerdown',()=>{if(PRE||!HAS_A||S.vm=='tts')return;PRE=1;actx();PH.forEach((_,i)=>loadB(i).catch(()=>{}))},{passive:true});
const SLOW=()=>S.sp!='n';
// يشغّل الجملة من المقاطع المسجّلة مع وقفات: قصيرة بين الكلمات، وأطول قبل «يساوي» وبعدها ليستوعب الطفل
function sayA(t,cb){if(!HAS_A)return false;const m=String(t).match(/^(\d+) (?:ضرب|في) (\d+)(?: يساوي (\d+))?$/);let q;
if(m)q=[...numK(+m[1]),'ضرب',...numK(+m[2]),...(m[3]?['يساوي',...numK(+m[3])]:[])];else if(PI[t]!=null)q=[t];else return false;
stopA();const tok=++AQT,sl=SLOW();Promise.all(q.map(k=>loadB(PI[k]))).then(L=>{if(tok!==AQT)return;const c=actx();let at=c.currentTime+.05;
L.forEach((x,j)=>{if(j){const k=q[j],pk=q[j-1];at+=k=='يساوي'?(sl?.5:.22):pk=='يساوي'?(sl?.38:.16):k[0]=='w'?.03:(sl?.2:.08)}
const s=c.createBufferSource();s.buffer=x.bf;s.connect(c.destination);s.start(at,x.o,x.d);ASRC.push(s);at+=x.d});
SAYD={dur:at-c.currentTime};if(cb)setTimeout(()=>{if(tok===AQT)cb()},(at-c.currentTime)*1000+60)}).catch(()=>{if(cb)cb()});return true}
let SAYD=null;
function stopA(){AQT++;ASRC.forEach(s=>{try{s.stop()}catch(e){}});ASRC=[]}
let VO=null,VW=0;
function pickV(){try{const v=speechSynthesis.getVoices();VO=v.find(x=>S.vn&&x.name==S.vn)||v.find(x=>/^ar[-_]SA/i.test(x.lang))||v.find(x=>/^ar/i.test(x.lang))||null}catch(e){}}
try{pickV();speechSynthesis.addEventListener('voiceschanged',pickV)}catch(e){}
function say(t,cb){let c=cb;const fin=()=>{const f=c;c=null;f&&f()};if(c)later(fin,9000);
if(!S.sound){if(c)later(fin,1400);return}if(S.vm!='tts'&&sayA(t,fin))return;
try{if(!window.speechSynthesis){if(c)later(fin,1400);return}
if(!VO)pickV();if(!VO&&speechSynthesis.getVoices().length){if(c)later(fin,1400);return}const u=new SpeechSynthesisUtterance(t);u.lang=VO?VO.lang:'ar-SA';if(VO)u.voice=VO;u.rate=SLOW()?.72:.9;u.onend=u.onerror=fin;speechSynthesis.resume();speechSynthesis.speak(u);}catch(e){if(c)later(fin,1400)}}
const sayP=t=>new Promise(r=>say(t,r)),wait=ms=>new Promise(r=>later(r,ms));
const arV=()=>{try{return speechSynthesis.getVoices().filter(x=>/^ar/i.test(x.lang))}catch(e){return[]}};
function setV(i){const a=arV();if(a[i]){S.vn=a[i].name;save();pickV();vtest()}}
function vtest(en){S.sound=true;save();VW=1;pickV();const L=m=>$('#vt').innerHTML=m;if(!window.speechSynthesis)return L('❌ المتصفح لا يدعم النطق');
const v=speechSynthesis.getVoices(),ar=arV();let st=0;
const u=new SpeechSynthesisUtterance(en?'Hello! Three times four is twelve.':'مرحبًا '+NM()+'، ثلاثة في أربعة يساوي اثنا عشر');if(!en){u.lang=VO?VO.lang:'ar-SA';if(VO)u.voice=VO}u.rate=.85;
L(`⏳ جارٍ النطق ${en?'بالإنجليزية':'بصوت: '+esc(VO?VO.name+' ('+VO.lang+(VO.localService?'، على الجهاز':'، عبر الإنترنت')+')':'افتراضي')}<br>عدد الأصوات: ${v.length} • العربية: ${ar.length}`);
u.onstart=()=>{st=1;L('▶️ بدأ النطق الآن… إن لم تسمع شيئًا فارفع صوت الوسائط 🔊')};
u.onend=()=>{if(st)L('✅ انتهى النطق. إن لم تسمعه فالمشكلة في صوت الجهاز أو محرّك النطق')};
u.onerror=e=>{st=1;L('❌ خطأ في النطق: <b>'+esc(e.error||'غير معروف')+'</b>')};
speechSynthesis.resume();speechSynthesis.speak(u);
setTimeout(()=>{if(!st)L('⚠️ لم يبدأ النطق أبدًا: محرّك النطق في الجهاز لا يستجيب للمتصفح')},4000);
$('#vl').innerHTML=ar.length>1?'<p class=sm>جرّب صوتًا عربيًا آخر:</p>'+ar.map((x,i)=>`<button class="buy" style="margin:3px;background:${VO&&VO.name==x.name?'var(--sun)':'#fff'}" onclick="setV(${i})">${esc(x.name)} <small>${esc(x.lang)}</small></button>`).join(''):''}
function burst(x,y){const E=['⭐','🎈','✨','🎉','💛'];for(let i=0;i<14;i++){const s=document.createElement('span');s.className='fx';s.textContent=E[R(5)];s.style.left=x+'px';s.style.top=y+'px';s.style.setProperty('--dx',(R(260)-130)+'px');s.style.setProperty('--dy',(R(260)-200)+'px');document.body.appendChild(s);setTimeout(()=>s.remove(),1000)}}
const mid=el=>{const r=el.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]};
const key=(a,b)=>a+'x'+b;
// الذهب حسب سرعة الإجابة: الوقت من ظهور السؤال حتى الإجابة
// سجل الرصيد: كل كسب أو صرف للذهب، مع دمج المتتالي من نفس المصدر
let CURG='';const GLBL={journey:'🐰 رحلة الجزر',race:'🏎️ سباق السيارات',balloons:'🎈 فرقعة البالونات',quiz:'🧠 اختبار النجوم',match:'🃏 لعبة الذاكرة',collect:'🦘 اجمع قفزات',learn:'📖 تعلّم وردّد',cards:'🎴 البطاقات',frog:'🐸 قفزة الضفدع',tower:'🏗️ برج المكعبات',meteor:'☄️ حارس الأرض',tfg:'✅ صح أم خطأ',seqg:'🪜 السلسلة المفقودة',dino:'🦖 الهروب من الديناصور',snake:'🐛 الدودة',tank:'🪖 الدبابة',catg:'🐱 القطة والسمك',arrows:'🏹 متاهة الأسهم',xo:'❌ إكس أو',c4:'🔴 الأربعة تربح',idris:'🪨 إدريس',/* v1: لعبة الحرف الناقص */letterg:'🔤 الحرف الناقص',/* v2: كوّن الكلمات */wordg:'🔠 كوّن الكلمات',wchain:'🔗 سلسلة الكلمات'};
function gLog(d,src){if(!d)return;src=src||GLBL[CURG]||'🎮 الألعاب';const L=S.gl=S.gl||[],now=Date.now(),l=L[0];
if(l&&l.s==src&&Math.sign(l.d)==Math.sign(d)&&now-l.ts<15*60e3){l.d+=d;l.n=(l.n||1)+1;l.ts=now}else L.unshift({ts:now,d,s:src,n:1});if(L.length>150)L.length=150;try{const c=sesCur();d>0?c.gp+=d:c.gm-=d}catch(e){}}
// ----- تتبّع الجلسات والألعاب (يُزامَن مع الحساب ليراه المدير) -----
let TRK={g:null,gt:0};
function sesCur(){const now=Date.now();S.ses=S.ses||[];let c=S.ses[0];if(!c||now-c.e>30*60e3){c={s:now,e:now,g:{},ok:0,x:0,gp:0,gm:0,v:VER};S.ses.unshift(c);if(S.ses.length>60)S.ses.length=60}return c}
function sesTick(){if(document.hidden)return;const c=sesCur(),now=Date.now();c.e=now;if(TRK.g){const d=now-TRK.gt;TRK.gt=now;if(d>0&&d<5*60e3){const G=c.g[TRK.g]=c.g[TRK.g]||{n:0,t:0};G.t+=d;const A=(S.gs=S.gs||{})[TRK.g]=S.gs[TRK.g]||{n:0,t:0};A.t+=d;A.l=now}}}
function trkGame(k){sesTick();TRK.g=k||null;TRK.gt=Date.now();if(k){const c=sesCur(),G=c.g[k]=c.g[k]||{n:0,t:0};G.n++;const A=(S.gs=S.gs||{})[k]=S.gs[k]||{n:0,t:0};A.n++;A.l=Date.now()}}
setInterval(()=>{sesTick();save()},30e3);document.addEventListener('visibilitychange',()=>{if(document.hidden){sesTick();save()}else{TRK.gt=Date.now();sesTick()}});
const gSince=ms=>(S.gl||[]).filter(x=>x.ts>=ms&&x.d>0).reduce((a,x)=>a+x.d,0);
const dayStart=()=>{const d=new Date();d.setHours(0,0,0,0);return d.getTime()};
let QT=Date.now(),LASTG={g:0,t:0};
const GTIER=[[.5,50],[1,40],[1.5,25],[2,20],[3,10],[4,5]],goldFor=t=>(GTIER.find(x=>t<=x[0])||[0,1])[1];
// يبدأ العدّ لحظة ظهور سؤال جديد على الشاشة
let QTX='';new MutationObserver(()=>{const q=document.querySelector('.q,#fc:not(.on) .fq,.bl');const k=q?q.textContent+(q.closest('[id]')||{}).id:'';if(k&&k!==QTX){QTX=k;QT=Date.now()}}).observe(document.body,{childList:true,subtree:true});
const fuelFor=g=>({50:25,40:20,25:15,20:12,10:8,5:5}[g]||3);
const rec=(a,b,ok,ng)=>{try{const c=sesCur();ok?c.ok++:c.x++}catch(e){}const o=S.f[key(a,b)]=S.f[key(a,b)]||{o:0,x:0};ok?o.o++:o.x++;const t=(Date.now()-QT)/1000;QT=Date.now();
if(ok&&!ng){const g=goldFor(t);LASTG={g,t};S.gd=GD()+g;gLog(g);tone(1046,.1,'triangle',.15);if(g>=20)tone(1318,.2,'triangle',.15,.08);toast(`🪙 +${g} • ⏱️ ${t<10?t.toFixed(1):Math.round(t)} ث${g==50?' ⚡ برق!':''}`)}else LASTG={g:0,t};save()};
const tabs=()=>{if(!cur)return[1,2,3,4,5,6,7,8,9,10];if(S.scope=='one')return[cur];return Array.from({length:cur},(_,i)=>i+1)};
// ذكاء التكرار: الحقائق التي يخطئ فيها الطفل تظهر أكثر
function pick(avoid){const L=[];tabs().forEach(a=>{for(let b=1;b<=10;b++){const o=S.f[key(a,b)]||{o:0,x:0};L.push([a,b,Math.max(1,1+3*o.x-.5*o.o)])}});let r=Math.random()*L.reduce((s,x)=>s+x[2],0);for(const x of L){r-=x[2];if(r<=0&&key(x[0],x[1])!==avoid)return x}return L[R(L.length)]}
function opts(a,b){const n=a*b,s=new Set([n]);for(const c of sh([n+a,n-a,n+b,n-b,n+1,n-1,n+10,n-10,a*(b+1),a*(b-1),(a+1)*b]))if(c>0&&c<=100&&s.size<4)s.add(c);while(s.size<4)s.add(1+R(100));return sh([...s])}
const tk=()=>cur||'m';
const award=n=>{try{chRes(n)}catch(e){}const w=S.stars[tk()]||0;S.stars[tk()]=Math.max(w,n);save();U=(false)?`<p class=tip>🔓 فتحت الجدول ${cur+1}!</p>`:''};
const total=()=>Object.values(S.stars).reduce((a,b)=>a+b,0);
function shell(title,body,back){app.innerHTML=`<header>${back===false?'':(typeof curD=='function'&&curD()>=2?'<button class=ic aria-label="رجوع" onclick="history.back()">↩️</button>':'<button class=ic aria-label="الرئيسية" onclick="home()">🏠</button>')}<h1>${title}</h1>${back===false?'<button class=ic aria-label="حسابي" onclick="acc()">'+(UID?'☁️':'👤')+'</button><button class=ic aria-label="الإعدادات" onclick="settings()">⚙️</button><button class="ic nbell" aria-label="الإشعارات" onclick="notes()">🔔'+(typeof nUnread=='function'&&nUnread()?'<i>'+nUnread()+'</i>':'')+'</button>':''}<button class=ic aria-label="الصوت" onclick="S.sound=!S.sound;save();this.textContent=S.sound?'🔊':'🔇'">${S.sound?'🔊':'🔇'}</button><span class=st>⭐ ${total()}</span></header>${body}${back===false?'<button class=big style="background:#25a36b;max-width:420px;margin:14px auto 0;display:block" onclick=shareApp()>📲 افتح البرنامج على جهاز آخر (باركود)</button>':''}<footer class=ver>نجوم الضرب • الإصدار ${VER}</footer>`}
const PRAISE=['أحسنت!','رائع!','بطل!','ممتاز!','عبقري!'];
// ----- تطبيق الأندرويد (Capacitor): إشعارات أصلية بنغمات خاصة -----
const NAT=!!(window.Capacitor&&Capacitor.isNativePlatform&&Capacitor.isNativePlatform()),PN=NAT?((Capacitor.Plugins||{}).PushNotifications||null):null;
const NTONES=[['classic','🔔 كلاسيكي'],['happy','🎵 لحن مرح'],['phone','📞 هاتف قديم'],['door','🎶 جرس الباب']];
let NATREG=0;
async function natInit(){if(!PN)return;try{const p=await PN.checkPermissions();S.natok=p.receive=='granted'?1:0;save();if(S.natok)natReg()}catch(e){console.warn(e)}
PN.addListener('registration',t=>{S.ptok=t.value;save();natTok()});PN.addListener('registrationError',e=>console.warn('push',e));
PN.addListener('pushNotificationActionPerformed',a=>{const d=(a.notification&&a.notification.data)||{};if(d.k&&d.code){const go=()=>UID&&typeof invJoin=='function'?invJoin(d.k,d.code):setTimeout(go,700);go()}})}
async function natReg(){if(!PN||NATREG)return;NATREG=1;try{for(const[k,n]of NTONES)await PN.createChannel({id:'inv_'+k,name:'دعوات اللعب — '+n,description:'دعوات الانضمام إلى الغرف',importance:5,visibility:1,sound:'tone_'+k,vibration:true,lights:true}).catch(()=>{});
await PN.createChannel({id:'general',name:'أخبار وهدايا',importance:4,visibility:1,vibration:true}).catch(()=>{});await PN.register()}catch(e){NATREG=0;console.warn(e)}}
function natTok(){if(!UID||!S.ptok||!NAT)return;FB.d.collection('pushtokens').doc(UID).set({t:S.ptok,a:true,ch:S.ntone||'classic',ts:Date.now(),v:VER}).catch(()=>{})}
function natTone(k){S.ntone=k;save();natTok();toast('🎵 تم — هذه نغمة الدعوات والتطبيق مغلق');notes()}
if(NAT)setTimeout(natInit,300);
// تفعيل الإشعارات إجباري (يمكن إيقافه من لوحة الإدارة)
const ntSup=()=>NAT?!!PN:'Notification'in window&&'serviceWorker'in navigator;
const ntNeed=()=>CFG.requireNotif!==false&&ntSup()&&(NAT?!S.natok:Notification.permission!='granted')&&!(typeof isAdmin=='function'&&isAdmin()&&S.ntskip);
const isIOS=()=>/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform=='MacIntel'&&navigator.maxTouchPoints>1);
function ntGate(){clr();const den=NAT?S.natok===0&&S.natden:Notification.permission=='denied',ios=isIOS(),and=/Android/i.test(navigator.userAgent);
app.innerHTML=`<div id=ngate class=card style="margin:24px 12px;text-align:center"><div style="font-size:64px">🔔</div><h2 style="margin:6px 0">فعّل الإشعارات للدخول</h2>
<p>نحتاج الإشعارات لتصلك <b>دعوات اللعب من أصدقائك</b> وهدايا الذهب والأخبار — حتى والبرنامج مغلق.</p>
${den?`<div class=admmsg style="text-align:right">⚠️ الإشعارات ممنوعة في المتصفح. لتفعيلها:<br>${and?'1) اضغط 🔒 بجانب الرابط في الأعلى (أو ⋮ ← معلومات الموقع)<br>2) الأذونات ← الإشعارات ← <b>سماح</b><br>3) ارجع واضغط «تحقّق مرة أخرى»':ios?'الإعدادات ← الإشعارات ← نجوم الضرب ← <b>السماح بالإشعارات</b>، ثم ارجع واضغط «تحقّق مرة أخرى»':'اضغط 🔒 بجانب الرابط ← الإشعارات ← <b>سماح</b>، ثم «تحقّق مرة أخرى»'}</div><button class=big onclick="location.reload()">🔄 تحقّق مرة أخرى</button>`
:`<button class=big style="font-size:22px" onclick=ntGateAsk()>🔔 تفعيل الإشعارات</button><p class=sm>عند ظهور السؤال اختر <b>«سماح»</b>.</p>`}
<p class=sm style="margin-top:14px;opacity:.6">نجوم الضرب • الإصدار ${VER}</p></div>`}
async function ntGateAsk(){if(NAT){try{const r=await PN.requestPermissions();S.natok=r.receive=='granted'?1:0;S.natden=!S.natok;save();if(S.natok){good();natReg();home()}else ntGate()}catch(e){ntGate()}return}try{const r=await Notification.requestPermission();if(r=='granted'){good();toast('✅ تم تفعيل الإشعارات');try{pushReg(1)}catch(e){}ntDevice('نجوم الضرب 🌟','ستصلك الإشعارات هنا');home()}else ntGate()}catch(e){ntGate()}}
function nameGate(){clr();app.innerHTML=`<div id=ngate class=card style="margin:24px 12px;text-align:center"><div style="font-size:64px">👋</div><h2 style="margin:6px 0">أهلًا بك! ما اسمك؟</h2><p class=sm>اكتب اسمك الحقيقي ليظهر في المسابقات واللعب مع الأصدقاء.</p>
<input id=ngn class=nm maxlength=20 placeholder="اكتب اسمك هنا" style="font-size:22px;text-align:center" onkeydown="if(event.key=='Enter')ngSave()"><p id=nge class=sm style="color:#e8453c;min-height:1.2em;margin:4px 0"></p><button class=big onclick=ngSave()>✅ ابدأ</button><p class=sm style="margin-top:14px;opacity:.6">نجوم الضرب • الإصدار ${VER}</p></div>`;setTimeout(()=>{const i=$('#ngn');if(i)i.focus()},300)}
function ngSave(){const v=($('#ngn').value||'').replace(/\s+/g,' ').trim(),e=$('#nge');if(v.replace(/[^\p{L}]/gu,'').length<2){e.textContent='✏️ اكتب اسمك (حرفان على الأقل)';return}S.nm=v;save();if(typeof push=='function'&&UID)try{push(1)}catch(x){}good();home()}
function home(){clr();try{chatOff()}catch(e){}try{if(TRK.g)trkGame(null)}catch(e){}if(typeof isBlocked=='function'&&(isBlocked()||(CFG.requireLogin&&FB&&!UID)))return gate();if(!(S.nm||'').trim())return nameGate();if(ntNeed())return ntGate();const ch=(t,lbl,n)=>`<button class="hchip${cur==t?' on':''}" onclick="cur=S.cur=${t};save();home()"><b>${lbl}</b><small>${'★'.repeat(n)}<span>${'★'.repeat(3-n)}</span></small></button>`;
let c=ch(0,'الكل',S.stars.m||0);for(let t=1;t<=10;t++)c+=ch(t,t,S.stars[t]||0);
shell('نجوم الضرب 🌟',`<div class=hhello><span class=gsav>${AV()}</span><div><b>مرحبًا ${esc(NM())}! 👋</b><small>اختر جدولًا ثم العب — نعيد لك الأرقام الصعبة حتى تحفظها</small></div></div>${CFG.msg?`<div class=admmsg>📢 ${esc(CFG.msg)}</div>`:''}${UID&&'Notification'in window&&Notification.permission=='default'&&!S.nask?`<div class=admmsg style="background:linear-gradient(135deg,#e6f7ee,#d8f0ff);color:#1b2a5c;display:flex;align-items:center;gap:8px"><span style="flex:1">🔔 فعّل التنبيهات لتصلك دعوات اللعب من أصدقائك بصوت</span><button class=buy onclick="ntAsk().then(()=>home())">تفعيل</button><button class=ic style="width:30px;height:30px;font-size:13px" onclick="S.nask=1;save();home()">✕</button></div>`:''}${balCard()}<h3 class=gsh style="--c:#2e8bff"><span>🔢</span>اختر الجدول</h3><div class=hchips>${c}</div>${cur>1?`<div class=seg><button class="${S.scope!='one'?'on':''}" onclick="S.scope='up';save();home()">📚 من 1 إلى ${cur}</button><button class="${S.scope=='one'?'on':''}" onclick="S.scope='one';save();home()">🎯 الجدول ${cur} فقط</button></div>`:''}<h3 class=gsh style="--c:#ff6b5b"><span>🚀</span>ابدأ</h3><div class=hacts><button class="ht hbig" style="--c:#18a959" onclick="learn()"><i>📖</i><div><b>تعلّم وردّد</b><small>جدول ${cur||1} • استمع وكرّر</small></div><em>←</em></button><button class=gt style="--c:#8a63ff" onclick="cards()"><i>🎴</i><b>البطاقات</b><small>اقلب واحفظ</small></button><button class=gt style="--c:#ff6b5b" onclick="games()"><i>🎮</i><b>الألعاب</b><small>${GSEC.reduce((a,x)=>a+x[3].length,0)} لعبة</small></button></div>`,false)}
// بطاقة الرصيد في الرئيسية مع عبارة تشجيعية
const CHEER=['كل إجابة في نصف ثانية = 50 ذهبة ⚡','الأبطال يتدرّبون كل يوم 💪','أسرع قليلًا… والذهب يتضاعف! 🚀','جرّب «حارس الأرض» واجمع ذهبًا أكثر ☄️','سلسلة إجابات صحيحة = كنز من الذهب 🔥','كل يوم تتعلّم فيه تصبح أقوى 🌟','تحدَّ نفسك: اجمع أكثر من الأمس! 🏆'];
function balCard(){const g=GD(),td=gSince(dayStart()),yd=gSince(dayStart()-864e5)-td,nx=Math.ceil((g+1)/1000)*1000;let m;
if(!td)m='ابدأ يومك بسؤال سريع واجمع أول ذهبة! 🌅';else if(yd&&td>yd)m=`رائع! جمعت اليوم أكثر من أمس بـ 🪙 ${(td-yd).toLocaleString('en')} 🎉`;else if(td>=500)m='يوم ذهبي! أنت نجم اليوم ⭐';else if(g<FEE)m=`باقي 🪙 ${(FEE-g).toLocaleString('en')} لتلعب «آخر ورقة» 🃏`;else m=CHEER[Math.floor(Date.now()/36e5)%CHEER.length];
return `<button class=balc onclick=ledger()><div class=balg><span class=cpcoin>🪙</span><b>${g.toLocaleString('en')}</b><small>ليرة ذهبية</small></div><div class=bals><span>⭐ ${total()} نجمة</span><span class=bup>📈 اليوم +${td.toLocaleString('en')}</span><span>🎯 الهدف 🪙 ${nx.toLocaleString('en')}</span></div><div class=balbar><i style="width:${Math.round((g%1000)/10)}%"></i></div><p class=balm>${m}</p><small class=ball>📜 سجل الرصيد ←</small></button>`}
function ledger(){clr();const L=S.gl||[],g=GD(),td=gSince(dayStart()),wk=gSince(Date.now()-7*864e5),fmt=n=>Math.abs(n).toLocaleString('en');let last='',rows='';
L.forEach(x=>{const d=new Date(x.ts),dk=d.toDateString();if(dk!=last){last=dk;const t=new Date(dayStart());rows+=`<h3 class=ldd>${x.ts>=dayStart()?'اليوم':x.ts>=dayStart()-864e5?'أمس':d.toLocaleDateString('ar-SA-u-nu-latn',{weekday:'long',day:'numeric',month:'long'})}</h3>`}
rows+=`<div class=ldr><span>${esc(x.s)}<small>${d.toLocaleTimeString('ar-SA-u-nu-latn',{hour:'numeric',minute:'2-digit'})}${x.n>1?` • ${x.n} مرة`:''}</small></span><b class="${x.d>0?'lup':'ldn'}">${x.d>0?'+':'−'}${fmt(x.d)} 🪙</b></div>`});
shell('سجل الرصيد 📜',`<div class="card lds"><div class=balg><span class=cpcoin>🪙</span><b>${g.toLocaleString('en')}</b></div><div class=bals><span class=bup>📈 اليوم +${td.toLocaleString('en')}</span><span>📅 هذا الأسبوع +${wk.toLocaleString('en')}</span><span>⭐ ${total()} نجمة</span></div></div>${rows?`<div class=card>${rows}</div>`:'<div class=card><p>لا توجد حركات بعد. العب واجمع أول ذهبة! 💪</p></div>'}<button class=big onclick="games()">🎮 اجمع المزيد من الذهب</button>`)}
const TIP={1:'أي رقم × 1 يبقى كما هو.',2:'الناتج دائمًا ضعف الرقم، وعدد زوجي.',3:'اجمع رقمَي الناتج: ستجد 3 أو 6 أو 9 دائمًا.',4:'ضاعف مرتين: 4 × 6 يعني ضعف ضعف 6.',5:'الناتج ينتهي دائمًا بـ 0 أو 5.',9:'مجموع رقمَي الناتج دائمًا 9. وفي 9 × 4 اطوِ الإصبع الرابع: 3 أصابع قبله و6 بعده = 36.',10:'ضع صفرًا بعد الرقم.',11:'كرّر الرقم مرتين: 11 × 4 = 44.'};
let LT=0,CHN=0;
function learn(){clr();LT++;CHN=0;if(!cur)cur=1;let r='';for(let n=1;n<=10;n++)r+=`<button class=row id=r${n} onclick="rowSay(${n})">${cur} × ${n} = <b>${cur*n}</b></button>`;
shell('جدول '+cur,`<p class=tip>💡 ${TIP[cur]||'كل سطر يزيد '+cur+' عن السطر الذي قبله.'}</p><div class=rows>${r}</div><div id=viz class=viz><p>اضغط على أي سطر لترى الصورة وتسمعه</p></div><div class=cap id=cap></div><div id=cap2 class=cap2></div><div id=lo></div><button class=big id=chb onclick="chant()">🎵 ردّد معي</button>`);lopts()}
function lopts(){const b=(k,v,l,d)=>`<button class="${(S[k]==null?d:S[k])==v?'on':''}" onclick="S.${k}=${typeof v=='string'?`'${v}'`:v};save();lopts()">${l}</button>`;
$('#lo').innerHTML=`<div class="card lo"><div class=lr><span>🔁 كرّر كل جملة</span><div class=seg>${[1,2,3,5].map(v=>b('r1',v,v+' ×',1)).join('')}</div></div><div class=lr><span>📚 كرّر الجدول كاملًا</span><div class=seg>${[1,2,3,5].map(v=>b('rt',v,v+' ×',1)).join('')}</div></div><div class=lr><span>⏱️ الإيقاع</span><div class=seg>${b('sp','s','🐢 هادئ','s')+b('sp','n','🐇 عادي','s')}</div></div></div>`}
function show(n){document.querySelectorAll('.row').forEach(e=>e.classList.remove('on'));const r=$('#r'+n);if(!r)return;r.classList.add('on');let d='';for(let i=0;i<n;i++)for(let j=0;j<cur;j++)d+=`<i class=dot style="background:hsl(${i*37+10},85%,58%);animation-delay:${(i*cur+j)*12}ms"></i>`;
const v=$('#viz');v.style.gridTemplateRows=`repeat(${cur},auto)`;v.innerHTML=d;$('#cap').textContent=`${n} مجموعات، في كل مجموعة ${cur} = ${cur*n}`}
const chBtn=t=>{const b=$('#chb');if(b)b.textContent=t};
function stopChant(){LT++;CHN=0;clr();chBtn('🎵 ردّد معي');const c=$('#cap2');if(c)c.textContent=''}
// سطر واحد: يكرّره بعدد «كرّر كل جملة»
async function rowSay(n){stopChant();const tok=LT,k=S.r1||1;for(let i=1;i<=k;i++){if(tok!==LT)return;show(n);$('#cap2').textContent=k>1?`🔁 ${i} من ${k}`:'';await sayP(`${cur} ضرب ${n} يساوي ${cur*n}`);if(tok!==LT)return;if(i<k)await wait(SLOW()?1000:500)}}
// الجدول كاملًا: كل جملة تتكرر، والجدول كله يتكرر
async function chant(){if(CHN)return stopChant();stopChant();const tok=LT,k=S.r1||1,T=S.rt||1;CHN=1;chBtn('⏹️ إيقاف');
for(let t=1;t<=T;t++){for(let n=1;n<=10;n++)for(let i=1;i<=k;i++){if(tok!==LT||!$('#chb'))return;show(n);$('#cap2').textContent=(T>1?`📚 الجولة ${t} من ${T}`:'')+(T>1&&k>1?' • ':'')+(k>1?`🔁 ${i} من ${k}`:'');
await sayP(`${cur} ضرب ${n} يساوي ${cur*n}`);if(tok!==LT)return;await wait(SLOW()?1100:500)}
if(t<T){$('#cap2').textContent='👏 انتهت الجولة '+t;await wait(1600)}}
if(tok===LT){CHN=0;chBtn('🎵 ردّد معي');$('#cap2').textContent='🎉 أحسنت! أنهيت الجدول';good();clap(8)}}
let QN=30;const G=['أحسنت! 👏','رائع جدًا! 🌟','بطل! 💪','ممتاز! 🎉','عبقري! 🧠','استمر يا نجم! ✨','صح الصح! 🚀'],W=['لا بأس! الخطأ يعلّمنا 💪','قريب جدًا! حاول في السؤال التالي','أنت تتحسن، لا تستسلم! 🌈'];
function plan(){const ts=tabs(),L=[];ts.forEach(t=>{const w=[];for(let b=1;b<=10;b++){const o=S.f[key(t,b)]||{o:0,x:0};w.push([b,Math.max(1,1+3*o.x-.5*o.o)])}for(let i=0;i<5;i++){let r=Math.random()*w.reduce((s,x)=>s+x[1],0),j=0;for(;j<w.length-1;j++){r-=w[j][1];if(r<=0)break}L.push([t,w[j][0]]);w.splice(j,1)}});const n=Math.max(30,5*ts.length);while(L.length<n){const f=pick();L.push([f[0],f[1]])}return sh(L)}
function quiz(){clr();Q={i:0,s:0,k:0,bk:0,last:'',msg:'',l:plan()};QN=Q.l.length;qn()}
function qn(){if(Q.i==QN)return qend();const f=Q.l[Q.i],a=f[0],b=f[1];Q.a=a;Q.b=b;Q.last=key(a,b);
shell('اختبار النجوم',`<div class=prog><i style="width:${Q.i*100/QN}%"></i></div><div class=cheer><span id=ow>🦉</span><p id=bub>${Q.msg||'هيا نبدأ! '+QN+' سؤالًا وأنت قادر عليها!'}</p><b>${Q.i+1}/${QN}</b></div><div class=card><div class=q>${a} × ${b} = <bdi>؟</bdi></div><div class=opts>${opts(a,b).map(v=>`<button class=opt onclick="qa(this,${v})">${v}</button>`).join('')}</div></div>`);say(`${a} ضرب ${b}`)}
function qa(el,v){const ok=v==Q.a*Q.b;document.querySelectorAll('.opt').forEach(o=>{o.disabled=true;if(+o.textContent==Q.a*Q.b)o.classList.add('ok')});rec(Q.a,Q.b,ok);Q.i++;
let m,d=ok?1000:1900;if(ok){Q.s++;Q.k++;Q.bk=Math.max(Q.bk,Q.k);good();const p=mid(el);burst(p[0],p[1]);m=G[R(G.length)];if(Q.k%5==0){m='🔥 '+Q.k+' صح متتالية! أنت مذهل!';clap(16);say('أحسنت يا بطل');for(let i=0;i<3;i++)later(()=>burst(R(innerWidth),R(300)+120),i*250);d=1700}else clap(4)}else{Q.k=0;el.classList.add('no');oops();m=W[R(W.length)]}
if(Q.i==QN/2)m+=' نصف الطريق! 💪';Q.msg=m;$('#bub').textContent=m;$('#ow').classList.add(ok?'hop':'sad');later(qn,d)}
function qend(){const s=Q.s,r=s/QN,n=r>=.9?3:r>=.7?2:r>=.5?1:0;award(n);if(n){good();clap(20);say('أحسنت يا بطل');for(let i=0;i<6;i++)later(()=>burst(R(innerWidth),R(400)+100),i*300)}
shell('النتيجة',`<div class=card><div class=res>${'⭐'.repeat(n)||'💪'}</div><h2>${n==3?'أنت بطل الضرب!':n?'جميل جدًا!':'حاول مرة أخرى!'}</h2><p>أجبت ${s} من ${QN} • أطول سلسلة صحيحة: ${Q.bk}</p>${U}<button class=big onclick="quiz()">العب مرة أخرى</button></div>`)}
const COL=['#ff6b5b','#8a63ff','#18a999','#f08a00'];
function balloons(){clr();B={s:0,l:3,last:''};shell('فرقعة البالونات','<div id=hud></div><div class=q id=bq></div><div id=field></div>');br()}
function hud(){$('#hud').innerHTML=`<span>النقاط ${B.s}</span><span>${'❤️'.repeat(B.l)}${'🖤'.repeat(3-B.l)}</span>`}
function br(){if(B.l<=0)return bend();hud();const f=pick(B.last),a=f[0],b=f[1];B.a=a;B.b=b;B.last=key(a,b);B.on=true;
$('#bq').textContent=`${a} × ${b} = ؟`;say(`${a} ضرب ${b}`);const fd=$('#field');fd.innerHTML='';fd.style.setProperty('--h',(fd.clientHeight+150)+'px');
const dur=Math.max(5,10-B.s*.25);opts(a,b).forEach((v,i)=>{const e=document.createElement('div');e.className='b';e.style.left=(i*25+2)+'%';e.style.animationDuration=(dur+i*.4)+'s';e.innerHTML=`<div class=bl style="background:${COL[i]}">${v}</div>`;e.onclick=ev=>bp(e,v,ev);fd.appendChild(e)});
later(()=>{if(!B.on)return;B.on=false;rec(a,b,false);B.l--;oops();hud();$('#bq').textContent=`${a} × ${b} = ${a*b}`;later(br,1300)},(dur+1.6)*1000)}
function bp(e,v,ev){if(!B.on)return;const ok=v==B.a*B.b,bl=e.firstChild;bl.classList.add('pop');e.style.pointerEvents='none';rec(B.a,B.b,ok);
if(ok){B.on=false;B.s++;good();burst(ev.clientX,ev.clientY);hud();later(br,600)}else{oops();B.l--;hud();if(B.l<=0){B.on=false;later(bend,700)}}}
function bend(){const s=B.s,n=s>=10?3:s>=6?2:s>=3?1:0;award(n);shell('النتيجة',`<div class=card><div class=res>${'⭐'.repeat(n)||'🎈'}</div><h2>فرقعت ${s} بالونات</h2>${U}<button class=big onclick="balloons()">العب مرة أخرى</button></div>`)}
function match(){clr();const u=new Set(),fs=[];while(fs.length<6){const f=pick();if(!u.has(key(f[0],f[1]))){u.add(key(f[0],f[1]));fs.push(f)}}
M={fs,done:0,mv:0,open:[],lock:false,c:sh(fs.flatMap((f,i)=>[{id:i,t:f[0]+'×'+f[1],e:1},{id:i,t:''+f[0]*f[1]}]))};
shell('لعبة الذاكرة',`<p class=tip>اقلب بطاقتين: العملية مع ناتجها.</p><div class=mg>${M.c.map((c,i)=>`<button class=mc id=c${i} onclick="fl(${i})">؟</button>`).join('')}</div>`)}
function fl(i){const c=M.c[i];if(M.lock||c.up||c.ok)return;c.up=1;const e=$('#c'+i);e.textContent=c.t;e.classList.add('up');tone(440+i*20,.1,'triangle',.15);M.open.push(i);if(M.open.length<2)return;M.mv++;
const[x,y]=M.open.map(k=>M.c[k]);M.open=[];
if(x.id==y.id){x.ok=y.ok=1;const f=M.fs[x.id];rec(f[0],f[1],true);document.querySelectorAll('.up').forEach(e=>{e.classList.remove('up');e.classList.add('done')});good();M.done++;if(M.done==6)later(mend,800)}
else{M.lock=true;oops();[x,y].forEach(k=>{if(k.e){const f=M.fs[k.id];rec(f[0],f[1],false)}});later(()=>{M.c.forEach((k,j)=>{if(k.up&&!k.ok){k.up=0;const e=$('#c'+j);e.textContent='؟';e.classList.remove('up')}});M.lock=false},900)}}
function mend(){const n=M.mv<=9?3:M.mv<=14?2:1;award(n);good();shell('النتيجة',`<div class=card><div class=res>${'⭐'.repeat(n)}</div><h2>${PRAISE[R(5)]}</h2><p>أنهيتها في ${M.mv} محاولة</p>${U}<button class=big onclick="match()">العب مرة أخرى</button></div>`)}
const PW=300,GP=170,JG=4,JK=5,HP=[['🦜','الببغاء جاء بخشبة الجسر'],['🐢','السلحفاة صارت جسرًا'],['🐘','الفيل وضع جذع الشجرة'],['🦫','القندس بنى الجسر'],['🐿️','السنجاب جاء بالألواح']];
let J;
function cam(x){const w=$('#stg').clientWidth;$('#wd').style.transform=`translateX(${Math.min(0,-(x-w*.25))}px)`}
function mv(x){$('#kl').style.left=x+'px';cam(x)}
function walk(x,cb){$('#ks').classList.add('wk');mv(x);later(()=>{$('#ks').classList.remove('wk');cb&&cb()},1750)}
function journey(){clr();J={g:0,c:0,e:0,last:''};let w='';for(let i=0;i<=JG;i++){w+=`<div class=pf style="left:${i*(PW+GP)}px;width:${PW}px"></div>`;if(i<JG)w+=`<div class=br id=br${i} style="left:${i*(PW+GP)+PW}px;width:${GP}px"></div>`}
w+=`<div class=flag style="left:${JG*(PW+GP)+PW-80}px">🏁</div><div id=hp class=hp></div><div id=kl><b id=th>💭🌉</b><span id=ks>${AV()}</span></div>`;
shell('رحلة الكوالا',`<p class=tip>أجب عن ${JK} عمليات صحيحة ليأتي صديق ويبني الجسر!</p><div id=stg><div id=wd>${w}</div><div class=sea></div></div><div id=pan></div>`);
$('#kl').style.transition='none';mv(20);later(()=>{$('#kl').style.transition='';walk(PW-70,ask)},300)}
function ask(){const f=pick(J.last),a=f[0],b=f[1];J.last=key(a,b);J.a=a;J.b=b;$('#th').style.opacity=1;
$('#pan').innerHTML=`<div class=card><div class=dots>${'⭐'.repeat(J.c)+'☆'.repeat(JK-J.c)}</div><div class=q style="font-size:40px">${a} × ${b} = <bdi>؟</bdi></div><div class=opts>${opts(a,b).map(v=>`<button class=opt onclick="ja(this,${v})">${v}</button>`).join('')}</div></div>`;say(`${a} ضرب ${b}`)}
function ja(el,v){const ok=v==J.a*J.b;document.querySelectorAll('.opt').forEach(o=>o.disabled=true);rec(J.a,J.b,ok);
if(ok){J.c++;good();clap(3);const p=mid(el);burst(p[0],p[1]);el.classList.add('ok');later(J.c>=JK?help:ask,800)}else{J.e++;oops();el.classList.add('no');document.querySelectorAll('.opt').forEach(o=>{if(+o.textContent==J.a*J.b)o.classList.add('ok')});later(ask,1500)}}
function help(){const h=HP[R(HP.length)],g=J.g,e=$('#hp');$('#th').style.opacity=0;$('#pan').innerHTML=`<div class=card><div class=res>${h[0]}</div><h2>${h[1]}!</h2></div>`;say(h[1]);clap(10);
e.textContent=h[0];e.style.left=(g*(PW+GP)+PW+GP/2-24)+'px';e.classList.add('show');
later(()=>{$('#br'+g).classList.add('on');good()},1200);
later(()=>walk((g+1)*(PW+GP)+30,()=>{e.classList.remove('show');J.g++;J.c=0;if(J.g==JG)fin();else walk(J.g*(PW+GP)+PW-70,ask)}),2400)}
function fin(){walk(JG*(PW+GP)+PW-110,()=>{const n=J.e<=4?3:J.e<=9?2:1;award(n);good();clap(20);say('أحسنت يا بطل');for(let i=0;i<6;i++)later(()=>burst(R(innerWidth),R(400)+100),i*300);
$('#pan').innerHTML=`<div class=card><div class=res>${'⭐'.repeat(n)}</div><h2>وصل ${NM()} بسلام! 🎉</h2><p>عدد الأخطاء: ${J.e}</p>${U}<button class=big onclick="journey()">رحلة جديدة</button></div>`})}
addEventListener('keydown',e=>{if(!J||!J.on)return;if(e.key=='ArrowLeft')J.L=1;if(e.key=='ArrowRight')J.R=1});
addEventListener('keyup',e=>{if(!J)return;if(e.key=='ArrowLeft')J.L=0;if(e.key=='ArrowRight')J.R=0});
function jh(){$('#jh').innerHTML=`<button class=ic onclick=exitJ()>🏠</button><span class=st>${'❤️'.repeat(J.l)+'🖤'.repeat(3-J.l)}</span><span class=st>🌉 ${J.g}/${JG}</span>`}
function exitJ(){if(J)J.on=0;clr();try{if(document.fullscreenElement)document.exitFullscreen();screen.orientation.unlock()}catch(e){}home()}
function journey(){clr();try{document.documentElement.requestFullscreen().then(()=>screen.orientation.lock('landscape')).catch(()=>{})}catch(e){}
J={g:0,c:0,e:0,f:0,l:3,last:'',x:30,L:0,R:0,j:BK(),ca:0,jy:0,vy:0,ph:'walk',on:1,fall:0,built:[],t:0};let w='';
for(let i=0;i<=JG;i++){w+=`<div class=pf style=left:${i*(PW+GP)}px;width:${PW}px></div>`;if(i<JG)w+=`<div class=br id=br${i} style=left:${i*(PW+GP)+PW}px;width:${GP}px></div>`}
w+=`<div class=flag style=left:${JG*(PW+GP)+PW-80}px>🏁</div><div id=hp class=hp></div><div id=kl><b id=th>💭🌉</b><span id=ks>${AV()}</span></div>`;
app.innerHTML=`<div id=jv><div id=stg><div id=wd>${w}</div><div class=sea></div></div><div id=jh></div><div id=pan></div><button class=ar id=aL>◀</button><button class=ar id=aJ>🦘</button><button class=ar id=aR>▶</button><div id=rot>🔄 لفّ الهاتف أفقيًا لتجربة أفضل</div></div>`;
$('#aJ').onpointerdown=ev=>{ev.preventDefault();jump()};$('#aJ').oncontextmenu=ev=>ev.preventDefault();[['aL','L'],['aR','R']].forEach(a=>{const b=$('#'+a[0]),s=v=>ev=>{ev.preventDefault();J[a[1]]=v};b.onpointerdown=s(1);b.onpointerup=b.onpointerleave=b.onpointercancel=s(0);b.oncontextmenu=ev=>ev.preventDefault()});
$('#kl').style.left='30px';cam(30);jh();$('#pan').innerHTML=`<div class=card><b>امشِ بالأسهم ◀ ▶ وتوقّف قبل حافة الجزيرة، وإلا ستسقط في البحر! 🌊</b></div>`;
later(()=>{if(J.ph=='walk')$('#pan').innerHTML=''},5000);requestAnimationFrame(loop)}
function loop(t){if(!J||!J.on||!$('#jv'))return;const dt=Math.min(.05,(t-(J.t||t))/1000);J.t=t;
if(!J.fall){const d=J.ph=='help'?0:J.R-J.L,P=PW+GP,g=J.g,gx=g*P+PW;if(d)J.x=Math.max(8,J.x+d*190*dt);$('#ks').classList.toggle('wk',!!d);const fx=J.x+29;let ok=false;
for(let i=0;i<=JG;i++){if(fx>=i*P&&fx<=i*P+PW)ok=true;if(i<JG&&J.built[i]&&fx>=i*P+PW&&fx<=(i+1)*P)ok=true}
if(!ok)dropK();else{if(J.ph=='walk'&&g<JG&&fx>=gx-90&&fx<gx){J.ph='ask';ask()}
if(J.ph=='bridge'&&fx>=(g+1)*P+40){J.g++;J.c=0;J.ph='walk';$('#hp').classList.remove('show');$('#pan').innerHTML='';jh()}
if(J.g==JG&&J.ph=='walk'&&fx>=JG*P+PW-110)fin();$('#kl').style.left=J.x+'px';cam(J.x)}}
requestAnimationFrame(loop)}
function dropK(){J.fall=1;oops();$('#ks').classList.remove('wk');$('#kl').classList.add('fall');$('#th').style.opacity=0;const p=mid($('#ks'));burst(p[0],p[1]+60);
later(()=>{J.l--;jh();if(J.l<=0)return lose();J.f++;J.x=J.g*(PW+GP)+30;J.ph=J.built[J.g]?'bridge':'walk';J.fall=0;$('#kl').classList.remove('fall');$('#pan').innerHTML='';$('#kl').style.left=J.x+'px';cam(J.x)},1400)}
function ask(){if(J.ph!='ask')return;const f=pick(J.last),a=f[0],b=f[1];J.last=key(a,b);J.a=a;J.b=b;$('#th').style.opacity=1;
$('#pan').innerHTML=`<div class=card><div class=dots>${'⭐'.repeat(J.c)+'☆'.repeat(JK-J.c)}</div><div class=q>${a} × ${b} = <bdi>؟</bdi></div><div class=opts>${opts(a,b).map(v=>`<button class=opt onclick=ja(this,${v})>${v}</button>`).join('')}</div></div>`;say(`${a} ضرب ${b}`)}
function help(){if(J.ph!='ask')return;J.ph='help';const h=HP[R(HP.length)],g=J.g,e=$('#hp');$('#th').style.opacity=0;$('#pan').innerHTML=`<div class=card><div class=res>${h[0]}</div><h2>${h[1]}!</h2></div>`;say(h[1]);clap(10);
e.textContent=h[0];e.style.left=(g*(PW+GP)+PW+GP/2-24)+'px';e.classList.add('show');
later(()=>{$('#br'+g).classList.add('on');J.built[g]=1;good();J.ph='bridge';$('#pan').innerHTML=`<div class=card><b>اعبر الجسر ▶</b></div>`;later(()=>{if(J.ph=='bridge')$('#pan').innerHTML=''},2500)},1400)}
function fin(){J.on=0;J.ph='end';const t=J.e+J.f*2,n=t<=4?3:t<=9?2:1;award(n);good();clap(20);say('أحسنت يا بطل');for(let i=0;i<6;i++)later(()=>burst(R(innerWidth),R(300)+60),i*300);
$('#pan').innerHTML=`<div class=card><div class=res>${'⭐'.repeat(n)}</div><h2>وصل ${NM()} بسلام! 🎉</h2>${U}<button class=big onclick=journey()>رحلة جديدة</button><button class=big style=background:#18a999 onclick=exitJ()>🏠 الرئيسية</button></div>`}
function lose(){J.on=0;J.ph='end';oops();say('حاول مرة أخرى');$('#pan').innerHTML=`<div class=card><div class=res>😢🌊</div><h2>سقط ${NM()} في البحر!</h2><button class=big onclick=journey()>حاول من جديد</button><button class=big style=background:#18a999 onclick=exitJ()>🏠 الرئيسية</button></div>`}
addEventListener('keydown',e=>{if(J&&J.on&&(e.key==' '||e.key=='ArrowUp')){e.preventDefault();jump()}});
function jump(){if(!J||!J.on||J.fall||J.jy>0||J.j<=0||J.ph=='help')return;J.j--;J.vy=600;J.jy=1;tone(600,.2,'triangle',.2);tone(900,.2,'triangle',.2,.1);jh()}
function jh(){$('#jh').innerHTML=`<button class=ic onclick=exitJ()>🏠</button><span class=st>${'❤️'.repeat(J.l)+'🖤'.repeat(3-J.l)}</span><span class=st>🌉 ${J.g}/${JG}</span><span class=st>🦘 ${J.j}</span>`}
function loop(t){if(!J||!J.on||!$('#jv'))return;const dt=Math.min(.05,(t-(J.t||t))/1000);J.t=t;
if(!J.fall){const air=J.jy>0,d=J.ph=='help'?0:J.R-J.L,P=PW+GP,g=J.g,gx=g*P+PW;if(d)J.x=Math.max(8,J.x+d*(air?250:190)*dt);
if(air){J.vy-=1300*dt;J.jy+=J.vy*dt;if(J.jy<=0){J.jy=0;J.vy=0}}
$('#ks').classList.toggle('wk',!!d&&!(J.jy>0));const fx=J.x+29;let ok=true;
if(!(J.jy>0)){ok=false;for(let i=0;i<=JG;i++){if(fx>=i*P&&fx<=i*P+PW)ok=true;if(i<JG&&J.built[i]&&fx>=i*P+PW&&fx<=(i+1)*P)ok=true}}
if(!ok)dropK();else if(!(J.jy>0)){if(J.ph=='walk'&&g<JG&&fx>=gx-90&&fx<gx){J.ph='ask';ask()}
if(g<JG&&fx>=(g+1)*P+30&&J.ph!='help'){J.g++;J.c=0;J.ph='walk';$('#hp').classList.remove('show');$('#th').style.opacity=0;$('#pan').innerHTML='';jh()}
if(J.g==JG&&J.ph=='walk'&&fx>=JG*P+PW-110)fin()}
if(!J.fall){const k=$('#kl');k.style.left=J.x+'px';k.style.bottom=(145+J.jy)+'px';cam(J.x)}}
requestAnimationFrame(loop)}
function dropK(){J.fall=1;oops();$('#ks').classList.remove('wk');const k=$('#kl');k.classList.add('fall');k.style.bottom='-80px';$('#th').style.opacity=0;const p=mid($('#ks'));burst(p[0],p[1]+60);
later(()=>{J.l--;jh();if(J.l<=0)return lose();J.f++;J.x=J.g*(PW+GP)+30;J.jy=0;J.vy=0;J.ph=J.built[J.g]?'bridge':'walk';J.fall=0;k.classList.remove('fall');k.style.bottom='145px';$('#pan').innerHTML='';k.style.left=J.x+'px';cam(J.x)},1400)}
function ask(){if(J.ph!='ask')return;const f=pick(J.last),a=f[0],b=f[1];J.last=key(a,b);J.a=a;J.b=b;$('#th').style.opacity=1;
$('#pan').innerHTML=`<div class=card><div class=dots>${'⭐'.repeat(J.c)+'☆'.repeat(JK-J.c)} <small>🦘 ${J.ca%3}/3</small></div><div class=q>${a} × ${b} = <bdi>؟</bdi></div><div class=opts>${opts(a,b).map(v=>`<button class=opt onclick=ja(this,${v})>${v}</button>`).join('')}</div></div>`;say(`${a} ضرب ${b}`)}
function ja(el,v){if(!J||J.ph!='ask')return;const ok=v==J.a*J.b;document.querySelectorAll('.opt').forEach(o=>o.disabled=true);rec(J.a,J.b,ok);
if(ok){J.c++;J.ca++;good();clap(3);const p=mid(el);burst(p[0],p[1]);el.classList.add('ok');
if(J.ca%3==0){J.j++;jh();say('ربحت قفزة');later(()=>{if(J.ph=='ask')$('#pan').innerHTML=`<div class=card><div class=res>🦘</div><h2>ربحت قفزة! اقترب من الحافة واضغط 🦘</h2></div>`},500);later(J.c>=JK?help:ask,2200)}else later(J.c>=JK?help:ask,800)}
else{J.e++;oops();el.classList.add('no');document.querySelectorAll('.opt').forEach(o=>{if(+o.textContent==J.a*J.b)o.classList.add('ok')});later(ask,1500)}}
function jh(){$('#jh').innerHTML=`<button class=ic onclick=exitJ()>🏠</button><span class=st>🌉 ${J.g}/${JG}</span><span class=st>🦘 ${J.j}</span>`}
function loop(t){if(!J||!J.on||!$('#jv'))return;const dt=Math.min(.05,(t-(J.t||t))/1000);J.t=t;
const air=J.jy>0,d=J.ph=='help'?0:J.R-J.L,P=PW+GP,g=J.g,gx=g*P+PW;if(d)J.x=Math.max(8,J.x+d*(air?250:190)*dt);
let land=false;if(air){J.vy-=1300*dt;J.jy+=J.vy*dt;if(J.jy<=0){J.jy=0;J.vy=0;land=true}}
$('#ks').classList.toggle('wk',!!d&&!(J.jy>0));
if(!(J.jy>0)){let fx=J.x+29,ok=false,gi=-1;
for(let i=0;i<=JG;i++){if(fx>=i*P&&fx<=i*P+PW)ok=true;if(i<JG&&J.built[i]&&fx>=i*P+PW&&fx<=(i+1)*P)ok=true;if(i<JG&&fx>i*P+PW&&fx<(i+1)*P)gi=i}
if(!ok){J.x=(gi>=0?gi*P+PW:JG*P+PW)-35;fx=J.x+29;if(land){oops();say('حاول مرة أخرى')}}
if(J.ph=='walk'&&g<JG&&fx>=gx-90&&fx<gx){J.ph='ask';ask()}
if(g<JG&&fx>=(g+1)*P+30&&J.ph!='help'){J.g++;J.c=0;J.ph='walk';$('#hp').classList.remove('show');$('#th').style.opacity=0;$('#pan').innerHTML='';jh()}
if(J.g==JG&&J.ph=='walk'&&fx>=JG*P+PW-110)fin()}
const k=$('#kl');k.style.left=J.x+'px';k.style.bottom=(145+J.jy)+'px';cam(J.x);
requestAnimationFrame(loop)}
const journey0=journey;
journey=function(){journey0();$('#pan').innerHTML=`<div class=card><b>امشِ بالأسهم ◀ ▶ حتى حافة الجزيرة وأجب عن الأسئلة لتعبر، أو اربح قفزة 🦘 وتجاوز الفجوة</b></div>`};
const OB={1:['hill',70,'🌿'],2:['mount',160,'🏔️'],3:['hill',70,'🌿']},ST=[['g',0],['o',1],['g',1],['o',2],['g',2],['o',3],['g',3]],HO=[['🐘','الفيل فتح ممرًا'],['🦫','القندس حفر نفقًا'],['🐜','النمل حفر طريقًا'],['🐻','الدب أزاح الصخرة']];
function GH(fx){for(const i in OB){if(!J.cl[i]&&fx>i*(PW+GP)+120&&fx<i*(PW+GP)+206)return OB[i][1]}return 0}
function jump(){if(J&&J.on&&J.j<=0&&J.ph!='help'){toast('🦘 نفدت القفزات! اضغط «🦘 ➕» في الأعلى لتجمع قفزات');return}if(!J||!J.on||!J.gd||J.j<=0||J.ph=='help')return;J.j--;J.vy=600;J.jy+=1;tone(600,.2,'triangle',.2);tone(900,.2,'triangle',.2,.1);jh()}
function jh(){S.jp=J.j;save();$('#jh').innerHTML=`<button class=ic onclick=exitJ()>🏠</button><span class=st>🏔️ ${J.s}/${ST.length}</span><button class=st onclick="J.on=0;collect()" aria-label="اجمع قفزات">🦘 ${J.j} ➕</button><button class=ic onclick="J.on=0;shop()" aria-label="المتجر">🛍️</button><button class=ic onclick="J.on=0;settings()" aria-label="الإعدادات">⚙️</button>`}
function loop(t){if(!J||!J.on||!$('#jv'))return;const dt=Math.min(.05,(t-(J.t||t))/1000);J.t=t;const d=J.ph=='help'?0:J.R-J.L,P=PW+GP;
if(d)J.x=Math.max(8,J.x+d*(J.gd?190:250)*dt);let fx=J.x+29;
for(const i in OB){if(J.cl[i])continue;const o=OB[i],x0=i*P+130,x1=x0+70;if(J.jy<o[1]-2&&fx+22>x0&&fx-22<x1){J.x=(fx<(x0+x1)/2?x0-22:x1+22)-29;fx=J.x+29}}
const gh=GH(fx);let land=false;
if(J.jy>gh+.5||J.vy>0){J.vy-=1300*dt;J.jy+=J.vy*dt;if(J.jy<=gh&&J.vy<=0){J.jy=gh;J.vy=0;land=true}}else{J.jy=gh;J.vy=0}
J.gd=J.jy<=gh+.5&&J.vy<=0;
if(J.jy<=1){let ok=false,gi=-1;for(let i=0;i<=JG;i++){if(fx>=i*P&&fx<=i*P+PW)ok=true;if(i<JG&&J.built[i]&&fx>=i*P+PW&&fx<=(i+1)*P)ok=true;if(i<JG&&fx>i*P+PW&&fx<(i+1)*P)gi=i}
if(!ok){J.x=(gi>=0?gi*P+PW:JG*P+PW)-35;fx=J.x+29;if(land){oops();say('حاول مرة أخرى')}}}
const st=ST[J.s];
if(st&&J.gd){const i=st[1],e=st[0]=='g'?i*P+PW:i*P+130,a=st[0]=='g'?(i+1)*P+30:i*P+230;
if(J.ph=='walk'&&fx>=e-90&&fx<e){J.ph='ask';ask()}
if(fx>=a&&J.ph!='help'){J.s++;J.c=0;J.ph='walk';$('#hp').classList.remove('show');$('#th').style.opacity=0;$('#pan').innerHTML='';jh()}}
if(J.s==ST.length&&J.ph=='walk'&&J.gd&&fx>=JG*P+PW-110)fin();
$('#ks').classList.toggle('wk',!!d&&J.gd);const k=$('#kl');k.style.left=J.x+'px';k.style.bottom=(145+J.jy)+'px';cam(J.x);
requestAnimationFrame(loop)}
function help(){if(J.ph!='ask')return;J.ph='help';const P=PW+GP,st=ST[J.s],gap=st[0]=='g',i=st[1],L=gap?HP:HO,h=L[R(L.length)],e=$('#hp');$('#th').style.opacity=0;$('#pan').innerHTML=`<div class=card><div class=res>${h[0]}</div><h2>${h[1]}!</h2></div>`;say(h[1]);clap(10);
e.textContent=h[0];e.style.left=(gap?i*P+PW+GP/2-24:i*P+130-60)+'px';e.classList.add('show');
later(()=>{if(gap){$('#br'+i).classList.add('on');J.built[i]=1}else{$('#ob'+i).classList.add('tn');J.cl[i]=1}good();J.ph='bridge';$('#pan').innerHTML=`<div class=card><b>${gap?'اعبر الجسر':'اعبر الممر'} ▶</b></div>`;later(()=>{if(J.ph=='bridge')$('#pan').innerHTML=''},2500)},1400)}
const journey1=journey;
journey=function(){journey1();J.s=0;J.cl=[];J.gd=true;let h='';for(const i in OB){const o=OB[i];h+=`<div class='ob ${o[0]}' id=ob${i} style=left:${i*(PW+GP)+130}px;height:${o[1]+5}px>${o[2]}</div>`}
$('#wd').insertAdjacentHTML('beforeend',h);$('#stg').insertAdjacentHTML('afterbegin','<div class=far></div>');jh();
$('#pan').innerHTML=`<div class=card><b>امشِ بالأسهم ◀ ▶ وأجب عن الأسئلة لتفتح الطريق أمامك، واربح قفزات 🦘 لتقفز فوق الهضاب والفجوات</b></div>`};
