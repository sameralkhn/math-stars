// ===== نجوم الضرب — js/rooms.js: الغرف: المحادثة، الدعوات، الإشعارات، غرف التحدي، الشاشة المضاءة، الجرس، لفظ الأسماء، المزامنة =====
// ===== التواصل داخل الغرف: إيموجي ورسائل جاهزة + رسائل صوتية قصيرة =====
let DOCK=null;const dock=()=>{if(!DOCK){DOCK=document.createElement('div');DOCK.id='dock';new MutationObserver(dockPlace).observe(app,{childList:true})}dockPlace();return DOCK};
function dockPlace(){if(!DOCK)return;const sl=document.getElementById('dockslot');if(sl){if(DOCK.parentNode!==sl){sl.appendChild(DOCK);DOCK.classList.add('in')}}else if(DOCK.previousElementSibling!==app||!DOCK.isConnected){app.after(DOCK);DOCK.classList.remove('in')}}
let CHAT=null;const CHQ=['👏 أحسنت','😂','⏳ أسرع!','🤝 لعبة حلوة','😮 واو','🔥 ممتاز','😅 أوبس','🍀 حظًا موفقًا','💪 سأفوز!','❤️'];
const chatOK=()=>CFG.chat!==false&&!(ACL&&ACL.chat===false)&&(typeof canNet!='function'||canNet());
const voiceOK=()=>chatOK()&&CFG.voice!==false&&!(ACL&&ACL.voice===false)&&!!(navigator.mediaDevices&&window.MediaRecorder);
function chatOn(code,sel){if(!FB||!UID||!chatOK())return;if(CHAT&&CHAT.code==code)return;chatOff();const t0=Date.now()-60e3;
CHAT={code,sel,t0,seen:new Set(),mute:new Set(S.chmute||[]),open:0};const b=document.createElement('div');b.id='chatw';dock().appendChild(b);chatDraw();
CHAT.uns=FB.d.collection('chat').where('room','==',code).onSnapshot(q=>{if(!CHAT||CHAT.code!=code)return;q.docChanges().forEach(c=>{if(c.type!='added')return;const m={id:c.doc.id,...c.doc.data()};if(m.ts<CHAT.t0||CHAT.seen.has(m.id))return;CHAT.seen.add(m.id);chatShow(m)})},()=>{});
CHAT.iv=setInterval(()=>{if(CHAT&&!document.querySelector(CHAT.sel))return chatOff();const hd=!!document.querySelector('.kpbar,.ksheetw,.askw'),w=$('#chatw'),ib=$('#invb');if(w)w.style.visibility=hd?'hidden':'';if(ib)ib.style.visibility=hd?'hidden':''},400)}
function chatOff(){if(!CHAT)return;try{CHAT.uns&&CHAT.uns()}catch(e){}clearInterval(CHAT.iv);chatRecStop(1);const w=$('#chatw');if(w)w.remove();CHAT=null}
function chatDraw(){const w=$('#chatw');if(!w||!CHAT)return;const v=voiceOK();
w.innerHTML=`${CHAT.open?`<div class=chp>${CHQ.map((q,i)=>`<button onclick="chatSend('e',${i})">${q}</button>`).join('')}</div>`:''}<div class=chbar>${v?`<button class="chb chmic" onpointerdown="chatRec(event)" onpointerup="chatRecStop()" onpointerleave="chatRecStop()" oncontextmenu="return false">🎤</button>`:''}<button class="chb chbell" onclick="bellRing()" aria-label="تنبيه صاحب الدور">🔔</button><button class=chb onclick="CHAT.open=!CHAT.open;chatDraw()">${CHAT.open?'✖️':'💬'}</button></div>`}
async function chatSend(t,x){if(!CHAT||!chatOK())return;const now=Date.now();if(now-(CHAT.last||0)<1500)return toast('⏳ انتظر قليلًا');CHAT.last=now;
const d={room:CHAT.code,from:UID,n:kShort(S.cpme||NM()),t,ts:now};if(t=='e')d.e=CHQ[x];else if(t=='b'){d.tu=x.u||'';d.tn=x.n||''}else d.a=x;
if(t=='e'){CHAT.open=0;chatDraw()}try{await FB.d.collection('chat').add(d);chatClean()}catch(e){toast('⚠️ تعذّر الإرسال');console.warn(e)}}
async function chatClean(){try{const q=await FB.d.collection('chat').where('from','==',UID).get();q.docs.forEach(d=>{if(Date.now()-(d.data().ts||0)>3600e3)d.ref.delete().catch(()=>{})})}catch(e){}}
function chatShow(m){if(CHAT.mute.has(m.from)&&m.from!=UID)return;if(m.t=='b')return bellGot(m);const mine=m.from==UID,box=document.createElement('div');box.className='chm'+(mine?' me':'');
const nm=`<b>${esc(mine?'أنت':m.n||'لاعب')}</b>`;
if(m.t=='v'){box.innerHTML=`${nm}<button class=chplay>▶️ رسالة صوتية</button>${mine?'':`<button class=chmute title="كتم">🔇</button>`}`;const au=new Audio(m.a),pl=box.querySelector('.chplay');pl.onclick=()=>{au.currentTime=0;au.play().catch(()=>{});pl.textContent='🔊 يُشغَّل…'};au.onended=()=>pl.textContent='▶️ أعد التشغيل';if(!mine&&S.chauto!==0)au.play().then(()=>pl.textContent='🔊 يُشغَّل…').catch(()=>{})}
else box.innerHTML=`${nm}<span class=che>${esc(m.e||'')}</span>${mine?'':`<button class=chmute title="كتم">🔇</button>`}`;
const mt=box.querySelector('.chmute');if(mt)mt.onclick=()=>{CHAT.mute.add(m.from);S.chmute=[...CHAT.mute].slice(-20);save();box.remove();toast('🔇 كتمت '+(m.n||'اللاعب'))};
let st=$('#chst');if(!st){st=document.createElement('div');st.id='chst';document.body.appendChild(st)}st.appendChild(box);while(st.children.length>3)st.firstChild.remove();
if(!mine){tone(990,.06,'sine',.08);vib(30)}setTimeout(()=>{box.classList.add('out');setTimeout(()=>box.remove(),400)},mine?2500:m.t=='v'?14000:5000)}
async function chatRec(ev){ev.preventDefault();if(!CHAT||CHAT.rec)return;try{const s=await navigator.mediaDevices.getUserMedia({audio:true});if(!CHAT){s.getTracks().forEach(t=>t.stop());return}
const mt=['audio/webm;codecs=opus','audio/mp4','audio/webm'].find(t=>MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported(t))||'';const r=new MediaRecorder(s,mt?{mimeType:mt,audioBitsPerSecond:16000}:{audioBitsPerSecond:16000}),ch=[];
CHAT.rec={r,s,t0:Date.now(),ch};r.ondataavailable=e=>e.data.size&&ch.push(e.data);r.onstop=()=>{s.getTracks().forEach(t=>t.stop());const rec=CHAT&&CHAT.rec;if(CHAT)CHAT.rec=null;$('#chrec')&&$('#chrec').remove();
if(!rec||rec.cancel)return;if(Date.now()-rec.t0<600)return toast('🎤 اضغط مطولًا وتكلّم');const bl=new Blob(ch,{type:r.mimeType||'audio/webm'});if(bl.size>600e3)return toast('الرسالة طويلة');const fr=new FileReader();fr.onload=()=>chatSend('v',fr.result);fr.readAsDataURL(bl)};
r.start();const ind=document.createElement('div');ind.id='chrec';ind.innerHTML='🔴 يسجّل… اترك الزر للإرسال <i></i>';document.body.appendChild(ind);CHAT.rec.to=setTimeout(()=>chatRecStop(),8000)}
catch(e){toast('🎤 اسمح للبرنامج باستخدام المايكروفون من إعدادات المتصفح')}}
function chatRecStop(cancel){const R0=CHAT&&CHAT.rec;if(!R0)return;clearTimeout(R0.to);if(cancel)R0.cancel=1;try{R0.r.state!='inactive'&&R0.r.stop()}catch(e){}}
// ===== دعوة اللاعبين إلى غرفة: حضور + دعوة برنين =====
let INVU=null,PRT=0,INV=null,INVP=[];
const RTONES=[['🔔 كلاسيكي',[[988,.25,0],[1319,.3,.28],[988,.25,.7],[1319,.3,.98]]],['🎵 لحن مرح',[[784,.15,0],[988,.15,.16],[1175,.15,.32],[1568,.3,.48],[1175,.15,.9],[1568,.35,1.06]]],['📞 هاتف قديم',[...Array(12)].map((_,i)=>[i%2?1400:1100,.05,i*.06]).concat([...Array(12)].map((_,i)=>[i%2?1400:1100,.05,.9+i*.06]))],['🎶 جرس الباب',[[1319,.5,0],[1047,.7,.5]]],['⭐ نجوم',[[1568,.1,0],[2093,.1,.12],[2637,.2,.24],[2093,.1,.6],[2637,.25,.72]]],['🥁 قوي',[[523,.2,0],[523,.2,.25],[784,.4,.5],[523,.2,1],[784,.5,1.25]]]];
function rtPlay(rt){(RTONES[S.rtone|0]||RTONES[0])[1].forEach(([f,d,a])=>rt(f,d,a))}
function rtTry(i){S.rtone=i;save();try{AC=AC||new(window.AudioContext||webkitAudioContext)();if(AC.state=='suspended')AC.resume()}catch(e){}rtPlay((f,d,at)=>{try{const o=AC.createOscillator(),g=AC.createGain();o.frequency.value=f;g.gain.setValueAtTime(.001,AC.currentTime+at);g.gain.exponentialRampToValueAtTime(.35,AC.currentTime+at+.02);g.gain.exponentialRampToValueAtTime(.001,AC.currentTime+at+d);o.connect(g);g.connect(AC.destination);o.start(AC.currentTime+at);o.stop(AC.currentTime+at+d+.05)}catch(e){}});notes()}const INVK={k:['cardsHome','km','kcode','kn','kJoin','🃏 آخر ورقة'],t:['tarneeb','tm','tcode','tn','tJoin','♠️ الطرنيب'],x:['xo','xm','xcode','xn','xoJoin','❌ إكس أو'],f:['c4','c4m','c4code','c4n','c4Join','🔴 الأربعة تربح'],i:['idris','im','icode','inn','idJoin','🪨 إدريس'],c:['contest','cpm','cpcode','cpn1','cpJoin','🏆 تجميع الذهب'],w:['wchain','wcm','wcc','wcn','wcJoin','🔗 سلسلة الكلمات'],h:['chHome','chm','chcode','chn','chJoin','🏁 غرفة تحدٍّ']};
function presPing(){if(!FB||!UID||document.hidden||Date.now()-PRT<90e3)return;PRT=Date.now();FB.d.collection('presence').doc(UID).set({n:(S.nm||'').trim()||'لاعب',ts:Date.now(),v:VER,nt:'Notification'in window?Notification.permission:'na'}).catch(()=>{})}
setInterval(presPing,30e3);document.addEventListener('visibilitychange',()=>{if(!document.hidden){PRT=0;presPing()}});
// ----- إشعارات فورية حتى والبرنامج مغلق (FCM + Cloudflare Worker) -----
let PUSHOK=0;const VAPID0='BOKOR-z9UG_hpnk64J_25v2t55tmnxFl77zslloICksqc2Qjcoztu9QSg_J6ZMP4b56z6SgkYXAJ8gRJLE4MsgQ',PUSH0='https://math-stars-push.eng-samralkhn.workers.dev';const pVap=()=>CFG.vapid||VAPID0,pUrl=()=>CFG.pushUrl||PUSH0;
async function pushReg(force){if(NAT){natTok();return}try{if(!UID||!('Notification'in window)||Notification.permission!='granted'||!window.firebase||!firebase.messaging)return;if(PUSHOK&&!force)return;PUSHOK=1;
if(firebase.messaging.isSupported&&!(await firebase.messaging.isSupported()))return;const reg=await navigator.serviceWorker.ready;const t=await firebase.messaging().getToken({vapidKey:pVap(),serviceWorkerRegistration:reg});
if(t&&t!==S.ptok){await FB.d.collection('pushtokens').doc(UID).set({t,ts:Date.now(),v:VER});S.ptok=t;save()}}catch(e){PUSHOK=0;console.warn('push',e)}}
async function pushSend(inv,u){try{const it=await firebase.auth().currentUser.getIdToken();const r=await fetch(pUrl(),{method:'POST',headers:{Authorization:'Bearer '+it,'Content-Type':'application/json'},body:JSON.stringify({inv})});const j=await r.json();const t=$('#ist_'+u);
if(t&&/بانتظار/.test(t.textContent))t.textContent=j.ok?'📲 أُرسل إشعار إلى جواله':j.reason=='no-token'?'⚠️ لم يفعّل التنبيهات — لن يصله إشعار والبرنامج مغلق':'⚠️ تعذّر إرسال الإشعار: '+String(j.error||(j.fcm&&j.fcm.error&&(j.fcm.error.status+' '+j.fcm.error.message))||r.status).slice(0,140)}catch(e){console.warn(e);const t=$('#ist_'+u);if(t)t.textContent='⚠️ تعذّر الاتصال بخادم الإشعارات: '+String(e.message||e).slice(0,80)}}
function qrM(txt){const b=[...new TextEncoder().encode(txt)],T=[0,[10,1,16],[16,1,28],[26,1,44],[18,2,32],[24,2,43],[16,4,27]];let V=1;while(V<6&&b.length+2>T[V][1]*T[V][2])V++;const[EC,NB,DB]=T[V],DC=NB*DB,N=17+4*V;
const E=[],L=[];for(let i=0,x=1;i<255;i++){E[i]=x;L[x]=i;x<<=1;if(x&256)x^=285}for(let i=255;i<512;i++)E[i]=E[i-255];const mu=(a,c)=>a&&c?E[L[a]+L[c]]:0;
let g=[1];for(let i=0;i<EC;i++){const n=Array(g.length+1).fill(0);g.forEach((c,j)=>{n[j]^=c;n[j+1]^=mu(c,E[i])});g=n}
const rs=d=>{const r=d.concat(Array(EC).fill(0));for(let i=0;i<d.length;i++){const c=r[i];if(c)for(let j=0;j<g.length;j++)r[i+j]^=mu(g[j],c)}return r.slice(d.length)};
let s='0100'+b.length.toString(2).padStart(8,'0')+b.map(c=>c.toString(2).padStart(8,'0')).join('');s+='0'.repeat(Math.min(4,DC*8-s.length));s+='0'.repeat((8-s.length%8)%8);
const d=[];for(let i=0;i<s.length;i+=8)d.push(parseInt(s.substr(i,8),2));for(let i=0;d.length<DC;i++)d.push(i%2?17:236);
const bl=[],ec=[];for(let i=0;i<NB;i++){const x=d.slice(i*DB,(i+1)*DB);bl.push(x);ec.push(rs(x))}const cw=[];for(let i=0;i<DB;i++)bl.forEach(x=>cw.push(x[i]));for(let i=0;i<EC;i++)ec.forEach(x=>cw.push(x[i]));
const M=[...Array(N)].map(()=>Array(N).fill(null));const fp=(r,c)=>{for(let i=-1;i<8;i++)for(let j=-1;j<8;j++)if(r+i>=0&&r+i<N&&c+j>=0&&c+j<N)M[r+i][c+j]=i>=0&&i<=6&&j>=0&&j<=6&&(i==0||i==6||j==0||j==6||(i>=2&&i<=4&&j>=2&&j<=4))};fp(0,0);fp(0,N-7);fp(N-7,0);
for(let i=8;i<N-8;i++)M[6][i]=M[i][6]=i%2==0;if(V>1){const a=N-7;for(let i=-2;i<3;i++)for(let j=-2;j<3;j++)M[a+i][a+j]=Math.max(Math.abs(i),Math.abs(j))!=1}M[N-8][8]=true;
const R=M.map(r=>r.map(v=>v!==null));for(let i=0;i<9;i++){R[8][i]=R[i][8]=true}for(let i=0;i<8;i++){R[8][N-1-i]=R[N-1-i][8]=true}
const bits=cw.map(c=>c.toString(2).padStart(8,'0')).join('');let k=0,up=1;for(let c=N-1;c>0;c-=2){if(c==6)c--;for(let t=0;t<N;t++){const r=up?N-1-t:t;for(const cc of[c,c-1])if(!R[r][cc]){M[r][cc]=bits[k]=='1';k++}}up=!up}
const MF=[(r,c)=>(r+c)%2==0,(r,c)=>r%2==0,(r,c)=>c%3==0,(r,c)=>(r+c)%3==0,(r,c)=>((r>>1)+((c/3)|0))%2==0,(r,c)=>(r*c)%2+(r*c)%3==0,(r,c)=>((r*c)%2+(r*c)%3)%2==0,(r,c)=>((r+c)%2+(r*c)%3)%2==0];
const fm=m=>{const dd=m;let v=dd<<10;for(let i=14;i>9;i--)if(v>>i&1)v^=1335<<(i-10);return((dd<<10)|v)^21522};
const bd=m=>{const G=M.map((row,r)=>row.map((v,c)=>R[r][c]?!!v:(!!v)!==MF[m](r,c)));const f=fm(m),B=i=>!!(f>>i&1);for(let i=0;i<6;i++)G[i][8]=B(i);G[7][8]=B(6);G[8][8]=B(7);G[8][7]=B(8);for(let i=9;i<15;i++)G[8][14-i]=B(i);for(let i=0;i<8;i++)G[8][N-1-i]=B(i);for(let i=8;i<15;i++)G[N-15+i][8]=B(i);G[N-8][8]=true;return G};
const pen=G=>{let p=0;const ln=l=>{let r=1;for(let i=1;i<N;i++){if(l[i]==l[i-1])r++;else{if(r>=5)p+=r-2;r=1}}if(r>=5)p+=r-2};G.forEach(ln);for(let c=0;c<N;c++)ln(G.map(r=>r[c]));for(let r=0;r<N-1;r++)for(let c=0;c<N-1;c++)if(G[r][c]==G[r+1][c]&&G[r][c]==G[r][c+1]&&G[r][c]==G[r+1][c+1])p+=3;let dk=0;G.forEach(r=>r.forEach(v=>dk+=v));return p+Math.abs(Math.floor(dk*20/(N*N))-10)*10};
let best=0,bp=1e9;for(let m=0;m<8;m++){const p=pen(bd(m));if(p<bp){bp=p;best=m}}return bd(best)}
function qrSvg(txt,col){const G=qrM(txt),N=G.length,q=4,S=N+2*q;let p='';G.forEach((r,y)=>r.forEach((v,x)=>{if(v)p+=`M${x+q},${y+q}h1v1h-1z`}));return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${S} ${S}" shape-rendering="crispEdges" style="width:100%;height:auto;display:block;border-radius:12px"><rect width="${S}" height="${S}" fill="#fff"/><path d="${p}" fill="${col||'#1b2a5c'}"/></svg>`}
const APPURL='https://sameralkhn.github.io/math-stars/';
function shSheet(t,sub,url,msg){const w=document.createElement('div');w.className='ksheetw';const wa='https://wa.me/?text='+encodeURIComponent(msg+'\n'+url);
w.innerHTML=`<div class=ksheet style="padding:14px;overflow:auto;text-align:center"><h3 style="margin:0 0 4px">${t}</h3><p class=sm style="margin:0 0 10px">${sub}</p><div style="max-width:240px;margin:0 auto 10px;padding:8px;background:#fff;border-radius:16px;box-shadow:0 2px 10px #0002">${qrSvg(url)}</div><p class=sm dir=ltr style="word-break:break-all;margin:0 0 10px;opacity:.75">${esc(url)}</p><a class=big href="${wa}" target=_blank rel=noopener style="display:block;background:#25d366;text-decoration:none;color:#fff">🟢 أرسل عبر واتساب</a>${navigator.share?`<button class=big id=shnat style="background:#3b7ddd">📤 مشاركة…</button>`:''}<button class=big id=shcp style="background:#8a63d2">📋 نسخ الرابط</button><button class=big style="background:#5b6b8c" onclick="this.closest('.ksheetw').remove()">إغلاق</button></div>`;
w.style.zIndex=85;w.onclick=e=>{if(e.target==w)w.remove()};document.body.appendChild(w);requestAnimationFrame(()=>w.classList.add('show'));
const n=w.querySelector('#shnat');if(n)n.onclick=()=>navigator.share({title:'نجوم الضرب',text:msg,url}).catch(()=>{});
w.querySelector('#shcp').onclick=async()=>{try{await navigator.clipboard.writeText(url);toast('✅ نُسخ الرابط')}catch(e){prompt('انسخ الرابط:',url)}}}
function shareApp(){shSheet('📲 افتح البرنامج على جهاز آخر','امسح الباركود بكاميرا الجهاز الآخر، أو أرسل الرابط.',APPURL,'⭐ تعال العب «نجوم الضرب» وتعلّم جدول الضرب:')}
function roomShare(){if(!INV)return;const K=INVK[INV.k]||[],u=APPURL+'?join='+INV.k+'&code='+encodeURIComponent(INV.code);shSheet('🔗 شارك الغرفة <bdi>'+esc(INV.code)+'</bdi>','من يمسح الباركود أو يفتح الرابط يدخل الغرفة مباشرة'+(K[5]?' — '+K[5]:'')+'.',u,'🎮 تعال العب معي '+(K[5]||'')+' في «نجوم الضرب» — رقم الغرفة '+INV.code+':')}

// ===== 🏁 غرف التحدي: أي لعبة فردية يلعبها عدة لاعبين في نفس الوقت =====
let CR=null;
const CHX=['contest','cards','cardsHome','tarneeb','xo','c4','idris','wchain'];
const chGames=()=>GSEC.flatMap(x=>x[3]).filter(g=>!CHX.includes(g[0])).concat(GHID.map(g=>[g[0],g[1],g[2],'']));
function chHome(){clr();const L=chGames();if(!S.chg||!L.some(g=>g[0]==S.chg))S.chg=L[0][0];
shell('غرف التحدي 🏁',`<div class="card kintro"><div style="font-size:46px">🏁</div><p class=sm>أنشئ غرفة واختر أي لعبة، وادعُ أصدقاءك. يلعب الجميع نفس اللعبة في نفس الوقت، كلٌّ من جهازه، ثم تظهر النتائج: الأكثر نجومًا ثم الأسرع يفوز 🏆</p>
${!FB?`<p>☁️ تحتاج فتح اللعبة من رابطها على الإنترنت.</p>`:!UID?`<p>👤 سجّل الدخول أولًا.</p><button class=big onclick=acc()>👤 تسجيل الدخول</button>`:`<label class=cplb for=chn>✏️ اسمك</label><input id=chn class=nm maxlength=20 value="${esc(S.cpme||S.nm||'')}" placeholder="اكتب اسمك">
<label class=cplb>🎮 اختر اللعبة</label><div class=chgl>${L.map(([f,e,n])=>`<button class="chgb${S.chg==f?' on':''}" onclick="S.chg='${f}';save();document.querySelectorAll('.chgb').forEach(b=>b.classList.remove('on'));this.classList.add('on')"><i>${e}</i>${n}</button>`).join('')}</div>
<button class=big onclick=chCreate()>🏠 أنشئ غرفة</button><h3>أو انضم</h3><input id=chcode class=nm inputmode=numeric maxlength=3 placeholder="رقم الغرفة (مثل 50)" dir=ltr><button class=big style="background:#18a999" onclick=chJoin()>🔑 انضمام</button>`}</div>`)}
const chName=()=>(($('#chn')||{}).value||'').trim();
async function chCreate(){if(!netOK())return;const n=chName();if(!n)return toast('✏️ اكتب اسمك أولًا');S.cpme=n;save();
try{const code=await tFreeCode();await roomRef(code).set({kind:'ch',host:UID,g:S.chg,state:'wait',rd:0,res:{},ts:Date.now(),names:{[UID]:n},jn:[UID]});chRoom(code)}catch(e){netErr(e)}}
async function chJoin(){if(!netOK())return;const code=(($('#chcode')||{}).value||'').replace(/\D/g,''),n=chName();if(!n)return toast('✏️ اكتب اسمك أولًا');if(code.length<2)return toast('اكتب رقم الغرفة');S.cpme=n;save();
try{const ref=roomRef(code),d=await ref.get();if(!d.exists||d.data().kind!='ch')return toast('لا توجد غرفة تحدٍّ بهذا الرقم');
if((d.data().jn||[]).length>=12&&!d.data().jn.includes(UID))return toast('الغرفة ممتلئة');
await ref.update({jn:firebase.firestore.FieldValue.arrayUnion(UID),['names.'+UID]:n,ts:Date.now()});chRoom(code)}catch(e){netErr(e)}}
function chOff(){if(CR){CR.uns&&CR.uns();CR=null}}
function chRoom(code){chOff();const g=CR={code,s:null,rd:null,play:false,sent:0,t0:0};chLobby();
g.uns=roomRef(code).onSnapshot(d=>{if(CR!==g)return;if(!d.exists){toast('أُغلقت الغرفة');return chOff()}
const s=d.data();g.s=s;if(!(s.jn||[]).includes(UID)){toast('لم تعد في هذه الغرفة');return chOff()}
if(g.rd===null)g.rd=s.state=='play'?s.rd:-1;
if(s.state=='play'&&s.rd!==g.rd){g.rd=s.rd;g.sent=0;g.play=true;g.t0=Date.now();kPop(`🏁 <b>انطلق!</b> <small>${esc(gName(s.g))} — الجولة ${s.rd}</small>`,'turn',1800);setTimeout(async()=>{await gEnter(s.g);if($('#chx'))g.play=false},700);return}
if($('#chx'))chRender();else if($('#chres'))$('#chres').innerHTML=chBoard(s);
else if(!g.play){chOff()}},netErr)}
function chLobby(){if(!CR)return;shell('غرفة التحدي 🏁',`<div id=chx><div class="card cpt"><p class=sm>رقم الغرفة — أخبر به أصدقاءك:</p><div class=cpcode dir=ltr>${CR.code}</div><p>⏳ جارٍ الاتصال…</p></div></div>`);invOn('h',CR.code,'#chx');chatOn('h'+CR.code,'#chx');if(CR.s)chRender()}
function chBoard(s){const rd=s.rd,J=s.jn||[],res=s.res||{};const P=J.map(u=>({u,n:(s.names||{})[u]||'لاعب',r:res[u]&&res[u].rd==rd?res[u]:null}));
const done=P.filter(p=>p.r).sort((a,b)=>b.r.n-a.r.n||a.r.t-b.r.t),wait=P.filter(p=>!p.r),all=!wait.length&&done.length;
if(!rd)return`<p class=sm>لم تبدأ أي جولة بعد.</p>`;
return`<h3 style="margin:6px 0">${all?'🏆 النتائج النهائية':'⏱️ النتائج حتى الآن'} — الجولة ${rd}</h3><div class=chbd>${done.map((p,i)=>`<div class="chrw${p.u==UID?' me':''}"><b>${all&&i==0?'🥇':all&&i==1?'🥈':all&&i==2?'🥉':i+1}</b><span>${esc(p.n)}</span><em>${'⭐'.repeat(p.r.n)||'—'}</em><small dir=ltr>${p.r.t}s</small></div>`).join('')}${wait.map(p=>`<div class="chrw chwt${p.u==UID?' me':''}"><b>⏳</b><span>${esc(p.n)}</span><em>يلعب…</em><small></small></div>`).join('')}</div>`}
function chRender(){const s=CR&&CR.s,x=$('#chx');if(!s||!x)return;const host=s.host==UID,L=chGames(),N=s.names||{};
x.innerHTML=`<div class="card cpt"><p class=sm>رقم الغرفة — أخبر به أصدقاءك:</p><div class=cpcode dir=ltr>${CR.code}</div>
<p style="font-size:20px;margin:6px 0">🎮 <b>${esc(gName(s.g))}</b></p>
${host&&s.state!='play'?`<select class=nm onchange="chSet(this.value)">${L.map(([f,e,n])=>`<option value=${f}${f==s.g?' selected':''}>${e} ${n}</option>`).join('')}</select>`:''}
<h3>👥 اللاعبون (${(s.jn||[]).length})</h3><div class=cppl>${(s.jn||[]).map(u=>`<span>${esc(N[u]||'لاعب')}${u==s.host?' 👑':''}</span>`).join('')}</div>
${s.rd?chBoard(s):''}
${host?(s.state=='play'?`<button class=big style="background:#e8579a" onclick=chStop()>⏹️ إنهاء الجولة</button>`:`<button class=big onclick=chStart()>▶️ ابدأ ${s.rd?'جولة جديدة':'التحدي'}</button>`):`<p class=sm>${s.state=='play'?'⏳ الجولة جارية…':'⏳ بانتظار المضيف ليبدأ…'}</p>`}
${s.state=='play'&&!CR.sent&&(CR.rd!==s.rd||!CR.play)?`<button class=big style="background:#18a999" onclick="CR.rd=-2;chRe()">🎮 العب الجولة الآن</button>`:''}</div>`}
function chRe(){const s=CR.s;CR.rd=s.rd;CR.sent=0;CR.play=true;CR.t0=Date.now();gEnter(s.g).then(()=>{if($('#chx'))CR.play=false})}
function chSet(f){roomRef(CR.code).update({g:f,ts:Date.now()}).catch(netErr)}
function chStart(){const s=CR.s;roomRef(CR.code).update({state:'play',rd:(s.rd||0)+1,res:{},ts:Date.now()}).catch(netErr)}
function chStop(){roomRef(CR.code).update({state:'wait',ts:Date.now()}).catch(netErr)}
function chRes(n){const g=CR;if(!g||!g.play||g.sent)return;g.sent=1;g.play=false;const t=Math.round((Date.now()-g.t0)/1000);
roomRef(g.code).update({['res.'+UID]:{n:n|0,t,rd:g.rd},ts:Date.now()}).catch(netErr);setTimeout(()=>{if(CR===g)chSheet()},1600)}
function chSheet(){if(!CR||!CR.s||$('#chres'))return;const w=document.createElement('div');w.className='ksheetw';w.innerHTML=`<div class=ksheet style="padding:14px;overflow:auto"><div id=chres>${chBoard(CR.s)}</div><button class=big onclick="this.closest('.ksheetw').remove();chLobby()">🏠 العودة للغرفة <bdi>${esc(CR.code)}</bdi></button><button class=big style="background:#5b6b8c" onclick="this.closest('.ksheetw').remove()">إغلاق</button></div>`;w.style.zIndex=80;w.onclick=e=>{if(e.target==w)w.remove()};document.body.appendChild(w);requestAnimationFrame(()=>w.classList.add('show'))}
function joinFromUrl(){const q=new URLSearchParams(location.search),k=q.get('join'),c=q.get('code');if(!k||!c||!UID)return;history.replaceState(null,'',location.pathname);setTimeout(()=>invJoin(k,c),600)}
if(navigator.serviceWorker)navigator.serviceWorker.addEventListener('message',e=>{const j=e.data&&e.data.join;if(j&&INVK[j.k]){const w=$('#invc');if(w)w.remove();invJoin(j.k,j.code)}});
function invWatch(){if(INVU){INVU();INVU=null}if(!UID)return;joinFromUrl();pushReg();PRT=0;presPing();INVU=FB.d.collection('invites').where('to','==',UID).onSnapshot(q=>{q.docChanges().forEach(c=>{if(c.type!='added')return;const v={id:c.doc.id,ref:c.doc.ref,...c.doc.data()};if(Date.now()-v.ts>15*60e3){c.doc.ref.delete().catch(()=>{});return}c.doc.ref.update({seen:Date.now()}).catch(()=>{});INVP=INVP.filter(x=>x.id!=v.id).concat(v);invRing(v)})},e=>{console.warn(e);toast('⚠️ تعذّر استقبال الدعوات: '+(e.code||e.message||''))})}
function invRing(v){const K=INVK[v.k];if(!K)return v.ref.delete().catch(()=>{});if($('#invc'))return setTimeout(()=>invRing(v),3000);if(!INVP.some(x=>x.id==v.id))return;const w=document.createElement('div');w.id='invc';w.className='askw show';
w.innerHTML=`<div class="askc invcard"><div class=invav>${esc(((v.n||'?').trim()[0]||'?'))}</div><h3>${esc(v.n||'لاعب')} يدعوك!</h3><p>للعب <b>${K[5]}</b><br><small>رقم الغرفة: <bdi>${esc(v.code)}</bdi></small></p><div class=askb><button class=asky>✅ انضم الآن</button><button class=askn>لاحقًا</button></div></div>`;document.body.appendChild(w);
let n=0;const rt=(f,d,at)=>{try{AC=AC||new(window.AudioContext||webkitAudioContext)();if(AC.state=='suspended')AC.resume();const o=AC.createOscillator(),g=AC.createGain();o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(.001,AC.currentTime+at);g.gain.exponentialRampToValueAtTime(.35,AC.currentTime+at+.02);g.gain.exponentialRampToValueAtTime(.001,AC.currentTime+at+d);o.connect(g);g.connect(AC.destination);o.start(AC.currentTime+at);o.stop(AC.currentTime+at+d+.05)}catch(e){}};
const ring=()=>{if(!$('#invc'))return;rtPlay(rt);try{navigator.vibrate&&navigator.vibrate([400,200,400])}catch(e){}if(++n<20)w._t=setTimeout(ring,2200);else end()};ring();
const unl=()=>{if(AC&&AC.state=='suspended')AC.resume();rt(988,.2,0)};document.addEventListener('pointerdown',unl,{once:true});ntDevice('📣 '+(v.n||'لاعب')+' يدعوك للعب',K[5]+' — غرفة '+v.code,1);
const end=()=>{clearTimeout(w._t);w.remove();document.removeEventListener('pointerdown',unl);INVP=INVP.filter(x=>x.id!=v.id);v.ref.delete().catch(()=>{})};w.querySelector('.askn').onclick=end;w.querySelector('.asky').onclick=()=>{end();invJoin(v.k,v.code)}}
async function invJoin(k,code){const K=INVK[k];S[K[1]]='net';save();if(typeof gEnter=='function')await gEnter(K[0]);else window[K[0]]();setTimeout(()=>{const c=$('#'+K[2]),n=$('#'+K[3]);if(!c)return toast('افتح اللعبة وادخل رقم الغرفة '+code);c.value=code;if(n&&!n.value.trim())n.value=(S.cpme||S.nm||'').trim();window[K[4]]()},350)}


// 💡 إبقاء الشاشة مضاءة ما دام البرنامج مفتوحًا (افتراضيًا)
let WAKE=null;
async function wakeOn(){if(S.awake===false||document.hidden)return;try{if('wakeLock' in navigator){if(WAKE&&!WAKE.released)return;WAKE=await navigator.wakeLock.request('screen');WAKE.addEventListener('release',()=>{WAKE=null});return}}catch(e){}}
function wakeOff(){try{WAKE&&WAKE.release()}catch(e){}WAKE=null;}
function wakeSet(v){S.awake=v;save();if(v){wakeOn();toast('💡 ستبقى الشاشة مضاءة')}else{wakeOff();toast('🌙 تُقفل الشاشة حسب إعداد الجهاز')}acc()}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)wakeOn()});['pointerdown','keydown'].forEach(e=>addEventListener(e,()=>{if(S.awake!==false&&!WAKE)wakeOn()},{passive:true}));
setTimeout(wakeOn,800);

