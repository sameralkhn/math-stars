// ===== نجوم الضرب — js/nav.js: صفحة الألعاب، رسوم الدخول، التنقل وزر الرجوع، نافذة التأكيد ask() =====
// ===== صفحة الألعاب =====
// صفحة الألعاب: أقسام منظّمة، وبطاقات بنفس الحجم والتصميم، ولكل قسم لون واحد
// القسم الأول: ألعاب جمع الذهب (مجانية دائمًا). بقية الأقسام: ألعاب تصرف فيها ذهبك.
const GEARN=['contest','cards'];
const GSEC=[['🪙','اجمع الذهب — مجانًا','#18a999',[['contest','🏆','تجميع الذهب','12 لعبة: وحدك أو مع أصدقائك'],['cards','🎴','البطاقات','🪙 لكل بطاقة تعرفها']]],
['🃏','ألعاب جماعية','#f0a400',[['cardsHome','🃏','آخر ورقة','أوراق جماعية'],['tarneeb','♠️','الطرنيب','4 لاعبين'],['xo','❌','إكس أو','مع صديق أو الكمبيوتر'],['c4','🔴','الأربعة تربح','صُفّ 4 أقراص'],['idris','🪨','إدريس','لعبة الحصى الشعبية'],['wchain','🔗','سلسلة الكلمات','غرفة لعدة لاعبين']]],
['🏃','مغامرات','#ff6b5b',[['journey','🐰','رحلة الجزر','اقفز بين الجزر'],['dino','🦖','الهروب من الديناصور','حلّ لتركض أسرع'],['snake','🐛','الدودة','كُل الجواب الصحيح'],['tank','🪖','الدبابة','احمِ النسر 🦅'],['catg','🐱','القطة والسمك','أطعمها بالإجابات'],['ball','🔴','الكرة النطّاطة','دحرج وانطّ وأجب']]],
['🧩','تفكير','#8a63ff',[['quiz','🧠','اختبار النجوم','10 أسئلة'],['arrows','🏹','متاهة الأسهم','لغز وطاقة']]]];
// ألعاب صارت داخل «تجميع الذهب» فقط (لا تظهر مكررة في القائمة) — تبقى هنا لأسمائها
const GHID=[['race','🏎️','سباق السيارات'],['balloons','🎈','فرقعة البالونات'],['meteor','☄️','حارس الأرض'],['tfg','✅','صح أم خطأ'],['frog','🐸','قفزة الضفدع'],['match','🎴','لعبة الذاكرة'],['tower','🏗️','برج المكعبات'],['seqg','🪜','السلسلة المفقودة'],['letterg','🔤','الحرف الناقص'],['wordg','🔠','كوّن الكلمات']];
const GSECP=()=>GSEC.slice(1);
const GDEF={cardsHome:1500,tarneeb:1500,c4:500,ball:250},GINT=['cardsHome','tarneeb','contest'];
const gFee=f=>{if(GEARN.includes(f))return 0;const v=((typeof CFG=='object'&&CFG.fees)||{})[f];return v==null?(GDEF[f]||0):Math.max(0,v|0)};
const RWP=1.25,gRw=fee=>Math.round(fee*RWP);
function gFeeSet(f){FEE=gFee(f);BONUS=gRw(FEE)}
const gName=f=>{for(const s of GSEC)for(const g of s[3])if(g[0]==f)return g[1]+' '+g[2];for(const g of GHID)if(g[0]==f)return g[1]+' '+g[2];return f};
let GPAY=null;
// دفع رسوم مرة واحدة لكل مشاركة فعلية (لا عند فتح الصفحة)
async function gPay(f,key){const fee=gFee(f);if(!fee)return true;S.gpk=S.gpk||[];if(S.gpk.includes(key))return true;const g=GD();
if(g<fee){kPop(`🔒 <b>${esc(gName(f))}</b> <small>المشاركة بـ 🪙 ${fee.toLocaleString('en')} — معك 🪙 ${g.toLocaleString('en')}</small>`,'turn',3500);return false}
if(!await ask(`ادفع <b>🪙 ${fee.toLocaleString('en')}</b> للمشاركة<br><small>رصيدك الآن: 🪙 ${g.toLocaleString('en')}</small>`,{icon:gName(f).split(' ')[0],title:esc(gName(f).split(' ').slice(1).join(' ')),ok:'🎟️ ادفع وشارك',no:'لاحقًا'}))return false;
if(GD()<fee)return false;S.gd=GD()-fee;gLog(-fee,'🎟️ مشاركة '+gName(f));S.gpk=[key,...S.gpk].slice(0,40);save();toast(`🎟️ دفعت 🪙 ${fee.toLocaleString('en')}`);return true}
function gWinPay(f){if(!GPAY||GPAY.f!=f)return;const rw=gRw(GPAY.fee);GPAY=null;S.gd=GD()+rw;gLog(rw,'🏆 '+gName(f)+' — مكافأة الفوز');save();later(()=>kPop(`🏆 <b>مكافأة الفوز</b> <small>+🪙 ${rw.toLocaleString('en')}</small>`,'turn',2500),900)}
async function gEnter(f){const fee=gFee(f);if(!fee||GINT.includes(f))return window[f]();const g=GD();
if(g<fee){if(giftOK()){if(await ask(`الدخول بـ <b>🪙 ${fee.toLocaleString('en')}</b> — معك 🪙 ${g.toLocaleString('en')}.<br><small>اجمع المزيد من الألعاب المجانية 💪 أو اطلب هدية من صديق.</small>`,{icon:'🔒',title:esc(gName(f)),ok:'🙏 اطلب من صديق',no:'حسنًا'}))gifts(fee-g);return}return kPop(`🔒 <b>${esc(gName(f))}</b> <small>الدخول بـ 🪙 ${fee.toLocaleString('en')} — معك 🪙 ${g.toLocaleString('en')}. اجمع المزيد من الألعاب المجانية 💪</small>`,'turn',3500)}
if(!await ask(`ادفع <b>🪙 ${fee.toLocaleString('en')}</b> لتدخل اللعبة${['xo','c4','idris','wchain'].includes(f)?`<br><small>🏆 إن فزت تأخذ 🪙 ${gRw(fee).toLocaleString('en')}</small>`:''}<br><small>رصيدك الآن: 🪙 ${g.toLocaleString('en')}</small>`,{icon:gName(f).split(' ')[0],title:esc(gName(f).split(' ').slice(1).join(' ')),ok:'🎟️ ادفع وادخل',no:'لاحقًا'}))return;if(GD()<fee)return;
S.gd=g-fee;gLog(-fee,'🎟️ دخول '+gName(f));GPAY={f,fee};save();toast(`🎟️ دفعت 🪙 ${fee.toLocaleString('en')}`);window[f]()}
// 🪙 بطاقة «اجمع الذهب مجانًا» في أعلى الرئيسية وصفحة الألعاب
function earnHero(home){return `<div class=ehero><div class=ehtop><span class=ehcoin>🪙</span><div><b>اجمع الذهب مجانًا</b><small>العب هنا واجمع الذهب، ثم اصرفه في الألعاب 🎮</small></div>${0?`<span class=ehbal>🪙 ${GD().toLocaleString('en')}</span>`:''}</div>
<div class=ehbtns><button onclick="gEnter('contest')"><i>🏆</i><b>تجميع الذهب</b><small>12 لعبة • وحدك أو مع أصدقائك</small></button><button onclick="gEnter('cards')"><i>🎴</i><b>البطاقات</b><small>🪙 لكل بطاقة تعرفها</small></button></div>${home?`<button class=ehgames onclick="games()"><span class=ehgt><b>🎮 الألعاب</b><small>اصرف ذهبك 🪙 والعب مع أصدقائك</small></span><span class=ehgic>${['🃏','♠️','🔴','❌','🪨','🦖','🐛','🪖'].map((e,i)=>`<i style="--i:${i}">${e}</i>`).join('')}</span><em>←</em></button>`:''}</div>`}
function games(){clr();const sc=cur?(S.scope=='one'||cur==1?'جدول '+cur:'الجداول 1–'+cur):'كل الجداول';
shell('الألعاب 🎮',`<button class="big chcta" onclick="chHome()">🏁 غرف التحدي — العب أي لعبة مع أصدقائك</button><div class=gstat><span class=gsav>${AV()}</span><div><b>${esc(NM())}</b><small>🎯 ${sc}</small></div><span class=gsg onclick=gifts() style=cursor:pointer title=الهدايا>🪙 ${GD().toLocaleString('en')} 🎁</span><span class=gsb>🦘 ${BK()}</span></div>
${GSECP().map(([ic,t,col,L],si0)=>{const si=si0+1;return `<h3 class=gsh style="--c:${col}"><span>${ic}</span>${t}</h3>${si==0?'<p class=gsub>اجمع الذهب هنا 💪 ثم اصرفه في الألعاب بالأسفل 👇</p>':si==1?'<p class=gsub>🎟️ ألعاب تدخلها بالذهب الذي جمعته</p>':''}<div class=ggd>${L.map(([f,e,n,d])=>`<button class="gt${si==0?' gearn':''}" style="--c:${col}" onclick="gEnter('${f}')"><i>${e}</i><b>${n}</b><small>${d}</small>${si==0?'<em class="gfee gfree">مجانًا</em>':gFee(f)>0?`<em class=gfee>🪙 ${gFee(f).toLocaleString('en')}</em>`:''}</button>`).join('')}</div>`}).join('')}`)}
// ===== التنقّل وزر الرجوع (السحب للخلف) =====
// المستوى 0: الرئيسية، 1: الصفحات، 2: الألعاب داخل «الألعاب». الرجوع يعيد للمستوى السابق، ومن الرئيسية يخرج مباشرة.
const LV={trk:1,adhan:1,quran:1,qRead:2,qPage:2,qImg:2,azkar:1,notes:1,admin:2,ledger:1,cpHist:'r',learn:1,cards:1,shop:'r',settings:'r',garage:'r',acc:1,games:1,contest:2,tarneeb:2,xo:2,c4:2,chHome:2,idris:2,dino:2,snake:2,tank:2,ball:2,catg:2,arrows:2,cardsHome:2,frog:2,tower:2,meteor:2,tfg:2,seqg:2,letterg:2,wordg:2,wchain:2,wRejView:'r',journey:2,race:2,balloons:2,quiz:2,match:2,collect:'r'},ORIG={};
const curD=()=>(history.state&&history.state.d)||0;
function leaveGame(){try{if(J)J.on=0;if(RC)RC.on=0}catch(e){}try{if(document.fullscreenElement)document.exitFullscreen();screen.orientation.unlock()}catch(e){}}
ORIG.home=home;home=function(){const d=curD();if(d>0){history.go(-d);return}leaveGame();ORIG.home()};
// (لفّ دوال LV لزر الرجوع موجود في js/boot.js لأنه يجب أن يعمل بعد تحميل كل الملفات)
// BACKHOOK: شاشة داخلية (مثل نافذة اختيار اللون أو جولة أوراق جارية) تلتقط زر الرجوع بدل مغادرة الصفحة
let BACKHOOK=null;
// نافذة تأكيد داخل البرنامج بدل نافذة المتصفح
function ask(msg,o){o=o||{};return new Promise(res=>{const old=$('.askw');if(old&&old._no)old._no();const w=document.createElement('div');w.className='askw';
w.innerHTML=`<div class="askc${o.danger?' dng':''}"><div class=aski>${o.icon||(o.danger?'⚠️':'🤔')}</div>${o.title?`<h3>${o.title}</h3>`:''}<p>${msg}</p><div class=askb><button class=asky>${o.ok||'نعم'}</button><button class=askn>${o.no||'إلغاء'}</button></div></div>`;
let done=0;const end=v=>{if(done)return;done=1;w.classList.remove('show');setTimeout(()=>w.remove(),220);res(v)};w._no=()=>end(false);
w.querySelector('.asky').onclick=()=>{tone(880,.08,'triangle',.12);end(true)};w.querySelector('.askn').onclick=()=>end(false);w.onclick=e=>{if(e.target==w)end(false)};
document.body.appendChild(w);requestAnimationFrame(()=>w.classList.add('show'))})}
function backGuard(fn){if(!BACKHOOK)history.pushState(Object.assign({},history.state,{g:1}),'');BACKHOOK=fn}
const BNOOP=()=>{};function backRelease(){if(BACKHOOK&&BACKHOOK!==BNOOP){BACKHOOK=BNOOP;history.back()}}
addEventListener('popstate',e=>{try{if(!BACKHOOK&&TRK.g)trkGame(null)}catch(x){}const ks=$('.ksheetw');if(ks)ks.remove();const am=$('.askw');if(am&&am._no)am._no();if(BACKHOOK){const f=BACKHOOK;BACKHOOK=null;return f()}clr();leaveGame();const st=e.state;if(!st||!st.d)return ORIG.home();(ORIG[st.s]||ORIG.home)()});
/* v1: لعبة الحرف الناقص — بنك الكلمات والمساعدات */
const LTW=[['🍎','تفاحة'],['🍌','موزة'],['🐱','قطة'],['🦁','أسد'],['☀️','شمس'],['🌙','قمر'],['📖','كتاب'],['🏫','مدرسة'],['🚗','سيارة'],['✈️','طائرة'],['🌹','وردة'],['🦋','فراشة'],['🐟','سمكة'],['🐴','حصان'],['🐫','جمل'],['🐘','فيل'],['🦆','بطة'],['🐔','دجاجة'],['⭐','نجمة'],['🌳','شجرة'],['🏠','بيت'],['✏️','قلم'],['⏰','ساعة'],['📱','هاتف'],['⚽','كرة'],['🎈','بالون'],['🍇','عنب'],['🍊','برتقال'],['🍉','بطيخ'],['🥕','جزر'],['🥛','حليب'],['🍞','خبز'],['🧀','جبن'],['🥚','بيضة'],['🚲','دراجة'],['🚢','سفينة'],['🚆','قطار'],['🔑','مفتاح'],['👓','نظارة'],['👑','تاج'],['❄️','ثلج'],['🌧️','مطر'],['🔥','نار'],['☁️','سحابة'],['🐸','ضفدع'],['🐰','أرنب'],['🐒','قرد'],['🦒','زرافة'],['🐻','دب'],['🐝','نحلة'],['🐢','سلحفاة'],['👟','حذاء'],['🔔','جرس'],['⛺','خيمة'],['⛰️','جبل'],['🍓','فراولة'],['🍋','ليمون'],['🥒','خيار'],['🍅','طماطم'],['🌽','ذرة'],['🐑','خروف'],['🐄','بقرة'],['🐺','ذئب'],['🦅','نسر'],['🐧','بطريق'],['🦈','قرش'],['🐙','أخطبوط']];
const LTA='ابتثجحخدذرزسشصضطظعغفقكلمنهوي',LTG=['بتثني','جحخ','دذ','رز','سش','صض','طظ','عغ','فق','كل','مه'];
const shR=(a,r)=>a.map(x=>[r(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);
