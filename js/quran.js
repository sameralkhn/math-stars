// ===== نجوم الضرب — js/quran.js: 📗 المصحف الكريم (بالسورة أو بصفحات مصحف المدينة، واختيار القارئ، والتسجيل في المتابعة) =====
// النص (الرسم العثماني) والتلاوات من api.alquran.cloud — تُحفظ في الجهاز بعد أول فتح للقراءة دون إنترنت.
const QAPI='https://api.alquran.cloud/v1/';
let QR=null; // {mode:'s'|'p', n:سورة أو صفحة, ay:[{s,a,t,j,p}], sel:[i,j], pl:i, au}
// نسخة في الذاكرة فوق التخزين لتسريع التقليب والمتابعة
const QJM=new Map();function qJ(path){if(!QJM.has(path)){const pr=qJ0(path);QJM.set(path,pr);pr.catch(()=>QJM.delete(path));while(QJM.size>40)QJM.delete(QJM.keys().next().value)}return QJM.get(path)}
async function qJ0(path){const url=QAPI+path;let c=null;try{c=await caches.open('quran-v1');const m=await c.match(url);if(m)return m.json()}catch(e){}
const r=await fetch(url);if(!r.ok)throw new Error('net');const j=await r.json();if(j.code!=200)throw new Error('api');try{c&&await c.put(url,new Response(JSON.stringify(j),{headers:{'content-type':'application/json'}}))}catch(e){}return j}
function qFont(){if($('#qfont'))return;const l=document.createElement('link');l.id='qfont';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Amiri+Quran&display=swap';document.head.appendChild(l)}
const qAr=v=>String(v).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const qBsm=(s,a,t)=>a==1&&s!=1&&s!=9&&t.startsWith('بِسْمِ')?t.split(' ').slice(4).join(' '):t;
// ----- القرّاء -----
const QREC0=[['ar.alafasy','مشاري العفاسي','Alafasy']];
let QRECS=null;
async function qRecs(){if(QRECS)return QRECS;try{const j=await qJ('edition?format=audio&language=ar');QRECS=j.data.filter(e=>e.format=='audio'&&e.type=='versebyverse').map(e=>[e.identifier,e.name,e.englishName]);if(!QRECS.length)QRECS=QREC0}catch(e){return QREC0}
const fav=/akhdar|husary|basit|alafasy|minshawi|sudais|shuraim|maher|ajamy|ghamadi/i;QRECS.sort((a,b)=>(fav.test(b[2]||'')-fav.test(a[2]||'')));return QRECS}
const qRec=()=>S.qrc||'ar.alafasy';
async function qRecPick(){const L=await qRecs(),w=document.createElement('div');w.className='ksheetw';const star=/akhdar|husary|basit/i;
w.innerHTML=`<div class=ksheet style="padding:14px;max-height:80vh;overflow:auto"><h3 style="margin:0 0 8px;text-align:center">🎙️ اختر القارئ</h3><div class=qrl>${L.map(([id,n,en])=>`<button class="${qRec()==id?'on':''}" onclick="S.qrc='${id}';save();this.closest('.ksheetw').remove();qStop();qBar();toast('🎙️ ${esc(n)}')">${star.test(en||'')?'⭐ ':''}${esc(n)}<small dir=ltr>${esc(en||'')}</small></button>`).join('')}</div><button class=big style="background:#5b6b8c" onclick="this.closest('.ksheetw').remove()">إغلاق</button></div>`;
w.style.zIndex=90;w.onclick=e=>{if(e.target==w)w.remove()};document.body.appendChild(w);requestAnimationFrame(()=>w.classList.add('show'))}
const qRecName=()=>{const r=(QRECS||QREC0).find(x=>x[0]==qRec());return r?r[1]:'مشاري العفاسي'};
// ----- الفهرس -----
function quran(){qResume();clr();qStop();qFont();qRecs();const bm=S.qbm,f=(S.qf||'').trim(),md=S.qmd||'s';
shell('📗 المصحف الكريم',`${bm?`<button class=qbm onclick="${bm.m=='i'?`qImg(${bm.p})`:bm.m=='p'?`qPage(${bm.p})`:`qRead(${bm.s},${bm.a})`}"><i>📌</i><span><b>متابعة القراءة</b><small>${bm.m=='p'||bm.m=='i'?'صفحة '+bm.p:'سورة '+QSUR[bm.s-1][0]+' • الآية '+bm.a}</small></span><em>←</em></button>`:''}
<div class=seg><button class="${md=='s'?'on':''}" onclick="S.qmd='s';save();quran()">📜 بالسورة</button><button class="${md=='p'?'on':''}" onclick="S.qmd='p';save();quran()">🕌 صفحات (نص)</button><button class="${md=='i'?'on':''}" onclick="S.qmd='i';save();quran()">🖼️ صور المصحف</button></div>
${md!='s'?`<div class=card style="text-align:center"><p class=sm style="margin:0 0 6px">${md=='i'?'صفحات مصحف المدينة النبوية كما هي مطبوعة (صور)':'604 صفحة بترتيب صفحات مصحف المدينة النبوية'} • اسحب يمينًا ويسارًا للتقليب</p><div class=tqr><input id=qpg class=nm inputmode=numeric dir=ltr placeholder="رقم الصفحة 1–604" value="${bm&&bm.p?bm.p:''}"><button class=big style="margin:0;background:#2d6a3e" onclick="const v=+($('#qpg').value||'').replace(/\\D/g,'');if(v>=1&&v<=604)(S.qmd=='i'?qImg:qPage)(v);else toast('اكتب رقمًا من 1 إلى 604')">افتح الصفحة</button></div></div>`:''}
<input class=nm id=qsr placeholder="🔍 ابحث عن سورة…" value="${esc(f)}" oninput="S.qf=this.value;qList()">
<div class=qjz>${QJUZ.map((n,i)=>`<button onclick="qJuz(${i+1})">${i+1}</button>`).join('')}</div><p class=sm style="margin:2px 0 8px;text-align:center">👆 الأجزاء — أو اختر سورة</p><div id=qls class=qls></div>`);qList()}
function qList(){const L=$('#qls');if(!L)return;const f=(S.qf||'').trim();L.innerHTML=QSUR.map(([n,a],i)=>(!f||n.includes(f)||String(i+1)==f)?`<button onclick="qOpen(${i+1})"><em>${i+1}</em><b>${n}</b><small>${a} آية</small></button>`:'').join('')}
const QJS=[[1,1],[2,142],[2,253],[3,93],[4,24],[4,148],[5,82],[6,111],[7,88],[8,41],[9,93],[11,6],[12,53],[15,1],[17,1],[18,75],[21,1],[23,1],[25,21],[27,56],[29,46],[33,31],[36,28],[39,32],[41,47],[46,1],[51,31],[58,1],[67,1],[78,1]];
async function qOpen(s,a=1){const md=S.qmd||'s';if(md!='s'){try{const j=await qJ(`ayah/${s}:${a}`);return md=='i'?qImg(j.data.page):qPage(j.data.page,s,a)}catch(e){return toast('⚠️ تحتاج اتصالًا بالإنترنت')}}qRead(s,a)}
function qJuz(j){const[s,a]=QJS[j-1];qOpen(s,a)}
// ----- العرض -----
function qShell(title){clr();qStop();qFont();qRecs();shell(title,`<div id=qbox class=qbox><p class=sm style="text-align:center;padding:30px 0">⏳ جارٍ التحميل…</p></div>`)}
function qErr(retry){const b=$('#qbox');if(b)b.innerHTML=`<p style="text-align:center;padding:20px 0">⚠️ تعذّر التحميل — تحتاج اتصالًا بالإنترنت أول مرة فقط.</p><button class=big onclick="${retry}">🔄 إعادة المحاولة</button>`}
const qSpan=(x,i)=>`<span class=qa id=qa${i} onclick="qTap(${i})">${x.t} <i>﴿${qAr(x.a)}﴾</i></span>`;
const qHead=s=>`<div class=qsh>سورة ${QSUR[s-1][0]}</div>${s!=1&&s!=9?'<p class=qbs>بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</p>':''}`;
async function qRead(n,a0){n=+n;qShell('📗 سورة '+QSUR[n-1][0]);let j;try{j=await qJ(`surah/${n}/quran-uthmani`)}catch(e){return qErr(`qRead(${n},${a0||1})`)}if(!$('#qbox'))return;
QR={mode:'s',n,sel:null,pl:-1,ay:j.data.ayahs.map(x=>({s:n,a:x.numberInSurah,t:qBsm(n,x.numberInSurah,x.text),j:x.juz,p:x.page}))};
const G=[];QR.ay.forEach((x,i)=>{const g=G[G.length-1];if(g&&g.p==x.p)g.L.push(i);else G.push({p:x.p,L:[i]})});
$('#qbox').innerHTML=`<div class=qhd><b>سورة ${QSUR[n-1][0]}</b><small>${QR.ay.length} آية • الجزء ${QR.ay[0].j} • صفحة ${QR.ay[0].p}</small></div>${n!=1&&n!=9?'<p class=qbs>بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</p>':''}
${G.map(g=>`<div class="qpg qpg${g.p%2}"><div class=qtx>${g.L.map(i=>qSpan(QR.ay[i],i)).join(' ')}</div><div class=qpn>${qAr(g.p)}</div></div>`).join('')}
<div class=qnav>${n>1?`<button onclick="qRead(${n-1})">→ ${QSUR[n-2][0]}</button>`:'<span></span>'}<button onclick="quran()">📗 الفهرس</button>${n<114?`<button onclick="qRead(${n+1})">${QSUR[n][0]} ←</button>`:'<span></span>'}</div><div id=qbar class=qbar></div>`;qBar();
const i0=QR.ay.findIndex(x=>x.a==(a0||1));if(a0>1&&i0>=0){const e=$('#qa'+i0);if(e){e.classList.add('mk');setTimeout(()=>e.scrollIntoView({block:'center'}),100)}}S.qbm={m:'s',s:n,a:a0||1};save()}
async function qPage(p,s0,a0){p=Math.max(1,Math.min(604,+p));qResume('p',p);qShell('🕌 صفحة '+p);let j;try{j=await qJ(`page/${p}/quran-uthmani`)}catch(e){return qErr(`qPage(${p})`)}if(!$('#qbox'))return;
QR={mode:'p',n:p,sel:null,pl:-1,ay:j.data.ayahs.map(x=>({s:x.surah.number,a:x.numberInSurah,t:qBsm(x.surah.number,x.numberInSurah,x.text),j:x.juz,p}))};
let h='',open=false;QR.ay.forEach((x,i)=>{if(x.a==1){if(open)h+='</div>';h+=qHead(x.s)+'<div class=qtx>';open=true}else if(!open){h+='<div class=qtx>';open=true}h+=qSpan(x,i)+' '});if(open)h+='</div>';
const f=QR.ay[0];$('#qbox').innerHTML=`<div class=qmh><span>سورة ${QSUR[f.s-1][0]}</span><span>الجزء ${qAr(f.j)}</span></div><div class="qpg qmd qpg${p%2}" id=qpgbox>${h}<div class=qpn>${qAr(p)}</div></div>
<div class=qnav><button ${p>1?'':'disabled'} onclick="qPage(${p-1})">→ السابقة</button><button onclick="quran()">📗 الفهرس</button><button ${p<604?'':'disabled'} onclick="qPage(${p+1})">التالية ←</button></div><div id=qbar class=qbar></div>`;qBar();qCont();
qSwipe($('#qpgbox'),d=>qPage(p+d));if(s0){const i0=QR.ay.findIndex(x=>x.s==s0&&x.a==a0);if(i0>0){const e=$('#qa'+i0);if(e){e.classList.add('mk');setTimeout(()=>e.scrollIntoView({block:'center'}),100)}}}S.qbm={m:'p',p};save()}
function qSwipe(el,fn){if(!el)return;let x0,y0;el.addEventListener('touchstart',e=>{x0=e.touches[0].clientX;y0=e.touches[0].clientY},{passive:true});el.addEventListener('touchend',e=>{if(x0==null)return;const dx=e.changedTouches[0].clientX-x0,dy=e.changedTouches[0].clientY-y0;x0=null;if(Math.abs(dx)>70&&Math.abs(dx)>Math.abs(dy)*1.5)fn(dx>0?1:-1)},{passive:true})}
// ----- التحديد والشريط السفلي -----
function qTap(i){const q=QR;if(!q)return;if(q.pl>=0||q.ld){q.sel=null;q.from=i;qStop();q.from=i;qPlay();return}q.from=null;if(!q.sel||q.sel[1]!=q.sel[0])q.sel=[i,i];else q.sel=[Math.min(q.sel[0],i),Math.max(q.sel[0],i)];const x=q.ay[i];if(q.mode=='s'){S.qbm={m:'s',s:x.s,a:x.a};save()}qMark();qBar();try{const tp=tfTap();if(tp!='sel'){S.tfm=tp;tfOpen(x.s,x.a)}}catch(e){}}
function qMark(){const q=QR;if(!q)return;document.querySelectorAll('.qa').forEach(e=>{const i=+e.id.slice(2);e.classList.toggle('sel',!!q.sel&&i>=q.sel[0]&&i<=q.sel[1]);e.classList.toggle('pl',q.pl==i)});if(q.img)try{qmDraw()}catch(e){}}
function qRange(){const q=QR,s=q.sel||[0,q.ay.length-1],A=q.ay[s[0]],B=q.ay[s[1]],pre=q.mode=='p'?QSUR[A.s-1][0]+' ':'';return{s,txt:!q.sel?(q.mode=='p'?'الصفحة كاملة':'السورة كاملة'):s[0]==s[1]?`${pre}الآية ${A.a}`:A.s==B.s?`${pre}من الآية ${A.a} إلى ${B.a}`:`من ${QSUR[A.s-1][0]} ${A.a} إلى ${QSUR[B.s-1][0]} ${B.a}`}}
function qBar(){const q=QR,b=$('#qbar');if(!b||!q)return;const r=qRange();
b.innerHTML=`<div class=qbt><b>${r.txt}</b>${q.sel?'<button onclick="QR.sel=null;qMark();qBar()">✕</button>':(q.img?'<small>استمع للصفحة، أو سجّلها من «📝 تسجيل»</small>':`<small>${(typeof tfTap=='function'&&tfTap()!='sel')?'المس آية لتفسيرها وإعرابها':'اضغط آية للتحديد، ثم أخرى لمدى'}</small>`)}</div>
<div class=qbb>${q.ld?'<button class=qp onclick="QCONT=0;qStop()">⏳ تحميل… ⏹️</button>':q.pl>=0?'<button class=qp onclick="QCONT=0;qStop()">⏹️ إيقاف</button>':`<button class=qp onclick="qPlay()">▶️ استمع</button>`}<button class=qrb onclick="tfFromBar()" title="التفسير والإعراب">📚</button><button class=qrb id=qdl onclick="qDown()" title="تنزيل تلاوة السورة كاملة">⬇️</button><button class=qrb onclick=qRecPick() title="القارئ">🎙️</button><button class=qrb onclick="qSpeed()" title="سرعة التلاوة">${(S.qsp||1)<1?'🐢':(S.qsp||1)>1?'🐇':'⏩'} ${S.qsp||1}×</button><button class="qrb ${q.rp?'on':''} ${qRepOn()?'qrpon':''}" onclick="QR.rp=!QR.rp;QR.lg=0;qBar()" title="التكرار">🔁${qRepOn()?' ✓':''}</button>${trkOn()?`<button class="qlgb ${q.lg?'on':''}" onclick="QR.lg=!QR.lg;QR.rp=0;qBar()">📝 تسجيل</button>`:''}</div>${q.pl>=0&&qRepOn()?`<small class=qrpst>🔁 الآية ${q.ay[q.pl]?q.ay[q.pl].a:''} — مرة ${q.ac||1} من ${S.qra||1}${(S.qrr??1)!==1?` • الجولة ${q.rl||1} من ${(S.qrr??1)||'∞'}`:''}</small>`:''}${q.rp?qRepPanel():''}${trkOn()&&q.lg?`<div class=qlg><small>سجّل ${q.sel?'الآيات المحددة':'الصفحة'} في متابعتك:</small><div>${TKQK.map(([k,e,n2,c])=>`<button style="--c:${c}" onclick="qLog('${k}');QR.lg=0;qBar()">${e} ${n2.split(' ')[0]}</button>`).join('')}</div></div>`:''}<small class=qrn>🎙️ القارئ: ${esc(qRecName())} — اضغط 🎙️ للتغيير • السرعة: ${qSpName()}</small>`}
function qRepPanel(){const q=QR,n=q.ay.length,o=(v)=>q.ay.map((x,i)=>`<option value=${i} ${i==v?'selected':''}>${q.mode=='s'?'':QSUR[x.s-1][0]+' '}${x.a}</option>`).join(''),sl=q.sel||[0,n-1];
return `<div class="qlg qrp"><small>🎯 المقطع: ${q.sel?'':'(كله) '}من الآية <select onchange="qRepSel(0,+this.value)">${o(sl[0])}</select> إلى <select onchange="qRepSel(1,+this.value)">${o(sl[1])}</select>${q.sel?` <button class=qrx onclick="QR.sel=null;qMark();qBar()">الكل</button>`:''}</small>
<small>🔂 تكرار كل آية:</small><div>${QRA.map(v=>`<button class="${(S.qra||1)==v?'on':''}" onclick="qRepSet('qra',${v})">${v}×</button>`).join('')}</div>
<small>🔁 تكرار المقطع كله:</small><div>${QRR.map(v=>`<button class="${(S.qrr??1)==v?'on':''}" onclick="qRepSet('qrr',${v})">${v?v+'×':'∞'}</button>`).join('')}</div></div>`}
function qRepSel(k,v){const q=QR,n=q.ay.length;let a=q.sel?[...q.sel]:[0,n-1];a[k]=v;if(a[0]>a[1])a[1-k]=v;q.sel=(a[0]==0&&a[1]==n-1)?null:a;qMark();qBar()}
function qLog(k){const q=QR,{s}=qRange(),d=tkGet(tkDay(0),1);d.q=d.q||[];let i=s[0],n=0;while(i<=s[1]){const x=q.ay[i];let e=i;while(e+1<=s[1]&&q.ay[e+1].s==x.s)e++;d.q.push({k,s:x.s-1,a:x.a,b:q.ay[e].a});n+=q.ay[e].a-x.a+1;i=e+1}
save();const K=TKQK.find(t=>t[0]==k);kSfx&&kSfx('win');toast(`✅ سُجّل في متابعتك: ${K[2]} — ${n} آية`)}
// ----- التلاوة -----
// مشغّل واحد فقط للتلاوة: أي تشغيل جديد أو تقليب أو خروج يوقف السابق، ورقم الجلسة QTOK يُلغي أي تحميل قديم متأخر
// مشغّلان: واحد يتلو والثاني يحمّل الآية التالية مسبقًا لتتصل التلاوة بلا انقطاع (لا يُشغَّل إلا واحد)
let QAU=new Audio(),QAN=new Audio();QAN.preload='auto';
function qPre(u){try{if(u&&QAN.getAttribute('src')!==u){QAN.src=u;QAN.load()}}catch(e){}}
// التكرار: S.qra تكرار كل آية، S.qrr تكرار المقطع كله (0 = بلا توقف)
const QRA=[1,2,3,5,10],QRR=[1,2,3,5,0];
function qRepSet(k,v){S[k]=v;save();qBar()}
const qRepOn=()=>(S.qra||1)>1||(S.qrr??1)!==1;
let QTOK=0;
// سرعة التلاوة: تُحفظ في S.qsp وتُطبَّق فورًا دون تغيير طبقة صوت القارئ
const QSP=[0.75,1,1.25,1.5];
function qRate(){const r=S.qsp||1;for(const a of [QAU,QAN])try{a.preservesPitch=true;a.defaultPlaybackRate=r;a.playbackRate=r}catch(e){}}
function qSpeed(){const i=QSP.indexOf(S.qsp||1);S.qsp=QSP[(i+1)%QSP.length];save();qRate();qBar();{const q=QR;if(q&&q.pl>=0&&q.aud){const st={pl:q.pl,ac:1,rl:q.rl||1};qKill();const t=QTOK;((S.qsp||1)==1&&QWA&&qAC())?qWaStart(q,t,st):qElStart(q,t,st)}}toast(`⏩ سرعة التلاوة: ${qSpName()}`)}
const qSpName=()=>({0.75:'أبطأ',1:'عادية',1.25:'أسرع',1.5:'سريعة جدًا'})[S.qsp||1]+' '+(S.qsp||1)+'×';
// ===== محرك التلاوة المتصلة (Web Audio) =====
// يحمّل آيات المقطع مسبقًا ويفك ترميزها، ويقص الصمت في أول كل ملف وآخره، ثم يجدول الآيات متلاصقة على خط زمني واحد فلا يحدث انقطاع.
// عند سرعة غير 1× (لحفظ طبقة الصوت) أو إن تعذّر Web Audio يُستعمل المشغّل العادي مع تحميل الآية التالية مسبقًا.
let QAC=null,QWA=true,QSRC=[],QTM=[];const QBUF=new Map();
function qAC(){try{if(!QAC){const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;QAC=new C()}if(QAC.state==='suspended')QAC.resume();return QAC}catch(e){return null}}
function qTrim(b){const n=b.length,ch=b.numberOfChannels,sr=b.sampleRate,th=0.012,d=[];for(let c=0;c<ch;c++)d.push(b.getChannelData(c));
const loud=i=>{for(let c=0;c<ch;c++)if(Math.abs(d[c][i])>th)return true;return false};let a=0,z=n-1;while(a<n&&!loud(a))a++;while(z>a&&!loud(z))z--;
a=Math.max(0,a-Math.round(.04*sr));z=Math.min(n-1,z+Math.round(.12*sr));if(z-a<sr*.2||(a<sr*.06&&z>n-sr*.15))return b;
const o=QAC.createBuffer(ch,z-a+1,sr);for(let c=0;c<ch;c++)o.copyToChannel(d[c].subarray(a,z+1),c);return o}
async function qAudResp(u){let c=null;try{c=await caches.open('quran-audio');const m=await c.match(u);if(m)return m}catch(e){}const r=await fetch(u,{mode:'cors'});if(!r.ok)throw new Error('http '+r.status);return r}
function qBuf(u){if(QBUF.has(u))return QBUF.get(u);const p=(async()=>{const ab=await (await qAudResp(u)).arrayBuffer();const b=await new Promise((res,rej)=>{const x=qAC().decodeAudioData(ab,res,rej);if(x&&x.catch)x.catch(rej)});return qTrim(b)})();
QBUF.set(u,p);p.catch(()=>QBUF.delete(u));while(QBUF.size>30)QBUF.delete(QBUF.keys().next().value);return p}
// الحالة التالية مع التكرار: {pl:رقم الآية في المقطع, ac:مرة الآية, rl:جولة المقطع}
function qAdv(q,st){let{pl,ac,rl}=st;if(ac<(S.qra||1))return{pl,ac:ac+1,rl};pl++;if(pl>q.end){if((S.qrr??1)===0||rl<(S.qrr??1)){rl++;pl=q.st}else return null}return q.aud[pl]?{pl,ac:1,rl}:null}
function qShow(q,st,t){if(t!==QTOK||QR!==q)return;const ch=q.pl!==st.pl;q.pl=st.pl;q.ac=st.ac;q.rl=st.rl;qMark();qBar();if(ch&&q.mode=='p'&&st.pl>=q.end-1)qPreNext(q);if(ch){const e=$('#qa'+q.pl);if(e)e.scrollIntoView({block:'center',behavior:'smooth'});const x=q.ay[q.pl];if(x){S.qbm=q.img?{m:'i',p:q.n}:q.mode=='p'?{m:'p',p:q.n}:{m:'s',s:x.s,a:x.a};save()}}}
// عند انتهاء الصفحة تنتقل التلاوة تلقائيًا إلى الصفحة التالية وتكمل (ما لم يُحدَّد مقطع أو تكرار للمقطع)
let QCONT=0;
function qEnd(q,t){if(t!==QTOK)return;q.pl=-1;qMark();qBar();if(QR===q&&q.mode=='p'&&!q.sel&&(S.qrr??1)===1&&q.n<604&&S.qauto!==false){QCONT=Date.now();q.img?qTurn(1):qPage(q.n+1)}}
function qCont(){if(QCONT&&Date.now()-QCONT<20000&&QR&&QR.ay&&QR.ay.length){QCONT=0;QSIL=1;if(QR.pl<0)qPlay()}}
// قرب نهاية الصفحة: تحميل بيانات الصفحة التالية وصورتها وأول آياتها مسبقًا، فيكون الانتقال فوريًا
let QSIL=0;async function qPreNext(q){const n=q.n+1;if(n>604||q.pre==n||q.sel||(S.qrr??1)!==1||S.qauto===false)return;q.pre=n;try{qJ(`page/${n}/quran-uthmani`).catch(()=>{});if(q.img){const im=new Image();im.crossOrigin='anonymous';im.src=qImgSrcs(n)[0]}
const j=await qJ(`page/${n}/${qRec()}`),L=j.data.ayahs.map(x=>x.audio);if(QWA&&(S.qsp||1)==1&&QAC){qBuf(L[0]).catch(()=>{});if(L[1])qBuf(L[1]).catch(()=>{})}else if(L[0]){const a=new Audio();a.preload='auto';a.src=L[0]}}catch(e){}}
function qWaStart(q,t,st0){const ctx=qAC();let when=0,n=0;
const pre=(st,k)=>{for(let i=0;i<k&&st;i++){st=qAdv(q,st);if(st)qBuf(q.aud[st.pl]).catch(()=>{})}};
const step=async st=>{if(t!==QTOK)return;let b;try{b=await qBuf(q.aud[st.pl])}catch(e){if(t!==QTOK)return;if(n==0){QWA=false;return qElStart(q,t,st)}toast('⚠️ تعذّر تحميل آية — تحقق من الإنترنت');return qStop()}
if(t!==QTOK)return;n++;const now=ctx.currentTime,at=Math.max(now+.03,when),src=ctx.createBufferSource();src.buffer=b;src.connect(ctx.destination);src.start(at);QSRC.push(src);src.onended=()=>{QSRC=QSRC.filter(x=>x!==src)};when=at+b.duration;
QTM.push(setTimeout(()=>qShow(q,st,t),Math.max(0,(at-now)*1000)));
const nx=qAdv(q,st);if(!nx){QTM.push(setTimeout(()=>qEnd(q,t),(when-now)*1000+5));return}
pre(st,6);QTM.push(setTimeout(()=>step(nx),Math.max(0,(when-ctx.currentTime-2.5)*1000)))};
pre(st0,3);step(st0)}
// المشغّل العادي (للسرعات غير 1× أو عند تعذّر Web Audio)
function qElStart(q,t,st){if(t!==QTOK)return;qShow(q,st,t);const u=q.aud[st.pl];
if(QAN.getAttribute('src')===u){const o=QAU;QAU=QAN;QAN=o;try{o.onended=o.onerror=null;o.pause()}catch(e){}}else if(QAU.getAttribute('src')!==u||st.ac==1)QAU.src=u;try{QAU.currentTime=0}catch(e){}
QAU.onended=()=>{if(t!==QTOK)return;const nx=qAdv(q,st);nx?qElStart(q,t,nx):qEnd(q,t)};QAU.onerror=()=>{if(t!==QTOK)return;toast('⚠️ تعذّر تشغيل التلاوة');qStop()};qRate();QAU.play().catch(()=>{if(t===QTOK)qStop()});
let nx=qAdv(q,st);while(nx&&q.aud[nx.pl]===u)nx=qAdv(q,nx);if(nx)qPre(q.aud[nx.pl])}
function qKill(){QTOK++;QTM.forEach(clearTimeout);QTM=[];QSRC.forEach(s=>{try{s.onended=null;s.stop()}catch(e){}});QSRC=[];for(const a of [QAU,QAN])try{a.onended=a.onerror=null;a.pause();a.removeAttribute('src');a.load()}catch(e){}}
async function qPlay(){const q=QR;if(!q||q.ld)return;if(!q.ay||!q.ay.length)return toast('⏳ لحظة… الصفحة ما زالت تُحمَّل');const fr=q.from;qStop();q.from=fr;const t=QTOK;let{s}=qRange();if(q.from!=null&&!q.sel)s=[q.from,q.ay.length-1];q.end=s[1];const rec=qRec();q.ld=1;qBar();
const wa=QWA&&(S.qsp||1)==1&&qAC();// يُنشأ سياق الصوت داخل لمسة المستخدم
try{if(!QSIL)toast('⏳ تحميل التلاوة…');QSIL=0;const j=await qJ(q.mode=='p'?`page/${q.n}/${rec}`:`surah/${q.n}/${rec}`);if(QR!==q||t!==QTOK){q.ld=0;return}q.aud=j.data.ayahs.map(x=>x.audio)}catch(e){q.ld=0;qBar();return toast('⚠️ تعذّر تحميل التلاوة — تحقق من الإنترنت')}
q.ld=0;q.st=s[0];const st={pl:s[0],ac:1,rl:1};if(wa){q.pl=-1;q.ld=1;qBar();const t0=t;qBuf(q.aud[s[0]]).catch(()=>{}).finally(()=>{if(t0===QTOK){q.ld=0}});qWaStart(q,t,st)}else qElStart(q,t,st)}
// تنزيل تلاوة السورة كاملة بالقارئ الحالي لتعمل بلا إنترنت وبلا انتظار
async function qDown(){const q=QR;if(!q||!q.ay||!q.ay.length)return;const s=q.ay[0].s,rec=qRec();let j;try{j=await qJ(`surah/${s}/${rec}`)}catch(e){return toast('⚠️ تحقق من الإنترنت')}
const L=j.data.ayahs.map(x=>x.audio);let c;try{c=await caches.open('quran-audio')}catch(e){return toast('⚠️ التخزين غير متاح')}let d=0,bad=0;toast(`⬇️ تنزيل سورة ${QSUR[s-1][0]}…`);
const one=async u=>{try{if(!(await c.match(u))){const r=await fetch(u,{mode:'cors'});if(!r.ok)throw 0;await c.put(u,r)}}catch(e){bad++}d++;const b=$('#qdl');if(b)b.textContent=`⬇️ ${d}/${L.length}`};
for(let i=0;i<L.length;i+=4)await Promise.all(L.slice(i,i+4).map(one));const b=$('#qdl');if(b)b.textContent='⬇️';
toast(bad?`⚠️ نُزّل ${L.length-bad} من ${L.length} — أعد المحاولة لإكمال الباقي`:`✅ نُزّلت سورة ${QSUR[s-1][0]} (${qRecName()}) — تعمل الآن بلا إنترنت`)}
function qStop(){qKill();const q=QR;if(q){q.ld=0;if(q.pl>=0){q.pl=-1;qMark();qBar()}}}

// ----- 🖼️ صور صفحات مصحف المدينة كما هي مطبوعة (مع بدائل إن تعذّر مصدر) -----
const QIMG={k:['مجمع الملك فهد',n=>[`https://raw.githubusercontent.com/abarizqon/quran-pages-images/main/kfgqpc/hafs-wasat/${n}.jpg`]],
h:['مصحف المدينة HD',n=>{const p=String(n).padStart(3,'0');return[`https://raw.githubusercontent.com/abarizqon/quran-pages-images/main/madani-hd/page${p}.png`,`https://raw.githubusercontent.com/GovarJabbar/Quran-PNG/master/${p}.png`]}]};
const qImgSrcs=n=>{const a=S.qis||'k',b=a=='k'?'h':'k';return[...QIMG[a][1](n),...QIMG[b][1](n)]};
async function qImg(p){p=Math.max(1,Math.min(604,+p));qStop();const keep=!!$('#qfs');if(!keep){clr();qStop();qRecs();shell('🖼️ المصحف','<div id=qfs class=qfs></div>');qFull(1)}
const L=qImgSrcs(p),w=$('#qfs');if(!w)return;const ui=w.classList.contains('ui');
w.innerHTML=`<div class=qfhd><span id=qfsu></span><span id=qfju></span></div><div class=qfpn>${qAr(p)}</div><div class=qfimg id=qbox><img id=qimg alt="صفحة ${p}" crossorigin=anonymous src="${L[0]}" data-i=0 onerror="qImgErr(this,${p})" onload="this.classList.add('ok');qmInit(${p})"><p class=qimgl>⏳ جارٍ تحميل الصفحة ${p}…</p></div>
<div class=qftop><button onclick="qExit()">✕</button><b>صفحة ${p}</b><button title="إخفاء شريط الهاتف" onclick="event.stopPropagation();document.fullscreenElement?document.exitFullscreen().catch(()=>{}):qFull(2)">⛶</button><span class=seg>${Object.entries(QIMG).map(([k,v])=>`<button class="${(S.qis||'k')==k?'on':''}" onclick="event.stopPropagation();S.qis='${k}';save();qImg(${p})">${v[0]}</button>`).join('')}</span></div>
<div class=qfbot><div class=qnav><button ${p<604?'':'disabled'} onclick="event.stopPropagation();qImg(${p+1})">التالية ←</button><input class=nm inputmode=numeric dir=ltr value=${p} onclick="event.stopPropagation()" onchange="qImg(+this.value||${p})"><button ${p>1?'':'disabled'} onclick="event.stopPropagation();qImg(${p-1})">→ السابقة</button></div><div id=qbar class="qbar qbar-in" onclick="event.stopPropagation()"></div></div>`;
w.classList.toggle('ui',ui);if(QDIR){const im=$('#qimg');im&&im.parentNode.classList.add(QDIR>0?'qin-n':'qin-p');QDIR=0}
w.onclick=e=>{if(e.target.closest('.qftop,.qfbot,.qmenu'))return;const i=qmHit(e);if(i>=0)return qmTap(i,e);if($('#qmenu')){qmMenu(0);if(QR){QR.from=null;qmDraw();qBar()}return}w.classList.toggle('ui');qGuard()};
if(!w.dataset.sw){w.dataset.sw=1;qSwipe(w,d=>qTurn(d))}S.qbm={m:'i',p};save();qResume('i',p);
if(p<604){const im=new Image();im.crossOrigin='anonymous';im.src=qImgSrcs(p+1)[0]}
QR={mode:'p',img:1,n:p,sel:null,pl:-1,ay:[]};try{const j=await qJ(`page/${p}/quran-uthmani`);if(QR&&QR.n==p&&$('#qimg'))QR.ay=j.data.ayahs.map(x=>({s:x.surah.number,a:x.numberInSurah,t:'',j:x.juz,p}));qBar();qImgHead();qmInit(p);qCont()}catch(e){}}
// ترويسة الصفحة كالمصحف المطبوع: اسم السورة والجزء في الأعلى ورقم الصفحة في الأسفل
const QJW=['الأول','الثاني','الثالث','الرابع','الخامس','السادس','السابع','الثامن','التاسع','العاشر','الحادي عشر','الثاني عشر','الثالث عشر','الرابع عشر','الخامس عشر','السادس عشر','السابع عشر','الثامن عشر','التاسع عشر','العشرون','الحادي والعشرون','الثاني والعشرون','الثالث والعشرون','الرابع والعشرون','الخامس والعشرون','السادس والعشرون','السابع والعشرون','الثامن والعشرون','التاسع والعشرون','الثلاثون'];
function qImgHead(){const q=QR;if(!q||!q.img||!q.ay.length)return;const a=$('#qfsu'),b=$('#qfju');if(!a)return;const ss=[...new Set(q.ay.map(x=>x.s))];a.textContent='سورة '+ss.map(n=>QSUR[n-1][0]).join(' • ');const j=q.ay[0].j;b.textContent='الجزء '+(QJW[j-1]||j)}
// التقليب: سحب أو لمس طرف الصفحة. في المصحف العربي التالية على اليسار
let QDIR=0;function qTurn(d){if(!QR||!QR.img)return;const n=QR.n+d;if(n<1||n>604)return;QDIR=d;qImg(n)}
// حفظ مكان القراءة للرجوع إليه تلقائيًا بعد إغلاق البرنامج فجأة
function qResume(m,p){try{if(m)localStorage.setItem('qopen',JSON.stringify({m,p,t:Date.now()}));else localStorage.removeItem('qopen')}catch(e){}}
function qResumeBoot(){try{const o=JSON.parse(localStorage.getItem('qopen')||'null');if(!o||Date.now()-o.t>864e5)return;quran();if(o.m=='i')qImg(o.p);else if(o.m=='p')qPage(o.p)}catch(e){}}
// ملء الشاشة تلقائيًا عند فتح صور المصحف، والخروج عند الإغلاق
function qFull(on){if(!on)qResume();document.body.classList.toggle('qfson',!!on);try{if(on===2){const d=document.documentElement;d.requestFullscreen&&!document.fullscreenElement&&d.requestFullscreen({navigationUI:'hide'}).catch(()=>{})}else if(document.fullscreenElement)document.exitFullscreen().catch(()=>{})}catch(e){}}
addEventListener('popstate',()=>{if(!$('#qfs'))qFull(0)});
function qImgErr(el,p){const L=qImgSrcs(p),i=+el.dataset.i+1;if(i<L.length){el.dataset.i=i;el.src=L[i];return}el.remove();const b=$('#qbox');if(b)b.innerHTML=`<p style="text-align:center;padding:20px 0">⚠️ تعذّر تحميل صورة الصفحة.</p><button class=big onclick="qFull(0);qPage(${p})">🕌 اعرض الصفحة نصًّا</button><button class=big style="background:#5b6b8c" onclick="qImg(${p})">🔄 إعادة المحاولة</button>`}

// زر الرجوع في الهاتف (أو السحب من حافة الشاشة): يغلق أولًا ما فوق الصفحة (لوحة التفسير، قائمة الآية، لوحة التكرار/التسجيل، الخيارات) بدل الخروج من المصحف
function qOvOpen(){const w=$('#qfs'),q=QR;return !!($('#tfp')||$('#qmenu')||(q&&(q.rp||q.lg))||(w&&w.classList.contains('ui')))}
function qBackClose(){const w=$('#qfs'),q=QR;if($('#tfp'))tfClose();else if($('#qmenu')){qmMenu(0);if(q){q.from=null;qmDraw()}}else if(q&&(q.rp||q.lg)){q.rp=0;q.lg=0}else if(w)w.classList.remove('ui');if(q)qBar();qGuard()}
let QGT=0;function qGuard(){clearTimeout(QGT);QGT=setTimeout(qGuardNow,30)}
function qGuardNow(){if(typeof backGuard!='function')return;const o=qOvOpen();if(o&&!BACKHOOK)backGuard(qBackClose);else if(!o&&BACKHOOK===qBackClose)backRelease()}
{const o=qBar;qBar=function(){o.apply(this,arguments);try{qGuard()}catch(e){}}}
// الخروج من المصحف بزر ✕ مع مراعاة خطوة الرجوع المحجوزة
function qExit(){qFull(0);if(BACKHOOK===qBackClose){BACKHOOK=()=>history.back();history.back()}else if(curD()>=2)history.back();else quran()}