// 🔔 جرس التنبيه: يُسمع عند كل اللاعبين وينبّه صاحب الدور، ويلفظ اسمه
function turnWho(){try{
if(KG&&KG.mode=='net'&&KG.st&&!KG.st.winner){const st=KG.st,u=st.order[st.turn];return{u,n:st.names[u]}}
if(TG&&TG.st&&TG.mode=='net'){const st=TG.st,u=st.order[st.turn];if(u)return{u,n:(st.names||{})[u]}}
const two=(g,nm)=>{if(!g||g.mode!='net'||!g.st)return null;const t=g.st.turn;return{u:t==g.me?UID:'',n:nm[t]}};
return two(C4,C4&&C4.st?C4.st.names:{})||two(XO,XO&&XO.st?XO.st.names:{})||two(IG,IG?IG.names||{}:{})||{u:'',n:''}}catch(e){return{u:'',n:''}}}
let BELLT=0;

// 🗣️ تجهيز الاسم للّفظ: حذف الرموز، وتحويل الأسماء المكتوبة بالإنجليزية إلى لفظ عربي
const ARN={hanan:'حنان',hana:'هناء',hanaa:'هناء',sara:'سارة',sarah:'سارة',reem:'ريم',rim:'ريم',noor:'نور',nour:'نور',nur:'نور',lama:'لمى',rawan:'روان',lina:'لينا',leena:'لينا',lana:'لانا',rana:'رنا',mona:'منى',muna:'منى',maha:'مها',huda:'هدى',hoda:'هدى',dana:'دانة',jana:'جنى',tala:'تالا',aya:'آية',ayah:'آية',layla:'ليلى',laila:'ليلى',leila:'ليلى',nora:'نورة',noura:'نورة',fatima:'فاطمة',fatma:'فاطمة',aisha:'عائشة',maryam:'مريم',mariam:'مريم',zainab:'زينب',zeinab:'زينب',asma:'أسماء',amal:'أمل',ghada:'غادة',hala:'هالة',dalia:'داليا',salma:'سلمى',rahaf:'رهف',raghad:'رغد',shahad:'شهد',joud:'جود',jood:'جود',lojain:'لجين',lujain:'لجين',razan:'رزان',haya:'هيا',wafa:'وفاء',samira:'سميرة',yasmin:'ياسمين',yasmeen:'ياسمين',jumana:'جمانة',ghala:'غلا',mais:'ميس',
mohammed:'محمد',mohammad:'محمد',muhammad:'محمد',mohamed:'محمد',mohamad:'محمد',ahmed:'أحمد',ahmad:'أحمد',ali:'علي',omar:'عمر',umar:'عمر',samer:'سامر',sameer:'سمير',samir:'سمير',khaled:'خالد',khalid:'خالد',yousef:'يوسف',youssef:'يوسف',yusuf:'يوسف',joseph:'يوسف',abdullah:'عبدالله',abdallah:'عبدالله',ibrahim:'إبراهيم',hassan:'حسن',hasan:'حسن',hussein:'حسين',husein:'حسين',hussain:'حسين',mahmoud:'محمود',mahmood:'محمود',mustafa:'مصطفى',mostafa:'مصطفى',tariq:'طارق',tarek:'طارق',zaid:'زيد',zayd:'زيد',hamza:'حمزة',fahad:'فهد',fahd:'فهد',faisal:'فيصل',saad:'سعد',saud:'سعود',sultan:'سلطان',nasser:'ناصر',naser:'ناصر',yasser:'ياسر',yaser:'ياسر',majed:'ماجد',majid:'ماجد',bader:'بدر',badr:'بدر',salem:'سالم',saleh:'صالح',saleem:'سليم',salim:'سليم',adam:'آدم',adel:'عادل',adil:'عادل',amer:'عامر',ammar:'عمار',anas:'أنس',osama:'أسامة',usama:'أسامة',karim:'كريم',kareem:'كريم',rami:'رامي',ramy:'رامي',hadi:'هادي',fadi:'فادي',nabil:'نبيل',walid:'وليد',waleed:'وليد',hani:'هاني',hany:'هاني',ziad:'زياد',ziyad:'زياد',moaz:'معاذ',muath:'معاذ',mazen:'مازن',ayman:'أيمن',ayham:'أيهم',bassam:'بسام',jamal:'جمال',kamal:'كمال',mohsen:'محسن',mahasen:'محاسن',mahasin:'محاسن',raghda:'رغدة',raghdah:'رغدة',robi:'روبي',wissam:'وسام',wesam:'وسام',nizar:'نزار',kinda:'كندة',rayan:'ريان',farah:'فرح',sewar:'سوار',siwar:'سوار',taym:'تيم',tim:'تيم',elias:'إلياس',ilyas:'إلياس',yamen:'يامن',yaman:'يامن',jad:'جاد',ward:'ورد',rital:'ريتال',lamar:'لمار',lamees:'لميس',lamis:'لميس',mira:'ميرا',maya:'مايا',masa:'ماسة',talia:'تاليا',batool:'بتول',batoul:'بتول',bushra:'بشرى',ghazal:'غزل',kenan:'كنان',tamim:'تميم',tameem:'تميم',areej:'أريج',arij:'أريج',sana:'سناء',lulu:'لولو',jamila:'جميلة',nadia:'نادية',nadya:'نادية',rania:'رانيا',hiba:'هبة',heba:'هبة',ola:'علا',sama:'سما',joury:'جوري',jori:'جوري',dima:'ديما',rima:'ريما',reema:'ريما',bilal:'بلال',nawaf:'نواف',turki:'تركي',abdulrahman:'عبدالرحمن',abdulaziz:'عبدالعزيز',abdulla:'عبدالله',mansour:'منصور',hatem:'حاتم',ehab:'إيهاب',ihab:'إيهاب',iyad:'إياد',eyad:'إياد',taaloob:'ثعلوب'};
function arTr(w){const lo=w.toLowerCase();if(ARN[lo])return ARN[lo];let t=lo.replace(/([^aeiou])\1+/g,'$1');
const D=[['sh','ش'],['kh','خ'],['gh','غ'],['th','ث'],['dh','ذ'],['ch','تش'],['ph','ف'],['ou','و'],['oo','و'],['ee','ي'],['ei','ي'],['ai','اي'],['ay','اي'],['aa','ا']],C={b:'ب',t:'ت',j:'ج',d:'د',r:'ر',z:'ز',s:'س',f:'ف',q:'ق',k:'ك',l:'ل',m:'م',n:'ن',h:'ه',w:'و',y:'ي',g:'ج',v:'ف',p:'ب',c:'ك',x:'كس'};
let o='';for(let i=0;i<t.length;){const d=D.find(([a])=>t.startsWith(a,i));if(d){o+=(i==0&&/^[aeiou]/.test(d[0])?'أ':'')+d[1];i+=d[0].length;continue}const ch=t[i],last=i==t.length-1;
if('aeiou'.includes(ch)){if(i==0)o+=ch=='a'?'أ':ch=='o'||ch=='u'?'أو':'إ';else if(ch=='a')o+=last?'ا':'';else if(ch=='e')o+=last?'ي':'';else if(ch=='i')o+='ي';else if(ch=='u')o+=last?'و':'';else o+='و'}else o+=C[ch]||'';i++}return o||w}
function spName(n){n=String(n||'').replace(/[^\p{L}\s]/gu,' ').replace(/\s+/g,' ').trim();return n.replace(/[A-Za-z]+/g,arTr)}
function sayTurn(n){n=spName(n||S.cpme||S.nm||'');if(S.tts===false||!n)return say('دورك');setTimeout(()=>say('دورك يا '+n),250)}
function bellRing(){if(!CHAT)return;if(Date.now()-BELLT<6000)return toast('⏳ انتظر قليلًا قبل التنبيه مرة أخرى');const w=turnWho();
if(w.u&&w.u===UID)return toast('🎯 الدور عندك أنت!');BELLT=Date.now();CHAT.last=0;chatSend('b',w);speakPrime()}
function bellSnd(){[0,.32,.9,1.22].forEach((t,i)=>tone(i%2?988:1319,.28,'triangle',.18,t))}
function bellGot(m){const mine=m.from==UID,me=m.tu?m.tu===UID:!mine,tn=me?'أنت':(m.tn||'');bellSnd();
const box=document.createElement('div');box.className='chm'+(mine?' me':'');box.innerHTML=`<b>${esc(mine?'أنت':m.n||'لاعب')}</b><span class=che>🔔 ${me?'نبّهك: دورك!':tn?'نبّه '+esc(tn):'تنبيه!'}</span>`;
let st=$('#chst');if(!st){st=document.createElement('div');st.id='chst';document.body.appendChild(st)}st.appendChild(box);while(st.children.length>3)st.firstChild.remove();setTimeout(()=>{box.classList.add('out');setTimeout(()=>box.remove(),400)},4000);
if(me){vib([200,100,200,100,300]);kPop(`<div class=kpbig style="animation:bellsh .5s 3">🔔</div><div><b>دورك${m.tn?' يا '+esc(kShort(m.tn)):''}!</b><br><small>${esc(m.n||'لاعب')} ينبّهك</small></div>`,'turn',3500)}
if(m.tn&&S.tts!==false)setTimeout(()=>speak(`${me?'يا ':''}${spName(m.tn)}، دورك!`),900)}
let ARV=null;
function speak(t){try{const ss=window.speechSynthesis;if(!ss||!S.sound)return;const u=new SpeechSynthesisUtterance(t);u.lang='ar-SA';u.rate=.95;u.pitch=1.05;
const vs=ss.getVoices();ARV=ARV||vs.find(v=>/^ar/i.test(v.lang));if(ARV)u.voice=ARV;ss.cancel();ss.speak(u)}catch(e){}}
let SPP=0;function speakPrime(){if(SPP)return;SPP=1;try{const u=new SpeechSynthesisUtterance(' ');u.volume=0;speechSynthesis.speak(u)}catch(e){}}
addEventListener('pointerdown',speakPrime,{once:true,passive:true});try{speechSynthesis.onvoiceschanged=()=>{ARV=null}}catch(e){}
// 🔄 مزامنة الغرفة: زر يدوي + تلقائيًا عند العودة للبرنامج
const SYNCF={t:'tRoom',x:'xoRoom',f:'c4Room',i:'idRoom',w:'wcRoom',h:'chRoom'};let SYNCT=0;
async function roomSync(auto){if(!INV||!FB||Date.now()-SYNCT<2500)return;SYNCT=Date.now();const k=INV.k,code=INV.code,b=$('#syncb');if(b)b.classList.add('spin');
try{await FB.d.disableNetwork();await FB.d.enableNetwork()}catch(e){}
try{if(k=='k'&&KG&&KG.mode=='net'&&KG.code==code){KG.uns&&KG.uns();kListen(code)}else if(k=='h'&&CR&&CR.code==code){if($('#chx'))chRoom(code)}else if(SYNCF[k]&&typeof window[SYNCF[k]]=='function')window[SYNCF[k]](code);else if(!auto)return toast('✅ متصل')
if(!auto)toast('🔄 تمت المزامنة')}catch(e){netErr(e)}finally{setTimeout(()=>{const x=$('#syncb');if(x)x.classList.remove('spin')},700)}}
let HIDT=0;document.addEventListener('visibilitychange',()=>{if(document.hidden){HIDT=Date.now();return}if(HIDT&&Date.now()-HIDT>3000&&INV)setTimeout(()=>roomSync(true),400)});
addEventListener('online',()=>{if(INV)roomSync(true)});
function invOn(k,code,sel){if(!FB||!UID)return;INV={k,code,sel,sent:new Set()};let b=$('#invb');if(!b){b=document.createElement('button');b.id='invb';b.innerHTML='📣 <span>ادعُ لاعبين</span>';b.onclick=()=>b.classList.contains('play')?roomShare():invPick();let w=$('#invw');if(!w){w=document.createElement('span');w.id='invw';dock().appendChild(w)}w.appendChild(b)}
if(k!='c'&&k!='k'&&!$('#syncb')){const y=document.createElement('button');y.id='syncb';y.innerHTML='🔄';y.title='مزامنة';y.setAttribute('aria-label','مزامنة اللعبة');y.onclick=()=>roomSync(false);const w=$('#invw')||dock();w.insertBefore(y,w.firstChild)}
clearInterval(invOn.iv);invOn.iv=setInterval(()=>{const e=$('#invb');if(!INV||!document.querySelector(INV.sel)){INV=null;if(e)e.remove();{const y=$('#syncb'),w=$('#invw');if(y)y.remove();if(w)w.remove()}document.body.classList.remove('flt');clearInterval(invOn.iv)}else if(e){document.body.classList.toggle('flt',true);const lob=!!$('.cpcode');e.classList.toggle('play',!lob);e.innerHTML=lob?'📣 <span>ادعُ لاعبين</span>':`🚪 غرفة <b dir=ltr>${esc(INV.code)}</b>`}},700)}
async function invPick(){if(!INV)return;const w=document.createElement('div');w.className='ksheetw';w.innerHTML=`<div class=ksheet style="padding:14px;overflow:auto"><h3 style="margin:0 0 4px">📣 ادعُ لاعبين إلى غرفتك <bdi>${esc(INV.code)}</bdi></h3><p class=sm style="margin:0 0 8px">يرنّ عنده البرنامج ويظهر له زر «انضم» إن كان البرنامج مفتوحًا.</p><button class=big style="background:#25d366;margin:0 0 10px" onclick="this.closest('.ksheetw').remove();roomShare()">🔗 شارك الغرفة بباركود أو واتساب</button><div id=invl><p class=sm>⏳ جارٍ التحميل…</p></div><button class=big style="background:#5b6b8c" onclick="this.closest('.ksheetw').remove()">إغلاق</button></div>`;w.style.zIndex=80;w.onclick=e=>{if(e.target==w)w.remove()};document.body.appendChild(w);requestAnimationFrame(()=>w.classList.add('show'));
try{const q=await FB.d.collection('presence').orderBy('ts','desc').limit(60).get(),L=q.docs.map(d=>({u:d.id,...d.data()})).filter(x=>x.u!=UID);const l=$('#invl');if(!l)return;
l.innerHTML=L.length?L.map(x=>{const on=Date.now()-x.ts<4*60e3;return `<div class=invr><span class=admav style="width:36px;height:36px;font-size:16px">${esc((x.n||'?').trim()[0]||'?')}</span><span class=invn><b>${esc(x.n||'لاعب')}</b><small>${on?'🟢 متصل الآن':'⚪ '+ago(x.ts)}${x.v?' • v'+esc(x.v):' • ⚠️ نسخة قديمة'}${x.nt=='granted'?' • 🔔':''}</small><small class=invst id="ist_${x.u}"></small></span><button class=invs ${INV.sent.has(x.u)?'disabled':''} onclick="invSend('${x.u}',this)">${INV.sent.has(x.u)?'✓ أُرسلت':'📣 ادعُه'}</button>${giftOK()?`<button class=invs style="background:#e8579a;margin-inline-start:4px" onclick='gfAmt("${x.u}",${esc(JSON.stringify(x.n||'لاعب'))},"give")'>🎁</button>`:''}</div>`}).join(''):'<p class=sm>لا يوجد لاعبون آخرون بعد — يظهرون هنا عندما يفتحون البرنامج بحساباتهم.</p>'}catch(e){netErr(e)}}
async function invSend(u,el){if(!INV)return;el.disabled=true;el.textContent='…';let d;try{d=await FB.d.collection('invites').add({to:u,from:UID,n:kShort(S.cpme||S.nm||'لاعب'),k:INV.k,code:INV.code,lb:INV.k=='h'&&CR&&CR.s?'🏁 تحدّي '+gName(CR.s.g):'',ts:Date.now()});INV.sent.add(u);pushSend(d.id,u);el.textContent='✓ أُرسلت';toast('📣 أُرسلت الدعوة');const st=$('#ist_'+u);if(st)st.textContent='⏳ بانتظار وصولها…';
const un=d.onSnapshot(x=>{const t=$('#ist_'+u);if(!x.exists){if(t)t.textContent='✅ رأى الدعوة';un();return}if(x.data().seen&&t){t.textContent='✓✓ وصلت — يرنّ عنده الآن'}},()=>{});setTimeout(()=>{const t=$('#ist_'+u);if(t&&/بانتظار/.test(t.textContent))t.textContent='⚠️ لم تصل بعد — البرنامج مغلق عنده أو يحتاج تحديثًا. ستصله إن فتحه خلال 15 دقيقة'},15000)}catch(e){el.disabled=false;el.textContent='📣 ادعُه';netErr(e)}}
