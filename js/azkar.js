// ===== نجوم الضرب — js/azkar.js: 📿 الأذكار والمسبحة الإلكترونية والصلاة على النبي <span class=saw>ﷺ</span> =====
// المسبحة: عدّاد لكل ذكر في اليوم (S.trk[يوم].sb). الصلاة على النبي <span class=saw>ﷺ</span>: كل 100 صلاة = ذهب (حتى حدّ يومي).
const AZSW=20,AZSWMAX=10; // ذهب لكل 100 صلاة على النبي <span class=saw>ﷺ</span> • أقصى عدد مكافآت في اليوم
const AZS=[['sw','اللهم صلِّ وسلِّم على نبينا محمد <span class=saw>ﷺ</span>'],['sb','سبحان الله'],['hm','الحمد لله'],['kb','الله أكبر'],['th','لا إله إلا الله'],['sbh','سبحان الله وبحمده'],['st','أستغفر الله وأتوب إليه'],['hq','لا حول ولا قوة إلا بالله']];
// الأذكار (من الأذكار الصحيحة المشهورة، حصن المسلم). q:[سورة,آية] تفتح المصحف بدل كتابة النص.
const AZM={
m:[['أصبحنا وأصبح الملك لله، والحمد لله، لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير',1],
['اللهم بك أصبحنا، وبك أمسينا، وبك نحيا، وبك نموت، وإليك النشور',1],
['اللهم أنت ربي لا إله إلا أنت، خلقتني وأنا عبدك، وأنا على عهدك ووعدك ما استطعت، أعوذ بك من شر ما صنعت، أبوء لك بنعمتك عليّ، وأبوء بذنبي فاغفر لي، فإنه لا يغفر الذنوب إلا أنت',1,'سيد الاستغفار'],
['بسم الله الذي لا يضر مع اسمه شيء في الأرض ولا في السماء وهو السميع العليم',3],
['رضيت بالله ربًّا، وبالإسلام دينًا، وبمحمد <span class=saw>ﷺ</span> نبيًّا',3],
['حسبي الله لا إله إلا هو، عليه توكلت وهو رب العرش العظيم',7],
['يا حي يا قيوم برحمتك أستغيث، أصلح لي شأني كله، ولا تكلني إلى نفسي طرفة عين',1],
['سبحان الله وبحمده',100],
['آية الكرسي',1,'',[2,255]],['سورة الإخلاص والمعوذتين',3,'',[112,1]]],
e:[['أمسينا وأمسى الملك لله، والحمد لله، لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير',1],
['اللهم بك أمسينا، وبك أصبحنا، وبك نحيا، وبك نموت، وإليك المصير',1],
['اللهم أنت ربي لا إله إلا أنت، خلقتني وأنا عبدك، وأنا على عهدك ووعدك ما استطعت، أعوذ بك من شر ما صنعت، أبوء لك بنعمتك عليّ، وأبوء بذنبي فاغفر لي، فإنه لا يغفر الذنوب إلا أنت',1,'سيد الاستغفار'],
['أعوذ بكلمات الله التامات من شر ما خلق',3],
['بسم الله الذي لا يضر مع اسمه شيء في الأرض ولا في السماء وهو السميع العليم',3],
['رضيت بالله ربًّا، وبالإسلام دينًا، وبمحمد <span class=saw>ﷺ</span> نبيًّا',3],
['حسبي الله لا إله إلا هو، عليه توكلت وهو رب العرش العظيم',7],
['سبحان الله وبحمده',100],
['آية الكرسي',1,'',[2,255]],['سورة الإخلاص والمعوذتين',3,'',[112,1]]],
p:[['أستغفر الله',3],['اللهم أنت السلام ومنك السلام، تباركت يا ذا الجلال والإكرام',1],
['سبحان الله',33],['الحمد لله',33],['الله أكبر',33],
['لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير',1,'تمام المئة'],
['آية الكرسي',1,'',[2,255]]]};
const AZT=[['tb','📿 المسبحة'],['m','🌅 الصباح'],['e','🌙 المساء'],['p','🕌 بعد الصلاة']];
function azDay(){const d=tkGet(tkDay(0),1);d.sb=d.sb||{};d.az=d.az||{};return d}
function azkar(t){clr();if(t)S.azt=t;t=S.azt||'tb';const d=azDay();
let body='';if(t=='tb'){const k=S.azk||'sw',n=d.sb[k]||0,goal=S.azg??33,sw=d.sb.sw||0;
 body=`<div class=azsel>${AZS.map(([q,txt])=>`<button class="${k==q?'on':''}" onclick="S.azk='${q}';save();azkar()">${txt}${d.sb[q]?` <small>${d.sb[q]}</small>`:''}</button>`).join('')}</div>
<div class=azgo><span>الهدف:</span>${[33,100,1000,0].map(g=>`<button class="${goal==g?'on':''}" onclick="S.azg=${g};save();azkar()">${g||'∞'}</button>`).join('')}</div>
<button class=azbig id=azb onclick="azTap()"><small>${AZS.find(x=>x[0]==k)[1]}</small><b id=azn>${goal?n%goal||(n&&n%goal==0?goal:0):n}</b><em id=azr>${goal?`الدورة ${Math.floor(n/goal)+(n%goal?1:0)||1} • المجموع اليوم ${n}`:`المجموع اليوم ${n}`}</em></button>
<div class=azsw>🪙 كل 100 صلاة على النبي <span class=saw>ﷺ</span> = ${AZSW} ذهبًا • اليوم: <b>${sw}</b> صلاة (${Math.min(AZSWMAX,Math.floor(sw/100))*AZSW} ذهبًا)</div>`}
else{const L=AZM[t],sl=azSlot(t);body=`<div class=azrh><span>${t=='p'?`🕌 أذكار ما بعد صلاة <b>${sl[1]}</b>`:t=='m'?'🌅 أذكار الصباح لليوم':'🌙 أذكار المساء لليوم'}</span><button class=azrs onclick="azReset('${t}')">↺ إعادة</button></div><p class=sm style="text-align:center;margin:0 0 8px">اضغط على الذكر في كل مرة تقوله، ويُطوى عند الانتهاء ✅${t=='p'?' — يتجدّد تلقائيًا بعد كل صلاة':''}</p>`+L.map(([txt,n,ttl,q],i)=>{const id=sl[0]+i,c=d.az[id]||0,done=c>=n;
 return `<div class="azc${done?' done':''}" ${q?`onclick="qRead(${q[0]},${q[1]})"`:`onclick="azDo('${id}',${n})"`}>${ttl?`<em>${ttl}</em>`:''}<p>${q?'📗 اقرأ '+txt+' من المصحف':txt}</p><span>${q?'افتح المصحف ←':done?'✅ تم':`${c} / ${n}`}</span></div>`}).join('')+`<p class=sm style="text-align:center">المصدر: الأذكار الصحيحة المشهورة (حصن المسلم).</p>`}
shell('📿 الأذكار',`<div class=aztabs>${AZT.map(([q,l])=>`<button class="${t==q?'on':''}" onclick="azkar('${q}')">${l}</button>`).join('')}</div>${body}`)}
function azTap(){const d=azDay(),k=S.azk||'sw',goal=S.azg??33;d.sb[k]=(d.sb[k]||0)+1;const n=d.sb[k];vib(15);
if(goal&&n%goal==0){vib([80,60,80]);tone(880,.12,'sine',.12);toast(`✅ أتممت ${goal}`)}else tone(520,.03,'sine',.05);
if(k=='sw'){d.sw=n;if(n%100==0&&n/100<=AZSWMAX){S.gd=GD()+AZSW;gLog(AZSW,'📿 100 صلاة على النبي ﷺ');kPop(`<div class=kpbig>📿</div><div><b>${n} صلاة على النبي <span class=saw>ﷺ</span></b><br><span class=kbig>🪙 +${AZSW}</span></div>`,'give',2500)}}
save();const e=$('#azn'),r=$('#azr');if(e){e.textContent=goal?(n%goal||goal):n;e.parentNode.classList.remove('pop');void e.offsetWidth;e.parentNode.classList.add('pop')}
if(r)r.textContent=goal?`الدورة ${Math.ceil(n/goal)} • المجموع اليوم ${n}`:`المجموع اليوم ${n}`;if(k=='sw'||n%goal==0)setTimeout(()=>{if($('#azb')&&(k=='sw'&&n%100==0||goal&&n%goal==0))azkar()},350)}
// أذكار بعد الصلاة تُحسب لكل صلاة على حدة (تتجدّد بعد كل أذان)
function azSlot(t){if(t!='p')return[t,''];let k='i',n='العشاء';try{const now=Date.now(),L=ptToday().filter(x=>x.k!='s'&&x.ad<=now);if(L.length){const x=L[L.length-1];k=x.k;n=x.n}}catch(e){}return['p'+k+'_',n]}
function azReset(t){const d=azDay(),pre=azSlot(t)[0];for(const k in d.az)if(k.startsWith(pre))delete d.az[k];save();toast('↺ أُعيدت العدّادات');azkar(t)}
function azDo(id,n){const d=azDay();const c=(d.az[id]||0)+1;if(c>n)return;d.az[id]=c;vib(15);tone(c>=n?880:520,.05,'sine',.08);save();azkar()}
// بطاقة الرئيسية
function azHome(){if(!trkOn())return '';const d=S.trk&&S.trk[tkDay(0)],sw=d&&d.sw||0,h=new Date().getHours();return `<button class=azhome onclick="azkar('${h<12?'m':h>=15&&h<21?'e':'tb'}')"><i>📿</i><span><b>الأذكار والمسبحة</b><small>${h<12?'🌅 أذكار الصباح':h>=15&&h<21?'🌙 أذكار المساء':'📿 المسبحة'} • <span class=saw>ﷺ</span> ${sw}</small></span><em>←</em></button>`}
