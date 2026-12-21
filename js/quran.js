// ===== نجوم الضرب — js/quran.js: 📗 المصحف الكريم (قراءة وتلاوة مشاري العفاسي، وتسجيل في المتابعة) =====
// النص الرسمي (الرسم العثماني) والصوت يُجلبان من api.alquran.cloud عند أول فتح لكل سورة، ثم يُحفظان في الجهاز للقراءة دون إنترنت.
const QAPI='https://api.alquran.cloud/v1/surah/';
let QR=null; // {n,ay:[{t,a,au,j,p}],sel:[a,b],pl:index,au:Audio}
async function qGet(n){const url=QAPI+n+'/editions/quran-uthmani,ar.alafasy';let c=null;try{c=await caches.open('quran-v1');const m=await c.match(url);if(m)return m.json()}catch(e){}
const r=await fetch(url);if(!r.ok)throw new Error('net');const j=await r.json();if(j.code!=200)throw new Error('api');try{c&&await c.put(url,new Response(JSON.stringify(j),{headers:{'content-type':'application/json'}}))}catch(e){}return j}
function qFont(){if($('#qfont'))return;const l=document.createElement('link');l.id='qfont';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Amiri+Quran&display=swap';document.head.appendChild(l)}
function quran(){clr();qStop();qFont();const bm=S.qbm,f=(S.qf||'').trim();
shell('📗 المصحف الكريم',`${bm?`<button class=qbm onclick="qRead(${bm.s},${bm.a})"><i>📌</i><span><b>متابعة القراءة</b><small>سورة ${QSUR[bm.s-1][0]} • الآية ${bm.a}</small></span><em>←</em></button>`:''}
<input class=nm id=qsr placeholder="🔍 ابحث عن سورة…" value="${esc(f)}" oninput="S.qf=this.value;qList()">
<div class=qjz>${QJUZ.map((n,i)=>`<button onclick="qJuz(${i+1})">${i+1}</button>`).join('')}</div><p class=sm style="margin:2px 0 8px;text-align:center">👆 الأجزاء — أو اختر سورة</p><div id=qls class=qls></div>`);qList()}
function qList(){const L=$('#qls');if(!L)return;const f=(S.qf||'').trim();L.innerHTML=QSUR.map(([n,a],i)=>(!f||n.includes(f)||String(i+1)==f)?`<button onclick="qRead(${i+1})"><em>${i+1}</em><b>${n}</b><small>${a} آية</small></button>`:'').join('')}
// أول سورة في كل جزء (بداية الجزء) — سورة:آية
const QJS=[[1,1],[2,142],[2,253],[3,93],[4,24],[4,148],[5,82],[6,111],[7,88],[8,41],[9,93],[11,6],[12,53],[15,1],[17,1],[18,75],[21,1],[23,1],[25,21],[27,56],[29,46],[33,31],[36,28],[39,32],[41,47],[46,1],[51,31],[58,1],[67,1],[78,1]];
function qJuz(j){const[s,a]=QJS[j-1];qRead(s,a)}
async function qRead(n,a0){clr();qStop();qFont();n=+n;shell('📗 سورة '+QSUR[n-1][0],`<div id=qbox class=qbox><p class=sm style="text-align:center;padding:30px 0">⏳ جارٍ تحميل السورة…</p></div>`);
let j;try{j=await qGet(n)}catch(e){const b=$('#qbox');if(b)b.innerHTML=`<p style="text-align:center;padding:20px 0">⚠️ تعذّر تحميل السورة — تحتاج اتصالًا بالإنترنت أول مرة فقط.</p><button class=big onclick="qRead(${n},${a0||1})">🔄 إعادة المحاولة</button>`;return}
if(!$('#qbox'))return;const T=j.data[0].ayahs,A=j.data[1].ayahs;
QR={n,sel:null,pl:-1,au:null,ay:T.map((x,i)=>{let t=x.text;if(i==0&&n!=1&&n!=9&&t.startsWith('بِسْمِ'))t=t.split(' ').slice(4).join(' ');return{t,a:x.numberInSurah,au:A[i]&&A[i].audio,j:x.juz,p:x.page}})};
const ar=v=>String(v).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
$('#qbox').innerHTML=`<div class=qhd><b>سورة ${QSUR[n-1][0]}</b><small>${QR.ay.length} آية • الجزء ${QR.ay[0].j} • صفحة ${QR.ay[0].p}</small></div>${n!=1&&n!=9?'<p class=qbs>بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</p>':''}
<div class=qtx>${QR.ay.map((x,i)=>`<span class=qa id=qa${x.a} onclick="qTap(${x.a})">${x.t} <i>﴿${ar(x.a)}﴾</i></span>`).join(' ')}</div>
<div class=qnav>${n>1?`<button onclick="qRead(${n-1})">→ ${QSUR[n-2][0]}</button>`:'<span></span>'}<button onclick="quran()">📗 الفهرس</button>${n<114?`<button onclick="qRead(${n+1})">${QSUR[n][0]} ←</button>`:'<span></span>'}</div>
<div id=qbar class=qbar></div>`;qBar();
if(a0&&a0>1){const e=$('#qa'+a0);if(e){e.classList.add('mk');setTimeout(()=>e.scrollIntoView({block:'center'}),100)}}S.qbm={s:n,a:a0||1};save()}
function qTap(a){const q=QR;if(!q)return;if(!q.sel||q.sel[1]!=q.sel[0])q.sel=[a,a];else q.sel=[Math.min(q.sel[0],a),Math.max(q.sel[0],a)];S.qbm={s:q.n,a};save();qMark();qBar()}
function qMark(){const q=QR;document.querySelectorAll('.qa').forEach(e=>{const a=+e.id.slice(2);e.classList.toggle('sel',!!q.sel&&a>=q.sel[0]&&a<=q.sel[1]);e.classList.toggle('pl',q.pl>=0&&q.ay[q.pl].a==a)})}
function qBar(){const q=QR,b=$('#qbar');if(!b||!q)return;const s=q.sel||[1,q.ay.length],all=!q.sel;
b.innerHTML=`<div class=qbt><b>${all?'السورة كاملة':s[0]==s[1]?'الآية '+s[0]:`من الآية ${s[0]} إلى ${s[1]}`}</b>${q.sel?'<button onclick="QR.sel=null;qMark();qBar()">✕</button>':'<small>اضغط آية للتحديد، ثم آية أخرى لتحديد مدى</small>'}</div>
<div class=qbb>${q.pl>=0?'<button class=qp onclick=qStop()>⏹️ إيقاف</button>':`<button class=qp onclick="qPlay(${s[0]},${s[1]})">▶️ استمع</button>`}${trkOn()?TKQK.map(([k,e,n2,c])=>`<button style="--c:${c}" onclick="qLog('${k}')">${e} ${n2.split(' ')[0]}</button>`).join(''):''}</div>`}
function qLog(k){const q=QR,s=q.sel||[1,q.ay.length];const d=tkGet(tkDay(0),1);d.q=d.q||[];d.q.push({k,s:q.n-1,a:s[0],b:s[1]});save();const K=TKQK.find(t=>t[0]==k);kSfx&&kSfx('win');toast(`✅ سُجّل في متابعتك: ${K[2]} — ${QSUR[q.n-1][0]} (${s[1]-s[0]+1} آية)`)}
function qPlay(a,b){const q=QR;if(!q)return;qStop();q.end=b;q.pl=q.ay.findIndex(x=>x.a==a);qNext(0)}
function qNext(step){const q=QR;if(!q||!$('#qbox'))return qStop();q.pl+=step;const x=q.ay[q.pl];if(!x||x.a>q.end){q.pl=-1;qMark();qBar();return}
qMark();qBar();const e=$('#qa'+x.a);if(e)e.scrollIntoView({block:'center',behavior:'smooth'});
const au=q.au=new Audio(x.au);au.onended=()=>qNext(1);au.onerror=()=>{toast('⚠️ تعذّر تشغيل التلاوة — تحقق من الإنترنت');qStop()};au.play().catch(()=>qStop());S.qbm={s:q.n,a:x.a};save()}
function qStop(){const q=QR;if(q&&q.au){try{q.au.pause()}catch(e){}q.au=null}if(q&&q.pl>=0){q.pl=-1;qMark();qBar()}}
