// ===== نجوم الضرب — js/adhan.js: 🕌 مواقيت الأذان والإقامة بحسب المنطقة (حساب فلكي داخل البرنامج، بلا إنترنت) =====
// يظهر مع «المتابعة اليومية» (trkOn). الإعدادات في S.pt = {lat,lng,n,m,iq:{f,d,a,m,i},al}
const PTC=[['مكة المكرمة',21.4225,39.8262],['المدينة المنورة',24.4672,39.6024],['الرياض',24.7136,46.6753],['جدة',21.4858,39.1925],['الدمام',26.4207,50.0888],['الخبر',26.2172,50.1971],['الأحساء',25.3833,49.5833],['بريدة',26.326,43.975],['الطائف',21.2703,40.4158],['تبوك',28.3835,36.5662],['حائل',27.5114,41.7208],['أبها',18.2164,42.5053],['خميس مشيط',18.3,42.7333],['جازان',16.8892,42.5511],['نجران',17.4924,44.1277],['الباحة',20.0129,41.4677],['سكاكا',29.9697,40.2064],['عرعر',30.9753,41.0381],['ينبع',24.089,38.0618],['الكويت',29.3759,47.9774],['الدوحة',25.2854,51.531],['المنامة',26.2285,50.586],['دبي',25.2048,55.2708],['أبوظبي',24.4539,54.3773],['مسقط',23.588,58.3829],['عمّان',31.9454,35.9284],['دمشق',33.5138,36.2765],['حلب',36.2021,37.1343],['حمص',34.7324,36.7137],['اللاذقية',35.5317,35.7901],['بيروت',33.8938,35.5018],['القدس',31.7683,35.2137],['القاهرة',30.0444,31.2357],['بغداد',33.3152,44.3661],['إسطنبول',41.0082,28.9784]];
const PTM={uq:['أم القرى',18.5,'90m'],mwl:['رابطة العالم الإسلامي',18,17],eg:['الهيئة المصرية',19.5,17.5],kr:['كراتشي',18,18]};
const PTN=[['f','الفجر'],['s','الشروق'],['d','الظهر'],['a','العصر'],['m','المغرب'],['i','العشاء']];
const PTIQ={f:25,d:20,a:20,m:10,i:20};
function ptCfg(){S.pt=S.pt||{};const p=S.pt;if(p.lat==null){p.lat=PTC[2][1];p.lng=PTC[2][2];p.n=PTC[2][0]}p.m=p.m||'uq';p.iq=Object.assign({},PTIQ,p.iq||{});if(p.al==null)p.al=1;return p}
// حساب المواقيت (ساعات عشرية بتوقيت الجهاز) — الطريقة الفلكية المعروفة (praytimes)
function ptCalc(date,lat,lng,m){const R=Math.PI/180,sin=x=>Math.sin(x*R),cos=x=>Math.cos(x*R),tan=x=>Math.tan(x*R),asin=x=>Math.asin(x)/R,acos=x=>Math.acos(Math.max(-1,Math.min(1,x)))/R,atan2=(y,x)=>Math.atan2(y,x)/R,fix=(a,b)=>a-b*Math.floor(a/b);
let y=date.getFullYear(),mo=date.getMonth()+1;const dd=date.getDate();if(mo<=2){y--;mo+=12}const A=Math.floor(y/100),B=2-A+Math.floor(A/4),jd=Math.floor(365.25*(y+4716))+Math.floor(30.6001*(mo+1))+dd+B-1524.5-lng/360;
const tz=-new Date(date.getFullYear(),date.getMonth(),dd,12).getTimezoneOffset()/60;
const sun=t=>{const D=jd-2451545+t,g=fix(357.529+.98560028*D,360),q=fix(280.459+.98564736*D,360),L=fix(q+1.915*sin(g)+.02*sin(2*g),360),e=23.439-.00000036*D,RA=fix(atan2(cos(e)*sin(L),cos(L))/15,24);return{d:asin(sin(e)*sin(L)),eq:q/15-RA}};
const noon=t=>fix(12-sun(t/24).eq,24),T=(a,t,ccw)=>{const s=sun(t/24),n=noon(t),v=acos((-sin(a)-sin(s.d)*sin(lat))/(cos(s.d)*cos(lat)))/15;return n+(ccw?-v:v)},
asr=t=>{const s=sun(t/24),a=-Math.atan(1/(1+tan(Math.abs(lat-s.d))))/R;return T(a,t)};
const M=PTM[m]||PTM.uq;let r={f:T(M[1],5,1),s:T(.833,6,1),d:noon(12),a:asr(13),m:T(.833,18)};
for(let k=0;k<2;k++)r={f:T(M[1],r.f,1),s:T(.833,r.s,1),d:noon(r.d),a:asr(r.a),m:T(.833,r.m)};
let ram=false;try{ram=new Intl.DateTimeFormat('en-u-ca-islamic-umalqura',{month:'numeric'}).format(date).replace(/\D/g,'')=='9'}catch(e){}
r.i=M[2]=='90m'?r.m+(ram?2:1.5):T(M[2],r.m+1.5);
const adj=tz-lng/15;for(const k in r)r[k]=r[k]+adj;r.d+=1/60;r.m+=1/60;return r}
const ptHM=h=>{h=((h%24)+24)%24;let H=Math.floor(h),mi=Math.round((h-H)*60);if(mi==60){H=(H+1)%24;mi=0}const pm=H>=12,h12=H%12||12;return `${h12}:${String(mi).padStart(2,'0')} ${pm?'م':'ص'}`};
function ptToday(o=0){const p=ptCfg(),d=new Date(Date.now()+o*864e5);d.setHours(12,0,0,0);const t=ptCalc(d,p.lat,p.lng,p.m),base=new Date(d);base.setHours(0,0,0,0);const at=h=>base.getTime()+h*36e5;
return PTN.map(([k,n])=>({k,n,ad:at(t[k]),iq:k=='s'?null:at(t[k])+p.iq[k]*6e4}))}
function ptNext(){const now=Date.now();for(const o of[0,1])for(const x of ptToday(o))if(x.k!='s'&&x.ad>now)return x;return null}
const ptLeft=ms=>{const m=Math.max(0,Math.round(ms/6e4)),h=Math.floor(m/60);return h?`${h} س ${m%60} د`:`${m} دقيقة`};
// الصفحة
function adhan(){const p=ptCfg(),L=ptToday(),nx=ptNext(),now=Date.now(),cur=[...L].reverse().find(x=>x.k!='s'&&x.ad<=now&&x.iq>now);
shell('🕌 مواقيت الصلاة',`<div class=ptnext>${cur?`<small>⏳ الإقامة لصلاة ${cur.n} بعد</small><b id=ptcd>${ptLeft(cur.iq-now)}</b>`:nx?`<small>الصلاة القادمة${new Date(nx.ad).getDate()!=new Date().getDate()?' (غدًا)':''}</small><b>${nx.n} <span>${ptHM((nx.ad-new Date(nx.ad).setHours(0,0,0,0))/36e5)}</span></b><em id=ptcd>بعد ${ptLeft(nx.ad-now)}</em>`:''}<p>🗓️ ${hijri()} • ${new Date().toLocaleDateString('ar-SA-u-ca-gregory-nu-latn',{weekday:'long',day:'numeric',month:'long'})}<br>📍 ${esc(p.n||'موقعي')} • ${PTM[p.m][0]}</p></div>
<div class=card><div class="pttbl"><span class=h>الصلاة</span><span class=h>الأذان</span><span class=h>الإقامة</span>${L.map(x=>{const d0=new Date(x.ad).setHours(0,0,0,0),on=nx&&nx.k==x.k&&new Date(nx.ad).getDate()==new Date(x.ad).getDate();return `<span class="${on?'on':''}"><b>${x.k=='s'?'☀️':'🕌'} ${x.n}</b></span><span class="${on?'on':''}">${ptHM((x.ad-d0)/36e5)}</span><span class="${on?'on':''}">${x.iq?ptHM((x.iq-d0)/36e5):'—'}</span>`}).join('')}</div></div>
<div class=card><h3 style="margin-top:0">📍 المنطقة</h3><button class=big style="background:#18a999" onclick=ptGeo()>📍 استخدم موقعي الحالي</button>
<select class=nm onchange="ptCity(this.value)"><option value="">— أو اختر مدينة —</option>${PTC.map(([n],i)=>`<option value=${i}${p.n==n?' selected':''}>${n}</option>`).join('')}</select>
<h3>🧭 طريقة الحساب</h3><select class=nm onchange="S.pt.m=this.value;save();adhan()">${Object.entries(PTM).map(([k,v])=>`<option value=${k}${p.m==k?' selected':''}>${v[0]}</option>`).join('')}</select>
<h3>⏱️ الإقامة بعد الأذان (بالدقائق)</h3><div class=ptiq>${PTN.filter(x=>x[0]!='s').map(([k,n])=>`<label>${n}<input class=nm inputmode=numeric dir=ltr value=${p.iq[k]} onchange="S.pt.iq.${k}=Math.max(0,Math.min(90,+this.value||0));save();adhan()"></label>`).join('')}</div>
<h3>🔔 التنبيه</h3><div class=seg><button class="${p.al?'on':''}" onclick="S.pt.al=1;save();adhan()">🔊 تنبيه بصوت عند الأذان والإقامة</button><button class="${p.al?'':'on'}" onclick="S.pt.al=0;save();adhan()">🔕 بلا تنبيه</button></div>
<p class=sm>يعمل التنبيه والبرنامج مفتوح. الأوقات محسوبة فلكيًا وقد تختلف دقيقة أو دقيقتين عن تقويم مسجدك؛ اضبط الإقامة بحسبه.</p></div>`);
clearInterval(PTI2);PTI2=setInterval(()=>{if(!$('#ptcd'))return clearInterval(PTI2);const n2=ptNext(),c2=ptToday().reverse().find(x=>x.k!='s'&&x.ad<=Date.now()&&x.iq>Date.now()),e=$('#ptcd');if(c2)e.textContent=ptLeft(c2.iq-Date.now());else if(n2)e.textContent='بعد '+ptLeft(n2.ad-Date.now())},20000)}
let PTI2=0;
function ptCity(i){if(i==='')return;const c=PTC[+i];S.pt.lat=c[1];S.pt.lng=c[2];S.pt.n=c[0];save();toast('📍 '+c[0]);adhan()}
function ptGeo(){if(!navigator.geolocation)return toast('⚠️ الجهاز لا يدعم تحديد الموقع');toast('📍 جارٍ تحديد موقعك…');navigator.geolocation.getCurrentPosition(pos=>{const c=pos.coords;
let best=PTC[0],bd=1e9;for(const x of PTC){const dd=Math.hypot(x[1]-c.latitude,(x[2]-c.longitude)*Math.cos(c.latitude*Math.PI/180));if(dd<bd){bd=dd;best=x}}
S.pt.lat=+c.latitude.toFixed(4);S.pt.lng=+c.longitude.toFixed(4);S.pt.n=bd<.5?best[0]:'موقعي الحالي';save();toast('✅ تم تحديد موقعك');adhan()},e=>toast('⚠️ لم يُسمح بتحديد الموقع — اختر مدينتك من القائمة'),{timeout:15000,maximumAge:36e5})}
// بطاقة صغيرة في الرئيسية وصفحة المتابعة
function ptCard(){if(!trkOn())return '';const nx=ptNext();if(!nx)return '';return `<button class=ptcard onclick=adhan()><i>🕌</i><span><b>${nx.n} ${ptHM((nx.ad-new Date(nx.ad).setHours(0,0,0,0))/36e5)}</b><small>بعد ${ptLeft(nx.ad-Date.now())} • ${esc(ptCfg().n||'')} • 🗓️ ${hijri()}</small></span><em>←</em></button>`}
// التنبيه عند الأذان والإقامة (والبرنامج مفتوح)
function ptTick(){try{if(!trkOn())return;const p=ptCfg();if(!p.al)return;const now=Date.now(),day=tkDay(0);S.ptd=S.ptd&&S.ptd.day==day?S.ptd:{day,x:{}};
for(const x of ptToday()){if(x.k=='s')continue;for(const[t,kind]of[[x.ad,'a'],[x.iq,'q']]){const id=x.k+kind;if(now>=t&&now-t<5*6e4&&!S.ptd.x[id]){S.ptd.x[id]=1;save();ptAlert(x,kind)}}}}catch(e){}}
function ptAlert(x,kind){const a=kind=='a';[0,.5,1,1.6,2.1,2.6].forEach((t,i)=>tone([659,784,880,784,659,880][i],.45,'sine',.16,t));vib([300,150,300]);
kPop(`<div class=kpbig>🕌</div><div><b>${a?'حان الآن موعد أذان '+x.n:'حان وقت إقامة صلاة '+x.n}</b><br><small>${a?'الإقامة بعد '+S.pt.iq[x.k]+' دقيقة':'قُم إلى الصلاة 🤲'}</small></div>`,'turn',8000);
setTimeout(()=>{try{speak(a?`حان الآن موعد أذان صلاة ${x.n}`:`حان وقت إقامة صلاة ${x.n}`)}catch(e){}},3200);
try{if(document.hidden&&Notification.permission=='granted'&&navigator.serviceWorker)navigator.serviceWorker.ready.then(r=>r.showNotification(a?'🕌 أذان '+x.n:'🕌 إقامة '+x.n,{body:a?'حان الآن موعد أذان '+x.n:'حان وقت إقامة الصلاة',icon:'icons/icon-192.png',tag:'pt'+x.k+kind}))}catch(e){}}
setInterval(ptTick,20000);setTimeout(ptTick,4000);
