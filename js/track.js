// ===== نجوم الضرب — js/track.js: 📖 المتابعة اليومية (القرآن: قراءة وحفظ ومدارسة • الصلوات: حاضر وقضاء • السنن الرواتب) =====
// تُفعَّل من لوحة الإدارة: للجميع (CFG.track) أو لمستخدم بعينه (ACL.track). البيانات في S.trk وتُزامن مع الحساب.
const QSUR='الفاتحة:7,البقرة:286,آل عمران:200,النساء:176,المائدة:120,الأنعام:165,الأعراف:206,الأنفال:75,التوبة:129,يونس:109,هود:123,يوسف:111,الرعد:43,إبراهيم:52,الحجر:99,النحل:128,الإسراء:111,الكهف:110,مريم:98,طه:135,الأنبياء:112,الحج:78,المؤمنون:118,النور:64,الفرقان:77,الشعراء:227,النمل:93,القصص:88,العنكبوت:69,الروم:60,لقمان:34,السجدة:30,الأحزاب:73,سبأ:54,فاطر:45,يس:83,الصافات:182,ص:88,الزمر:75,غافر:85,فصلت:54,الشورى:53,الزخرف:89,الدخان:59,الجاثية:37,الأحقاف:35,محمد:38,الفتح:29,الحجرات:18,ق:45,الذاريات:60,الطور:49,النجم:62,القمر:55,الرحمن:78,الواقعة:96,الحديد:29,المجادلة:22,الحشر:24,الممتحنة:13,الصف:14,الجمعة:11,المنافقون:11,التغابن:18,الطلاق:12,التحريم:12,الملك:30,القلم:52,الحاقة:52,المعارج:44,نوح:28,الجن:28,المزمل:20,المدثر:56,القيامة:40,الإنسان:31,المرسلات:50,النبأ:40,النازعات:46,عبس:42,التكوير:29,الانفطار:19,المطففين:36,الانشقاق:25,البروج:22,الطارق:17,الأعلى:19,الغاشية:26,الفجر:30,البلد:20,الشمس:15,الليل:21,الضحى:11,الشرح:8,التين:8,العلق:19,القدر:5,البينة:8,الزلزلة:8,العاديات:11,القارعة:11,التكاثر:8,العصر:3,الهمزة:9,الفيل:5,قريش:4,الماعون:7,الكوثر:3,الكافرون:6,النصر:3,المسد:5,الإخلاص:4,الفلق:5,الناس:6'.split(',').map(x=>{const[n,a]=x.split(':');return[n,+a]});
const TKPR=[['f','الفجر'],['d','الظهر'],['a','العصر'],['m','المغرب'],['i','العشاء']];
const TKSN=[['fb','قبل الفجر',2],['db','قبل الظهر',4],['da','بعد الظهر',2],['ma','بعد المغرب',2],['ia','بعد العشاء',2]];
const TKQK=[['r','📖','قراءة','#3b7ddd'],['h','🧠','حفظ','#18a999'],['m','🔁','مدارسة ومراجعة','#8a63d2']];
const trkOn=()=>{const a=typeof ACL!='undefined'&&ACL?ACL.track:undefined;return a===true||(CFG.track===true&&a!==false)};
const tkDay=(o=0)=>{const d=new Date(Date.now()-o*864e5);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
let TKO=0; // كم يومًا قبل اليوم نعرض
function tkGet(k,mk){S.trk=S.trk||{};if(!S.trk[k]&&mk)S.trk[k]={q:[],p:{},sn:{}};return S.trk[k]||{q:[],p:{},sn:{}}}
function tkSave(){const K=Object.keys(S.trk||{}).sort();while(K.length>120)delete S.trk[K.shift()];save();trk()}
function tkSum(d){const pr=TKPR.filter(([k])=>d.p&&d.p[k]=='h').length,pq=TKPR.filter(([k])=>d.p&&d.p[k]=='q').length,sn=TKSN.reduce((a,[k,,n])=>a+(d.sn&&d.sn[k]?n:0),0),ay=k=>(d.q||[]).filter(x=>x.k==k).reduce((a,x)=>a+(x.b-x.a+1),0);return{pr,pq,sn,r:ay('r'),h:ay('h'),m:ay('m')}}
function tkDate(o){const d=new Date(Date.now()-o*864e5);return o==0?'اليوم':o==1?'أمس':d.toLocaleDateString('ar-SA-u-ca-gregory-nu-latn',{weekday:'long',day:'numeric',month:'long'})}
function trk(){if(!trkOn())return toast('📖 المتابعة غير مفعّلة لحسابك');clr();const k=tkDay(TKO),d=tkGet(k),s=tkSum(d),qk=S.tqk||'r';
const pRow=([p,n])=>{const v=d.p&&d.p[p];return `<div class=tpr><b>${n}</b><span><button class="${v=='h'?'on h':''}" onclick="tkPr('${p}','h')">✅ حاضر</button><button class="${v=='q'?'on q':''}" onclick="tkPr('${p}','q')">🔁 قضاء</button></span></div>`};
const qs=(d.q||[]).map((x,i)=>{const K=TKQK.find(t=>t[0]==x.k);return `<div class=tqe style="--c:${K[3]}"><i>${K[1]}</i><span><b>${K[2]}</b> سورة ${QSUR[x.s][0]} <small>${x.a==1&&x.b==QSUR[x.s][1]?'كاملة':`الآيات ${x.a}–${x.b}`} (${x.b-x.a+1} آية)</small></span><button onclick="tkQDel(${i})" aria-label="حذف">✕</button></div>`}).join('');
const L7=[...Array(7)].map((_,i)=>{const kk=tkDay(i),dd=S.trk&&S.trk[kk];const t=dd?tkSum(dd):null;return `<div class="t7${i==TKO?' on':''}" onclick="TKO=${i};trk()"><b>${i==0?'اليوم':i==1?'أمس':new Date(Date.now()-i*864e5).toLocaleDateString('ar-SA-u-ca-gregory-nu-latn',{weekday:'short'})}</b><span>🕌 ${t?t.pr+t.pq:0}/5</span><span>🌙 ${t?t.sn:0}/12</span><span>📖 ${t?t.r+t.h+t.m:0}</span></div>`}).join('');
shell('📖 متابعتي اليومية',`${ptCard()}<div class=tday><button onclick="TKO=Math.min(60,TKO+1);trk()">›</button><b>${tkDate(TKO)}<small dir=ltr>${k}</small></b><button ${TKO?'':'disabled'} onclick="TKO=Math.max(0,TKO-1);trk()">‹</button></div>
<div class=card><h3 class=th>🕌 الصلوات <small>${s.pr} حاضر${s.pq?` • ${s.pq} قضاء`:''} من 5</small></h3>${TKPR.map(pRow).join('')}<p class=sm style="margin:6px 0 0">اضغط مرة ثانية لإلغاء الاختيار.</p></div>
<div class=card><h3 class=th>🌙 السنن الرواتب <small>${s.sn} من 12 ركعة</small></h3><div class=tsn>${TKSN.map(([q,n,r])=>`<button class="${d.sn&&d.sn[q]?'on':''}" onclick="tkSn('${q}')"><b>${n}</b><small>${r} ركعات</small></button>`).join('')}</div></div>
<div class=card><h3 class=th>📖 القرآن الكريم <small>${TKQK.map(([q,e])=>`${e} ${s[q]}`).join(' • ')} آية</small></h3>${qs||'<p class=sm>لم تُسجَّل قراءة بعد لهذا اليوم.</p>'}
<div class=tqf><div class=seg>${TKQK.map(([q,e,n])=>`<button class="${qk==q?'on':''}" onclick="S.tqk='${q}';save();trk()">${e} ${n}</button>`).join('')}</div>
<select id=tqs class=nm onchange="tkQS()">${QSUR.map(([n,a],i)=>`<option value=${i}${i==(S.tqs||0)?' selected':''}>${i+1}. ${n} (${a})</option>`).join('')}</select>
<div class=tqr><label>من آية<input id=tqa class=nm inputmode=numeric dir=ltr value=1></label><label>إلى آية<input id=tqb class=nm inputmode=numeric dir=ltr value="${QSUR[S.tqs||0][1]}"></label></div>
<button class=big style="background:${TKQK.find(t=>t[0]==qk)[3]}" onclick="tkQAdd()">➕ أضف ${TKQK.find(t=>t[0]==qk)[2]}</button></div></div>
<div class=card><h3 class=th>📈 آخر 7 أيام</h3><div class=t7s>${L7}</div></div>`)}
function tkPr(p,v){const d=tkGet(tkDay(TKO),1);d.p=d.p||{};d.p[p]=d.p[p]==v?'':v;if(d.p[p]=='h')kSfx&&kSfx('card');tkSave()}
function tkSn(q){const d=tkGet(tkDay(TKO),1);d.sn=d.sn||{};d.sn[q]=d.sn[q]?0:1;tkSave()}
function tkQS(){const i=+$('#tqs').value;S.tqs=i;save();$('#tqa').value=1;$('#tqb').value=QSUR[i][1]}
function tkQAdd(){const i=+$('#tqs').value,mx=QSUR[i][1];let a=+($('#tqa').value||'').replace(/\D/g,''),b=+($('#tqb').value||'').replace(/\D/g,'');
if(!a||!b)return toast('اكتب رقم الآية');if(a>b)[a,b]=[b,a];if(b>mx)return toast(`سورة ${QSUR[i][0]} فيها ${mx} آية فقط`);
const d=tkGet(tkDay(TKO),1);d.q=d.q||[];d.q.push({k:S.tqk||'r',s:i,a,b});S.tqs=i;kSfx&&kSfx('win');toast(`✅ أُضيف: ${QSUR[i][0]} (${b-a+1} آية)`);tkSave()}
function tkQDel(i){const d=tkGet(tkDay(TKO),1);d.q.splice(i,1);tkSave()}
// بطاقة صغيرة في الرئيسية
function trkHome(){if(!trkOn())return '';const s=tkSum(tkGet(tkDay(0)));return `${ptCard()}<button class=thome onclick="TKO=0;trk()"><i>📖</i><span><b>متابعتي اليومية</b><small>🕌 ${s.pr+s.pq}/5 • 🌙 ${s.sn}/12 • 📖 ${s.r+s.h+s.m} آية</small></span><em>←</em></button>`}
// تقرير المدير لمستخدم
function trkRep(S2){const T=S2.trk||{},K=Object.keys(T).sort().reverse().slice(0,14);if(!K.length)return `<p class=sm style="text-align:center;padding:14px 0">لم يسجّل متابعة بعد${S2.trk?'':' (تأكد أن المتابعة مفعّلة له)'}</p>`;
return K.map(k=>{const d=T[k],s=tkSum(d);return `<div class=rps><div class=rpsh><b>${k}</b><em>🕌 ${s.pr}${s.pq?'+'+s.pq+' قضاء':''}/5 • 🌙 ${s.sn}/12</em></div><div class=rpsg>${TKPR.map(([p,n])=>`<span>${n} ${d.p&&d.p[p]=='h'?'✅':d.p&&d.p[p]=='q'?'🔁':'⬜'}</span>`).join('')}</div>
${(d.q||[]).length?`<small class=sm>${d.q.map(x=>{const K2=TKQK.find(t=>t[0]==x.k);return `${K2[1]} ${QSUR[x.s][0]} ${x.a}–${x.b}`}).join(' • ')}</small>`:''}</div>`}).join('')}
