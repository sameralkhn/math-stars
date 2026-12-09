// ===== نجوم الضرب — games/cards.js: لعبة «آخر ورقة» 🃏: الأوراق، القواعد kMove0، الكمبيوتر، الواجهة، الغرف =====
// ===== لعبة «آخر ورقة» 🃏 (لعبة أوراق ألوان وأرقام) =====
// الدخول برسوم يحددها المدير، والفائز يأخذ مكافأة = الرسوم + 25% (لا تُسترد الرسوم، ولا يأخذ من ذهب الآخرين). ضد الكمبيوتر، أو مع العائلة من عدة أجوال (rooms/{code} بنوع cards)
let FEE=1500,BONUS=1875;const KC={r:'#e8453c',y:'#ffc531',g:'#18a959',b:'#2e8bff',p:'#8e3fd1'},KN={r:'أحمر',y:'أصفر',g:'أخضر',b:'أزرق',p:'بنفسجي'};
let KG=null;
function kDeck(c5){const d=[];for(const c of c5?'rygbp':'rygb'){d.push(c+'0');for(let k=0;k<2;k++){for(let n=1;n<=9;n++)d.push(c+n);d.push(c+'S',c+'R',c+'D',c+'D')}}for(let k=0;k<4;k++)d.push('W','W','W4','W4','WX','WR','WS');return sh(d)}
const kWild=c=>c[0]=='W',kVal=c=>c.slice(1);
const kCan=(c,st)=>kWild(c)||c[0]==st.color||kVal(c)==kVal(st.disc[st.disc.length-1]);
function kNew(ids,names,o){const c5=!!(o?o.c5:S.kc5);const st={c5,order:ids,names,hands:{},deck:kDeck(c5),disc:[],dir:1,turn:0,one:{},drew:null,winner:null,msg:'',ts:Date.now()};
ids.forEach(u=>st.hands[u]=st.deck.splice(0,5));let f;do{f=st.deck.shift();if(kWild(f)||/[SRD]/.test(kVal(f))){st.deck.push(f);f=null}}while(!f);st.disc.push(f);st.color=f[0];return st}
function kDraw(st,u,n){for(let i=0;i<n;i++){if(!st.deck.length){const top=st.disc.pop();st.deck=sh(st.disc);st.disc=[top]}if(st.deck.length)st.hands[u].push(st.deck.shift())}}
const kVic=(st,sk)=>{const n=st.order.length;return kNext(st,1+(n>1?sk%(n-1):0))};// الضحية لا يكون صاحب الدور أبدًا
const kNext=(st,k=1)=>((st.turn+st.dir*k)%st.order.length+st.order.length)%st.order.length;
// تطبيق حركة: لعب ورقة (مع لون للأوراق الملوّنة)، أو سحب، أو تمرير
// سجل الأحداث: كل حركة ناجحة تُضاف إلى st.log (آخر 80)
function kLogAdd(st,m,c){st.log=st.log||[];st.log.push({m,c:c||'',t:Date.now()});if(st.log.length>80)st.log.splice(0,st.log.length-80)}
function kMove(st,u,mv){const n0=st.disc.length,ok=kMove0(st,u,mv);if(ok)kLogAdd(st,st.msg,st.disc.length>n0?st.disc[st.disc.length-1]:(mv.t=='draw'?'draw':''));return ok}
function kMove0(st,u,mv){if(mv.t=='end'){const hu=st.order[st.turn];if(st.winner||(!st.c5&&!st.pend)||(hu!==u&&!mv.force))return false;const was=!!st.pend,sk=st.pend?st.pend.sk||0:0;delete st.pend;st.drew=null;st.turn=kNext(st,1+Math.min(sk,st.order.length-1));st.msg=st.names[hu]+(was?' أنهى دوره':' ⏱️ انتهى وقته');return true}
const me=st.order[st.turn];if(me!==u||st.winner)return false;const h=st.hands[u],nm=st.names[u];
if(mv.t=='draw'&&st.pend)return false;
if(mv.t=='draw'){if(st.drew)return false;kDraw(st,u,1);const c=h[h.length-1];if(kCan(c,st)){st.drew=c;st.msg=nm+' سحب ورقة'}else{st.drew=null;st.msg=nm+' سحب ومرّر';st.turn=kNext(st)}delete st.one[u];return true}
if(mv.t=='pass'){if(!st.drew)return false;st.drew=null;st.msg=nm+' مرّر';st.turn=kNext(st);return true}
const c=mv.c,i=h.indexOf(c);if(i<0||!kCan(c,st)||(st.drew&&c!==st.drew))return false;const pn=st.pend?st.pend.n:0;let sk=st.pend?st.pend.sk||0:0;delete st.pend;h.splice(i,1);st.disc.push(c);st.drew=null;st.color=kWild(c)?(mv.col||'r'):c[0];
const v=kVal(c),n=st.order.length;let msg=nm+' لعب';
if(h.length==1&&!st.one[u]&&!pn){kDraw(st,u,2);msg=nm+' نسي أن يقول «ورقة!» فسحب 2'}
if(!h.length){st.winner=u;st.msg=nm+' فاز!';return true}
if(h.length>1)delete st.one[u];
if(v=='R'){st.dir*=-1;sk=n==2?1:0;msg+=' (⇄ عكس الاتجاه)'}
else if(v=='S'){msg+=' (⊘ تخطّي '+st.names[st.order[kVic(st,sk)]]+')';sk++}
else if(v=='X'){st.dir*=-1;sk=0;const nx=st.order[kVic(st,sk)];kDraw(st,nx,4);sk++;msg+=` (⇄ عكس الاتجاه و${st.names[nx]} يسحب 4 أوراق)`}
else if(v=='D'||v=='4'){const nx=st.order[kVic(st,sk)];kDraw(st,nx,v=='D'?2:4);sk++;msg+=v=='D'?` (${st.names[nx]} يسحب ورقتين)`:` (${st.names[nx]} يسحب 4 أوراق)`}
if(kWild(c))msg+=' • اللون '+KN[st.color];if(pn)msg+=` (الورقة ${pn+1})`;if(st.c5&&pn<2&&h.some(x=>kCan(x,st))){st.pend={u,t:Date.now(),n:pn+1,sk};msg+=' ⚡'}else st.turn=kNext(st,1+Math.min(sk,n-1));st.msg=msg;return true}
// ----- الواجهة -----
function cardsHome(){clr();gFeeSet('cardsHome');cpOff&&cpOff();if(KG&&KG.uns){KG.uns();KG=null}const g=GD(),can=g>=FEE,m=S.km||'bot',nb=S.kb||2;
const b=(v,l)=>`<button class="${m==v?'on':''}" onclick="S.km='${v}';save();cardsHome()">${l}</button>`;
const back=m=='net'&&FB&&UID&&S.klast&&Date.now()-S.klast.ts<3*3600e3?`<button class="big kback2" onclick="kRejoin('${S.klast.code}')">🔁 العودة إلى الطاولة ${S.klast.code}</button>`:'';
let body=m=='bot'?`<h3>عدد اللاعبين الآليين</h3><div class=seg>${[1,2,3].map(n=>`<button class="${nb==n?'on':''}" onclick="S.kb=${n};save();cardsHome()">🤖 ${n}</button>`).join('')}</div><p class=sm>إن فزت تكسب مكافأة 🪙 ${BONUS.toLocaleString('en')} (الرسوم + 25%)</p><button class=big ${can?'':'disabled'} onclick=kBotStart()>🃏 العب (🪙 ${FEE})</button>`
:!FB?`<p>☁️ تحتاج اللعبة الجماعية فتح اللعبة من رابطها على الإنترنت.</p>`:!UID?`<p>👤 سجّل الدخول أولًا، وكذلك كل من سيشارك.</p><button class=big onclick=acc()>👤 تسجيل الدخول</button>`
:`<label class=cplb for=kn>✏️ اسمك في اللعبة</label><input id=kn class=nm maxlength=20 value="${esc(S.cpme||'')}" placeholder="اكتب اسمك"><button class=big ${can?'':'disabled'} onclick=kCreate()>🏠 أنشئ طاولة (🪙 ${FEE})</button><h3>أو انضم إلى طاولة</h3><input id=kcode class=nm inputmode=numeric maxlength=3 placeholder="رقم الطاولة (مثل 50)" dir=ltr value="${S.klast&&Date.now()-S.klast.ts<3*3600e3?S.klast.code:''}"><button class=big style="background:#18a999" onclick=kJoin()>🔑 انضمام / عودة إلى الطاولة</button>`;
shell('آخر ورقة 🃏',`<div id=kx></div><div class="card kintro"><div class=kfan>${['r7','yR','gD','bS','W4','WX'].map((c,i)=>kCard(c,'',`style="transform:rotate(${(i-2.5)*11}deg) translateY(${Math.abs(i-2.5)*6}px)"`)).join('')}</div>
<p class=sm>طابِق اللون أو الرقم، واستعمل أوراق ⊘ التخطّي و⇄ العكس و+2 و🌈. وورقتا <b>⇄ و⊘ الملوّنتان</b> تعكس أو تمنع وتختار اللون، والورقة <b>«عكس +4»</b> تعكس الاتجاه، ويسحب اللاعب الذي يصبح بعدك 4 أوراق، وتختار اللون. من تبقى معه ورقة واحدة يضغط <b>«ورقة!»</b> وإلا سحب ورقتين. أول من يُنهي أوراقه يفوز بالمكافأة!</p>
<div class=kfee>🎟️ رسوم المشاركة: <b>🪙 ${FEE}</b> • رصيدك: <b class="${can?'':'kno'}">🪙 ${g.toLocaleString('en')}</b></div>${can?'':`<p class=kno>تحتاج 🪙 ${(FEE-g).toLocaleString('en')} إضافية — اجمعها من الألعاب والمسابقات 💪</p>`}${kFeeNote()}
<div class=seg>${b('bot','🤖 ضد الكمبيوتر')+b('net','📱 مع العائلة')}</div><h3 style="margin:8px 0 4px">🎨 عدد الألوان</h3><div class=seg><button class="${S.kc5?'':'on'}" onclick="S.kc5=0;save();cardsHome()">4 ألوان</button><button class="${S.kc5?'on':''}" onclick="S.kc5=1;save();cardsHome()">5 ألوان ⚡ سريعة</button></div><p class=sm style="margin:2px 0 8px">${S.kc5?'⚡ 5 ألوان سريعة: لديك 10 ثوانٍ لتلعب وإلا انتقل الدور لمن بعدك، ويمكنك لعب ورقة ثانية خلال 7 ثوانٍ وثالثة خلال 5 ثوانٍ، من أي نوع.':'الألوان: أحمر، أصفر، أخضر، أزرق، دون وقت محدد.'}${m=='net'?' (يُطبَّق اختيار من يبدأ الطاولة)':''}</p>${back}${body}</div>`)}
async function kRejoin(code){try{const d=await roomRef(code).get(),r=d.exists?d.data():null;if(!r||r.kind!='cards'||!(r.names||{})[UID]){S.klast=null;save();toast('انتهت هذه الطاولة');return cardsHome()}kRoom(code)}catch(e){netErr(e)}}
const KSYM={S:'⊘',R:'⇄',D:'+2','4':'+4'};
function kCard(c,cls='',attr=''){const tg=/data-c/.test(attr)&&KG&&KG.nxn&&/[DS4]$/.test(c)?`<b class=kto>➜ ${KG.nxn}</b>`:/data-c/.test(attr)&&KG&&KG.pvn&&c=='WX'?`<b class=kto>➜ ${KG.pvn}</b>`:'';return kCard0(c,cls,attr).replace(/<\/div>$/,tg+'</div>')}
function kCard0(c,cls='',attr=''){const w=kWild(c),v=kVal(c),sym=w?(c=='W4'?'+4':c=='WX'?'<span class=kxs><b>⇄</b><b>+4</b></span>':c=='WR'?'⇄':c=='WS'?'⊘':'🌈'):(KSYM[v]||v);return `<div class="kc ${w?'kw':''}${c=='WX'?' kwx':''} ${cls}" style="--k:${w?'#222':KC[c[0]]}" ${attr}><span class=kcs>${sym}</span><i>${c=='WX'?'⇄':sym}</i></div>`}
function kPay(key,lbl){S.kpaid=S.kpaid||{};if(key in S.kpaid)return true;if(GD()<FEE)return false;if(FEE>0){S.gd=GD()-FEE;gLog(-FEE,lbl||'🃏 آخر ورقة — رسوم');toast(`🎟️ دفعت 🪙 ${FEE} للمشاركة`)}S.kpaid[key]=FEE;const k=Object.keys(S.kpaid);if(k.length>30)delete S.kpaid[k[0]];save();return true}
function kReward(key,game){const pd=(S.kpaid||{})[key],paid=typeof pd=='number'&&pd!==1?pd:FEE,rw=gRw(paid);if(rw>0)kPrize(key+'_w',rw,game+' — مكافأة الفوز')}
const kRwTxt=()=>`🎁 مكافأة الفوز 🪙 ${BONUS.toLocaleString('en')} (الرسوم + 25%)`,kFeeNote=()=>FEE?`<p class=sm style="margin:4px 0 0">🏆 الفائز يكسب مكافأة 🪙 ${BONUS.toLocaleString('en')} — الرسوم + 25%</p>`:'';
function kPrize(key,amt,lbl){S.kwon=S.kwon||{};if(S.kwon[key])return;S.kwon[key]=1;S.gd=GD()+amt;gLog(amt,lbl||'🏆 آخر ورقة — فوز');save()}
// ضد الكمبيوتر
const BOTN=['🤖 روبي','🦊 ثعلوب','🐼 باندو'];
function kBotStart(){const nb=S.kb||2;const key='bot'+Date.now();if(!kPay(key))return toast('رصيدك لا يكفي');const ids=['me',...Array.from({length:nb},(_,i)=>'b'+i)],names={me:NM()};ids.slice(1).forEach((u,i)=>names[u]=BOTN[i]);
KG={mode:'bot',key,st:kNew(ids,names),me:'me',pot:FEE*ids.length};kRender();kBotTick()}
function kBotTick(){const g=KG;if(!g||g.mode!='bot'||g.st.winner)return;const st=g.st,u=st.order[st.turn];if(u=='me')return;
later(()=>{if(KG!==g||st.winner||st.order[st.turn]!==u)return;const h=st.hands[u];let c=h.filter(x=>kCan(x,st)&&!kWild(x)).sort((a,b)=>(/[SRD]/.test(kVal(b))?1:0)-(/[SRD]/.test(kVal(a))?1:0))[0]||h.find(x=>kCan(x,st));
if(h.length==2)st.one[u]=1;if(st.pend){if(c&&Math.random()<.75)kMove(st,u,{t:'play',c,col:kBest(h)});else kMove(st,u,{t:'end'})}else if(c)kMove(st,u,{t:'play',c,col:kBest(h)});else{kMove(st,u,{t:'draw'});if(st.drew){const d=st.drew;kMove(st,u,{t:'play',c:d,col:kBest(h)})}}
kRender();if(st.winner)return kEnd();kBotTick()},950+R(500))}
const kBest=h=>{const n={r:0,y:0,g:0,b:0,p:0};h.forEach(c=>{if(!kWild(c))n[c[0]]++});return Object.keys(n).sort((a,b)=>n[b]-n[a])[0]};
// حركة اللاعب
function kPlay(c){const g=KG,st=g.st;if(st.order[st.turn]!==g.me||st.winner)return;if(!kCan(c,st)||(st.drew&&c!==st.drew))return oops();
if(kWild(c))return kPick(c);kDo({t:'play',c})}
function kPick(c){const b=$('.kbtns');if(!b)return;document.querySelectorAll('.khand .kc').forEach(e=>{const on=e.getAttribute('onclick')==`kPlay('${c}')`;e.classList.toggle('kpk',on);if(on)e.parentNode.scrollLeft=e.offsetLeft-e.parentNode.clientWidth/2+e.clientWidth/2});
b.innerHTML=`<div class=kpbar><b>🌈 اختر اللون:</b>${c=='W4'&&KG.nxn?`<p class=kpto>🎁 +4 أوراق ستذهب إلى <b>${KG.nxn}</b></p>`:''}${c=='WS'&&KG.nxn?`<p class=kpto>⊘ يُمنع <b>${KG.nxn}</b> من دوره</p>`:''}${c=='WR'?`<p class=kpto>⇄ ينعكس الاتجاه</p>`:''}${c=='WX'&&KG.pvn?`<p class=kpto>⇄ ينعكس الاتجاه و🎁 +4 أوراق تذهب إلى <b>${KG.pvn}</b></p>`:''}<div class="kpc2${KG.st.c5?'':' k4'}">${(KG.st.c5?'rygbp':'rygb').split('').map(k=>`<button style="background:${KC[k]}" aria-label="${KN[k]}" onclick="kPickDone('${c}','${k}')">${KN[k]}</button>`).join('')}</div><button class=kpx onclick=kPickClose() aria-label="إغلاق">✖</button></div>`;b.scrollIntoView({behavior:'smooth',block:'end'});
KG.pick=1;backGuard(()=>{KG.pick=0;kRender()})}
function kPickClose(){KG.pick=0;KGB();kRender()}
function kPickDone(c,k){KG.pick=0;KGB();kDo({t:'play',c,col:k})}
// أثناء الجولة: زر الرجوع يسأل قبل المغادرة (حتى لا تضيع الرسوم)
function KGB(){if(KG&&KG.st&&!KG.st.winner&&$('.khand'))backGuard(kLeaveAsk);else backRelease()}
async function kLeaveAsk(){if(await ask('لن تُعاد رسوم المشاركة.',{title:'مغادرة الجولة؟',icon:'🚪',ok:'نعم، اخرج',no:'أكمل اللعب',danger:1})){KG&&KG.uns&&KG.uns();KG=null;history.back()}else{backGuard(kLeaveAsk)}}
function kOne(){const g=KG,st=g.st;st.one=st.one||{};if(g.mode=='net')return kTx(s=>{s.one=s.one||{};s.one[UID]=1;s.msg=s.names[UID]+': ورقة! 🙋';kLogAdd(s,s.msg,'one');return true});st.one[g.me]=1;kLogAdd(st,st.names[g.me]+': ورقة! 🙋','one');tone(880,.15,'square',.12);toast('🙋 ورقة!');kRender()}
function kDo(mv){const g=KG;if(g.mode=='net')return kTx(s=>kMove(s,UID,mv));if(!kMove(g.st,g.me,mv))return;kSfx(mv.t=='play'?(kWild(mv.c)?'wild':'card'):'draw');kRender();if(g.st.winner)return kEnd();kBotTick()}
const KTB=[['🟠 برتقالي','linear-gradient(135deg,#ff6b5b,#ff8a1f 30%,#e8579a 65%,#8a63ff)'],['🟢 طاولة خضراء','radial-gradient(circle at 50% 40%,#2fae4a,#17652a)'],['🔵 أزرق ليلي','linear-gradient(135deg,#1f3b8a,#2e6bff 55%,#1b2a5c)'],['🟣 بنفسجي','linear-gradient(135deg,#6a3fd8,#9b6bff 55%,#4a2a9a)'],['🌸 وردي','linear-gradient(135deg,#ff8fb8,#e8579a 55%,#b43f7e)'],['🪵 خشبي','linear-gradient(135deg,#a8743f,#7a4f26 55%,#5c3a1b)'],['🌊 فيروزي','linear-gradient(135deg,#19b3a6,#13827e 55%,#0e5f66)'],['⚫ داكن','linear-gradient(135deg,#3a4256,#232a3b 60%,#151a26)']];
const kTbg=()=>{const t=KTB[S.ktc|0]||KTB[0];return `background:radial-gradient(circle at 30% 20%,#ffffff22,transparent 40%),${t[1]}!important`};
function kTheme(){const w=document.createElement('div');w.className='askw show';w.innerHTML=`<div class=askc style="opacity:1;transform:none"><div class=aski>🎨</div><h3>لون الطاولة</h3><div class=ktg>${KTB.map((t,i)=>`<button class="${(S.ktc|0)==i?'on':''}" style="background:${t[1]}" onclick="S.ktc=${i};save();this.closest('.askw').remove();kRender()"><span>${t[0]}</span></button>`).join('')}</div><div class=askb><button class=askn onclick="this.closest('.askw').remove()">إغلاق</button></div></div>`;w.onclick=e=>{if(e.target==w)w.remove()};document.body.appendChild(w)}
function kRender(){const g=KG,st=g.st;if(!st)return;const me=g.me,my=st.hands[me]||[],myTurn=st.order[st.turn]===me&&!st.winner,top=st.disc[st.disc.length-1],n=st.order.length;
const opp=kRing(st,me);
shell('آخر ورقة 🃏',`<div id=kx></div>${opp}<div class="ktable${myTurn?' kmyt':''}" style="--kc:${KC[st.color]};${kTbg()}"><button class=klogb onclick=kLogPop() aria-label="سجل الأحداث">📜<small>السجل</small></button>${KG.mode=='net'?'<button id=syncb class=ksync onclick=roomSync(false) aria-label="مزامنة">🔄</button>'+(chatOK()?'<button class="ksync kbell" onclick=bellRing() aria-label="تنبيه صاحب الدور">🔔</button>':''):''}<button class="klogb ktheme" onclick=kTheme() aria-label="لون الطاولة">🎨<small>اللون</small></button>${myTurn?'<div class=kme><i>👇</i><b>دورك</b></div>':''}<span class=kdot title="اللون المطلوب: ${KN[st.color]}" style="background:${KC[st.color]}"></span><div class=kpile>${kCard(top,'ktop')}</div>
<button class=kdeck onclick="kDo({t:'draw'})" ${myTurn&&!st.drew&&!st.pend?'':'disabled'}><span>🂠</span><small>سحب</small></button><span class=kdir>${st.dir>0?'↻':'↺'}</span></div>
<p class=kmsg>${esc(kSm(st.msg,st))}</p>${myTurn?'<div class=kglow></div>':''}<div class=ktrow><div id=dockslot></div><p class="kturn${myTurn?' me':''}">${st.winner?'':myTurn&&st.pend?'⚡ ورقة أخرى؟':myTurn?'🎯 دورك!'+(st.drew?' العب الورقة التي سحبتها أو مرّر':''):'⏳ دور '+esc(kShort(st.names[st.order[st.turn]]))}</p></div>
${(()=>{const n=st.order.length,mi=st.order.indexOf(me);if(mi<0||n<2)return'';const nx=st.order[((mi+st.dir)%n+n)%n],nn=nx===me?'أنت':esc(kShort(st.names[nx]));KG.nxn=nn;{const pv=st.order[((mi-st.dir)%n+n)%n];KG.pvn=pv===me?'أنت':esc(kShort(st.names[pv]))}return `<div class=knext>👉 بعدك: <b>${nn}</b> <span>🃏 ${st.hands[nx].length}</span> <i>${st.dir>0?'↻':'↺'}</i><small>هو من يأخذ +2/+4 ويُتخطّى ⊘</small></div>`})()}<div class=khand id=khand>${kSort(my).map((c,i,A)=>kCard(c,(i&&A[i-1][0]!==c[0]?'kgrp ':'')+(myTurn&&kCan(c,st)&&(!st.drew||c==st.drew)?'kok':''),`onclick="kPlay('${c}')" data-c="${c}"`)+'').join('')}</div><p class=kmine>🃏 أوراقي: <b>${my.length}</b></p>
<div class=kbtns>${myTurn&&st.c5?`<div class=kpend><b>${st.pend?`⚡ ورقة ${st.pend.n==1?'ثانية خلال 7':'ثالثة خلال 5'} ثوانٍ (${st.pend.n}/3)`:'⏱️ العب خلال 10 ثوانٍ'}</b><i style="animation-duration:${st.pend?(st.pend.n==1?7:5):10}s"></i>${st.pend?`<button class=buy onclick="kDo({t:'end'})">⏭️ إنهاء الدور</button>`:''}</div>`:''}${myTurn&&st.drew?`<button class=buy onclick="kDo({t:'pass'})">⏭️ مرّر</button>`:''}${my.length==2&&myTurn&&!(st.one||{})[me]?`<button class="buy kone" onclick=kOne()>🙋 ورقة!</button>`:''}${g.mode=='net'&&!myTurn&&!st.winner&&Date.now()-(st.ts||0)>30000?`<button class="buy kskip" onclick=kSkip()>⏭️ تخطَّ دور ${esc(st.names[st.order[st.turn]]||'')}</button>`:''}</div><p class=sm style="text-align:center">🏆 الجائزة: 🪙 ${(g.pot||0).toLocaleString('en')}</p>`);if(!g.pick)KGB();kAlerts();kPendTimer();const sl=$('#kshl');if(sl)sl.innerHTML=kLogRows()}

// ⚡ وضع 5 ألوان: 3 ثوانٍ لبدء الدور، وحتى 3 أوراق بفاصل ثانيتين، وإلا ينتقل الدور تلقائيًا دون عقوبة
function kPendTimer(){const g=KG,st=g&&g.st;if(!st)return;clearTimeout(g.pto);if(!st.c5||st.winner)return;const hu=st.order[st.turn],p=st.pend,
key=[st.turn,st.disc.length,st.deck.length,p?p.n:0,st.drew||'',(st.hands[hu]||[]).length].join(':');if(g.pk!==key){g.pk=key;g.pt0=Date.now();if(p&&hu===g.me){kPop(`⚡ <b>يمكنك لعب ورقة ${p.n==1?'ثانية':'ثالثة'}!</b> <small>خلال ${p.n==1?7:5} ثوانٍ</small>`,'turn',1600);vib(40)}}
const mine=hu===g.me;if(g.mode=='bot'&&!mine)return;const dur=(p?(p.n==1?7000:5000):10000)+(mine?0:3500),left=Math.max(0,dur-(Date.now()-g.pt0));
g.pto=setTimeout(()=>{if(KG!==g||g.pk!==key)return;if(g.pick&&mine){g.pk='';g.pto=setTimeout(kPendTimer,1000);return}if(g.mode=='net')kTx(s=>s.order[s.turn]===hu&&kMove(s,UID,{t:'end',force:!mine}));else kDo({t:'end'})},left)}
// النتيجة النهائية لجلسة الغرفة
function finBoard(title,icon,rows,draws,rounds,back){rows=rows.slice().sort((a,b)=>b.w-a.w);const top=rows[0],tie=rows.length>1&&rows[1].w==top.w,md=['🥇','🥈','🥉'];backRelease();
if(top&&top.me&&!tie){kSfx('win');clap(25);cpRain()}else kSfx('rev');
shell(title,`<div class="card kend"><div class=cpflow>🌹🎈🌷🎈🌹</div><div class=res>🏁</div><p class=kendt>النتيجة النهائية</p>
<h2>${!top||!top.w?'لم يفز أحد بعد':tie?'🤝 تعادل في الصدارة!':`البطل: <span class=kwn>${esc(top.n)}</span>`}</h2><p class=sm style="margin:0">${icon} ${rounds} ${rounds==1?'جولة':'جولات'}${draws?` • 🤝 ${draws} تعادل`:''}</p>
<table class=cptb><tr><th>#</th><th>اللاعب</th><th>الفوز</th></tr>${rows.map((p,i)=>`<tr${i==0&&p.w&&!tie?' class=win':''}><td>${md[i]||i+1}</td><td>${esc(p.n)}${p.me?' (أنت)':''}</td><td><b>${p.w}</b></td></tr>`).join('')}</table>
<button class=big onclick="${back}">🎮 رجوع</button></div>`)}
function kTally(r){const t={};Object.keys(r.names||{}).forEach(u=>t[u]=0);(r.hist||[]).forEach(h=>{if(h.w in t)t[h.w]++;else t[h.w]=1});if(r.winner)t[r.winner]=(t[r.winner]||0)+1;return t}
function kRound(){const r=KG.room;if(!r||!r.winner)return;const hist=[...(r.hist||[]),{w:r.winner,ts:Date.now()}];const ids=sh(Object.keys(r.names));const st=kNew(ids,r.names);
roomRef(KG.code).update(Object.assign(st,{state:'play',started:Date.now(),winner:null,hist,log:[]})).catch(netErr)}
function kFinal(){const r=KG&&KG.room;if(!r)return cardsHome();const t=kTally(r),me=UID;const rows=Object.keys(r.names).map(u=>({n:kShort(r.names[u]),w:t[u]||0,me:u==me}));KG.uns&&KG.uns();KG=null;finBoard('آخر ورقة 🃏','🃏',rows,0,(r.hist||[]).length+(r.winner?1:0),'cardsHome()')}
function kEnd(){const g=KG,st=g.st,win=st.winner===g.me,wn=esc(st.names[st.winner]||'');backRelease();
if(win){kReward(g.key,'🃏 آخر ورقة');good()}kSfx('win');clap(win?25:12);cpRain();vib(win?[100,60,100,60,300]:[200]);say(win?'أحسنت يا بطل':'مبروك للفائز');
const P=st.order.map(u=>({n:st.names[u],c:st.hands[u].length,u})).sort((a,b)=>a.c-b.c),md=['🥇','🥈','🥉'];
shell('آخر ورقة 🃏',`<div id=kx></div><div class="card kend"><div class=cpflow>🌹🎈🌷🎈🌹</div><div class=res>🏆</div>
<p class=kendt>${win?'مبروك! أنت الفائز 🎉':'انتهت الجولة'}</p><h2>الفائز هو <span class=kwn>${wn}</span>!</h2>
<p class=kprize>${win?'🎁 مكافأة الفوز':'🎁 مكافأة الفائز'}</p><p class=sm style="margin:0">${kRwTxt()}</p><div class=cpflow>🎈🌹🎈🌷🎈</div>
<table class=cptb><tr><th>#</th><th>اللاعب</th><th>الأوراق المتبقية</th></tr>${P.map((p,i)=>`<tr${i==0?' class=win':''}><td>${md[i]||i+1}</td><td>${esc(p.n)}${p.u==g.me?' (أنت)':''}</td><td>${p.c}</td></tr>`).join('')}</table>
<p class=sm>${win?`رصيدك الآن 🪙 ${GD().toLocaleString('en')}`:`لا بأس! رصيدك 🪙 ${GD().toLocaleString('en')} — اجمع المزيد وحاول مرة أخرى 💪`}</p>
${g.mode=='net'?(()=>{const r=g.room||st,t=kTally(r),L=Object.keys(r.names||st.names).map(u=>({u,n:kShort((r.names||st.names)[u]),w:t[u]||0})).sort((a,b)=>b.w-a.w);return `<h3 style="margin:10px 0 4px">📊 نتيجة الغرفة — ${(r.hist||[]).length+1} ${(r.hist||[]).length?'جولات':'جولة'}</h3><div class=cppl>${L.map(p=>`<span>${esc(p.n)}${p.u==g.me?' (أنت)':''}: <b>${p.w}</b> 🏆</span>`).join('')}</div>
${r.host==UID?`<button class=big onclick=kRound()>🔁 جولة جديدة في نفس الغرفة</button>`:`<p class=sm>⏳ بانتظار صاحب الطاولة ليبدأ الجولة التالية…</p>`}<button class=big style="background:#8a63ff" onclick=kFinal()>🏁 إنهاء وعرض النتيجة النهائية</button>`})():`<button class=big onclick="cardsHome()">🃏 جولة جديدة</button><button class=big style="background:#18a999" onclick="history.back()">🎮 الألعاب</button>`}</div>`);
kPop(`🏆 <b>${win?'فزت بالجولة!':'فاز '+wn+'!'}</b> <small>🎁 +🪙 ${BONUS.toLocaleString('en')}${win?' مكافأة':' مكافأة للفائز'}</small>`,'turn',2600)}
// دائرة اللاعبين: الترتيب، والاتجاه بأسهم، وصاحب الدور، والتالي — يراها الجميع
// دائرة اللاعبين الصغيرة: الترتيب والاتجاه وصاحب الدور. الضغط عليها يفتح نافذة بالتفاصيل
// الاسم الأول فقط بلا رموز، لشاشة الأدوار
const kShort=n=>{const t=String(n||'').replace(/[\p{Extended_Pictographic}\u2600-\u27BF\uFE0F\u200D]/gu,' ').trim().split(/\s+/)[0];return t||String(n||'?')};
const kSm=(m,st)=>{let t=String(m||'');Object.values((st&&st.names)||{}).sort((a,b)=>String(b).length-String(a).length).forEach(n=>{if(n)t=t.split(n).join(kShort(n))});return t};
function kRingH(st,me,big){const O=st.order,n=O.length,mi=Math.max(0,O.indexOf(me)),cu=O[st.turn],nx=O[kNext(st)],pos=a=>[50+42*Math.cos(a),50+36*Math.sin(a)],ang=i=>Math.PI/2+(i-mi)*2*Math.PI/n;
let h='';for(let i=0;i<n;i++){const am=(ang(i)+ang(i+1))/2,[x,y]=pos(am),rot=am*180/Math.PI+90+(st.dir>0?0:180);h+=`<span class=karw style="left:${x}%;top:${y}%;transform:translate(-50%,-50%) rotate(${rot}deg)">➤</span>`}
O.forEach((u,i)=>{const[x,y]=pos(ang(i)),c=st.hands[u].length;h+=`<div class="kseat${u===cu?' on':''}${u===nx&&u!==cu?' nx':''}${u===me?' me':''}" ${big?'':`id="ko_${u}"`} style="left:${x}%;top:${y}%"><b>${u===me?'أنت':esc(kShort(st.names[u]))}</b><span class=kcnt>${c}<small>🃏</small></span>${big&&c==1?'<small>ورقة!</small>':''}${big?(u===cu?'<i class=ktag>🎯 الدور</i>':u===nx?'<i class="ktag kn">التالي</i>':''):''}</div>`});
return `<div class="kring${big?' big':''}">${h}<div class=kmid><span class="kdirb${st.dir>0?'':' rev'}">${st.dir>0?'↻':'↺'}</span>${big?`<small>${st.dir>0?'باتجاه عقارب الساعة':'عكس عقارب الساعة'}</small>`:''}</div></div>`}
function kRing(st,me){return `<button class=kringb onclick=kRingPop() aria-label="ترتيب اللاعبين">${kRingH(st,me,0)}<small class=kringt>👆 التفاصيل</small></button>`}
function kLogRows(){const st=KG&&KG.st;if(!st)return'';const L=(st.log||[]).slice().reverse(),ic=c=>c=='draw'?'<span class=klic>🂠</span>':c=='skip'?'<span class=klic>⏭️</span>':c=='one'?'<span class=klic>🙋</span>':c?kCard(c,'klc'):'<span class=klic>•</span>';
const d=document.createElement('div');d.className='ksheetw';d.onclick=e=>{if(e.target===d)kSheetClose(d)};
return L.length?L.map((x,i)=>`<div class="klr${i==0?' new':''}">${ic(x.c)}<span>${esc(kSm(x.m,st))}</span><small>${new Date(x.t).toLocaleTimeString('ar-SA-u-nu-latn',{hour:'numeric',minute:'2-digit'})}</small></div>`).join(''):'<p>لم تحدث حركات بعد</p>'}
function kLogPop(){if(!KG||!KG.st)return;$('.ksheetw')&&$('.ksheetw').remove();const d=document.createElement('div');d.className='ksheetw';d.onclick=e=>{if(e.target===d)kSheetClose(d)};
d.innerHTML=`<div class=ksheet><div class=kgrab></div><div class=kshh><b>📜 سجل الأحداث</b><button class=kpx onclick="kSheetClose(this.closest('.ksheetw'))" aria-label="إغلاق">✖</button></div><div class=kshl id=kshl>${kLogRows()}</div></div>`;document.body.appendChild(d);requestAnimationFrame(()=>d.classList.add('show'))}
function kSheetClose(d){if(!d)return;d.classList.remove('show');setTimeout(()=>d.remove(),280)}
function kRingPop(){const g=KG,st=g&&g.st;if(!st)return;const O=st.order,n=O.length,seq=[];for(let k=0;k<n;k++)seq.push(O[((st.turn+st.dir*k)%n+n)%n]);
const d=document.createElement('div');d.className='kpick';d.onclick=e=>{if(e.target===d)d.remove()};
d.innerHTML=`<div class="card" style="text-align:center;position:relative"><button class=kpx onclick="this.closest('.kpick').remove()" aria-label="إغلاق">✖</button><h3 style="margin:4px 0">ترتيب اللاعبين</h3>${kRingH(st,g.me,1)}<ol class=kseq>${seq.map((u,i)=>`<li class="${i==0?'on':''}"><b>${u===g.me?'أنت':esc(st.names[u])}</b> <span>🃏 ${st.hands[u].length}</span>${i==0?' <i>🎯 الدور الآن</i>':i==1?' <i>التالي</i>':''}</li>`).join('')}</ol></div>`;app.appendChild(d)}
// ترتيب أوراقي: الألوان معًا (أحمر، أصفر، أخضر، أزرق، ثم الملوّنة)، والأرقام تصاعديًا ثم الأوراق الخاصة
const KORD='rygbpW',KVO=v=>/^\d$/.test(v)?+v:{S:10,R:11,D:12,'':13,X:13.5,'4':14}[v]??15;
const kSort=h=>h.slice().sort((a,b)=>KORD.indexOf(a[0])-KORD.indexOf(b[0])||KVO(kVal(a))-KVO(kVal(b)));
// ----- تنبيهات «آخر ورقة»: صوت، اهتزاز، كلام، نافذة منبثقة، ورقة طائرة، وألوان -----
function kSpark(x,y,col){const cols=[col,'#ff6b5b','#ff8a1f','#ffc531','#e8579a','#8a63ff','#fff'];for(let i=0;i<16;i++){const e=document.createElement('i');e.className='kspk';e.style.left=x+'px';e.style.top=y+'px';e.style.background=cols[i%cols.length];const a=i/16*Math.PI*2,d=50+R(50);e.style.setProperty('--dx',Math.cos(a)*d+'px');e.style.setProperty('--dy',Math.sin(a)*d+'px');app.appendChild(e);setTimeout(()=>e.remove(),700)}}
// أصوات «آخر ورقة»: أجراس ناعمة (صندوق موسيقى) وحفيف أوراق
function kAC(){AC=AC||new(window.AudioContext||webkitAudioContext)();if(AC.state=='suspended')AC.resume();return AC}
function kNote(f,at,d,type,vol){if(!S.sound)return;try{const c=kAC(),o=c.createOscillator(),g=c.createGain(),t=c.currentTime+(at||0);o.type=type||'sine';o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol||.12,t+.012);g.gain.exponentialRampToValueAtTime(.0004,t+d);o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+d+.05)}catch(e){}}
const kBell=(f,at,v=.11)=>{kNote(f,at,1.1,'sine',v);kNote(f*2,at,.6,'sine',v*.35);kNote(f*3.01,at,.35,'sine',v*.15)};
function kSwish(at,v=.13,f1=900,f2=3200,d=.16){if(!S.sound)return;try{const c=kAC(),n=c.sampleRate*d,b=c.createBuffer(1,n,c.sampleRate),x=b.getChannelData(0);for(let i=0;i<n;i++)x[i]=(Math.random()*2-1)*(1-i/n);
const s=c.createBufferSource(),bp=c.createBiquadFilter(),g=c.createGain(),t=c.currentTime+(at||0);s.buffer=b;bp.type='bandpass';bp.Q.value=1.2;bp.frequency.setValueAtTime(f1,t);bp.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.value=v;s.connect(bp);bp.connect(g);g.connect(c.destination);s.start(t)}catch(e){}}
const PENTA=[1046,1175,1318,1568,1760,2093];
function kSfx(k){if(k=='card'){kSwish(0);kBell(PENTA[R(PENTA.length)],.06,.09)}
else if(k=='turn'){[523,659,784,1046,1318].forEach((f,i)=>kBell(f,i*.09,.1))}
else if(k=='draw'){kSwish(0,.1,2500,700,.12);kNote(330,.05,.25,'triangle',.08)}
else if(k=='bad'){kSwish(0);kNote(523,.05,.3,'triangle',.12);kNote(466,.25,.3,'triangle',.12);kNote(392,.45,.6,'triangle',.12)}
else if(k=='skip'){kSwish(0);kBell(1318,.05);kBell(988,.18)}
else if(k=='rev'){kSwish(0);[784,1046,1318,1046,784].forEach((f,i)=>kBell(f,.05+i*.07,.08))}
else if(k=='wild'){kSwish(0);PENTA.concat([2349,2637]).forEach((f,i)=>kBell(f,.04+i*.05,.07))}
else if(k=='one'){kBell(1568,0,.12);kBell(1568,.16,.12);kBell(2093,.32,.12)}
else if(k=='win'){[[523,659,784],[587,740,880],[659,830,988],[784,988,1175,1568]].forEach((ch,i)=>ch.forEach(f=>kBell(f,i*.22,.09)))}}
const vib=p=>{try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}};
function kPop(html,cls,ms){let e=$('#kpop');if(e)e.remove();e=document.createElement('div');e.id='kpop';e.className='kpop '+(cls||'');e.innerHTML=html;app.appendChild(e);requestAnimationFrame(()=>e.classList.add('show'));later(()=>{e.classList.remove('show');later(()=>e.remove(),350)},ms||1700)}
function kFly(fromEl,card){const pile=$('.ktop');if(!fromEl||!pile)return;const a=fromEl.getBoundingClientRect(),b=pile.getBoundingClientRect(),f=document.createElement('div');f.className='kfly';f.innerHTML=kCard(card);
f.style.left=a.left+a.width/2-31+'px';f.style.top=a.top+a.height/2-46+'px';app.appendChild(f);pile.style.visibility='hidden';
requestAnimationFrame(()=>{f.style.transform=`translate(${b.left+b.width/2-(a.left+a.width/2)}px,${b.top+b.height/2-(a.top+a.height/2)}px) rotate(${360+R(40)-20}deg) scale(1.25)`});later(()=>{f.remove();pile.style.visibility=''},560)}
function kAlerts(){const g=KG,st=g&&g.st;if(!st||!st.hands)return;const me=g.me,P=g.prev,cur={hand:(st.hands[me]||[]).slice(),turn:st.order[st.turn],dl:st.disc.length,top:st.disc[st.disc.length-1],color:st.color,dir:st.dir,cnt:{},my:(st.hands[me]||[]).length};
st.order.forEach(u=>cur.cnt[u]=st.hands[u].length);g.prev=cur;if(!P||st.winner)return;if(cur.top!==P.top){const tp=$('.ktop');if(tp){tp.classList.add('kland');const r=tp.getBoundingClientRect();later(()=>kSpark(r.left+r.width/2,r.top+r.height/2,KC[st.color]),cur.turn!==me&&P.turn!==me?520:60)}}const nm=u=>esc(kShort(st.names[u]));if(cur.dir!==P.dir){const d=$('.kdirb');d&&d.classList.add('flip');kPop(`⇄ <b>انعكس الاتجاه!</b> <small>التالي: ${nm(st.order[kNext(st)])}</small>`,'warn',1800)}
// من لعب؟ (الورقة الجديدة في الكومة)
if(cur.dl>P.dl&&cur.top!==P.top){const who=st.order.find(u=>cur.cnt[u]<P.cnt[u])||P.turn;if(who!==me){const c=cur.top,v=kVal(c);kFly($('#ko_'+who),c);
 let msg=`<b>${nm(who)}</b> لعب`,cls='',snd='card';
 if(v=='D'||v=='4'||v=='X'){const tgt=st.order.find(u=>cur.cnt[u]-P.cnt[u]>=2);if(v=='X')msg+=' ⇄';if(tgt===me){msg=`💥 <b>${nm(who)}</b> ${v=='X'?'عكس الاتجاه و':''}أعطاك <b>+${v=='4'||v=='X'?4:2}</b>!`;cls='bad';snd='bad';vib([200,80,200]);const h=$('.khand');if(h){h.classList.add('khit');later(()=>h.classList.remove('khit'),700)}}else msg+=` <b>+${v=='4'||v=='X'?4:2}</b> على ${nm(tgt)}`}
 else if(v=='S'){const sk=P.cnt&&st.order[((st.order.indexOf(who)+st.dir)%st.order.length+st.order.length)%st.order.length];msg+=sk===me?' ⊘ <b>وتخطّى دورك!</b>':' ⊘ تخطّي';snd='skip';if(sk===me){cls='bad';vib(150)}}
 else if(v=='R'){msg+=' ⇄ <b>عكس الاتجاه</b>';snd='rev'}
 if(kWild(c)){msg+=`<br>🌈 اللون الآن: <b style="color:${KC[st.color]}">${KN[st.color]}</b>`;snd=snd=='bad'?'bad':'wild';const t=$('.ktable');if(t){t.style.setProperty('--fl',KC[st.color]);t.classList.add('kflash');later(()=>t.classList.remove('kflash'),900)}}
 kPop(`<div class=kpopc>${kCard(c)}</div><div>${msg}</div>`,cls,1900);kSfx(snd)}}
else if(P.turn!==me&&cur.turn!==P.turn&&cur.dl==P.dl&&cur.cnt[P.turn]>P.cnt[P.turn]){kPop(`🂠 <b>${nm(P.turn)}</b> سحب ورقة ومرّر`,'soft',1300);kSfx('draw')}
// أوراق تُعطى لأحد المنافسين (+2/+4 أو سحب): أوراق تطير من الكومة إلى اسمه، ونافذة يراها الجميع
st.order.forEach(u=>{if(u===me)return;const d=cur.cnt[u]-P.cnt[u];if(d<=0)return;const chip=$('#ko_'+u),deck=$('.kdeck');if(chip){chip.classList.add('kgot');later(()=>chip.classList.remove('kgot'),1600)}
 for(let i=0;i<Math.min(d,6);i++)later(()=>{if(!chip||!deck)return;const a=deck.getBoundingClientRect(),b=chip.getBoundingClientRect(),f=document.createElement('div');f.className='kfly';f.innerHTML='<div class="kc kbk"></div>';f.style.left=a.left+a.width/2-31+'px';f.style.top=a.top+a.height/2-46+'px';app.appendChild(f);
 requestAnimationFrame(()=>f.style.transform=`translate(${b.left+b.width/2-(a.left+a.width/2)}px,${b.top+b.height/2-(a.top+a.height/2)}px) scale(.45) rotate(${R(40)-20}deg)`);later(()=>f.remove(),520)},(cur.dl>P.dl?650:100)+i*160);
 const v=cur.dl>P.dl?kVal(cur.top):'';if(d>=2&&(v=='D'||v=='4'||v=='X')){const giver=st.order.find(x=>cur.cnt[x]<P.cnt[x])||P.turn;later(()=>kPop(`<div class=kpbig>🎁</div><div><b>${giver===me?'أنت':nm(giver)}</b> ${giver===me?'أعطيتَ':'أعطى'} <b>${nm(u)}</b><br><span class=kbig>+${d} أوراق</span></div>`,'give',2200),giver===me?150:1950)}});
// أوراق جديدة دخلت يدي: أوراق تطير من الكومة وتستقر في يدي، وتلمع
const add=cur.my-P.my;if(add>0){const left=P.hand.slice(),nw=[];cur.hand.forEach(c=>{const i=left.indexOf(c);if(i>=0)left.splice(i,1);else nw.push(c)});const all=[...document.querySelectorAll('#khand .kc')],els=[];nw.forEach(c=>{const e=all.find(x=>x.dataset.c==c&&!els.includes(x));if(e)els.push(e)});els.forEach(e=>e.classList.add('knew'));const deck=$('.kdeck');
 els.forEach((e,i)=>{e.style.visibility='hidden';later(()=>{if(!deck||!document.body.contains(e)){e.style.visibility='';return}const a=deck.getBoundingClientRect(),b=e.getBoundingClientRect(),f=document.createElement('div');f.className='kfly';f.innerHTML='<div class="kc kbk"></div>';
 f.style.left=a.left+a.width/2-31+'px';f.style.top=a.top+a.height/2-46+'px';app.appendChild(f);tone(260+i*40,.06,'triangle',.1);requestAnimationFrame(()=>f.style.transform=`translate(${b.left+b.width/2-(a.left+a.width/2)}px,${b.top+b.height/2-(a.top+a.height/2)}px) rotate(${R(30)-15}deg)`);
 later(()=>{f.remove();e.style.visibility=''},520)},(cur.dl>P.dl?700:100)+i*170)});
 if(add>=2)later(()=>kPop(`<div class=kpbig>🂠</div><b>+${add} أوراق جديدة</b><small>أصبح معك ${cur.my} ${cur.my>10||cur.my<3?'ورقة':'أوراق'}</small>`,'bad',1500),(cur.dl>P.dl?1900:150))}
// ورقة واحدة عند أحد الخصوم
st.order.forEach(u=>{if(u!==me&&cur.cnt[u]==1&&P.cnt[u]>1){later(()=>{kPop(`⚠️ <b>${nm(u)}</b> بقيت معه <b>ورقة واحدة!</b>`,'warn',1800);kSfx('one');vib(100)},cur.dl>P.dl?1900:200)}});
// صار دوري
if(cur.turn===me&&P.turn!==me){later(()=>{if(KG!==g||g.st.order[g.st.turn]!==me)return;kPop(`🎯 <b>دورك يا ${esc(st.names[me]||NM())}!</b> <small>طابِق اللون <b style="color:${KC[st.color]}">${KN[st.color]}</b> أو الرقم</small>`,'turn',2200);kSfx('turn');vib([60,40,60]);sayTurn(st.names[me]);
 document.title='🎯 دورك! — آخر ورقة';later(()=>document.title='نجوم الضرب',4000)},cur.dl>P.dl&&P.turn!==me?1250:250)}}
// مع العائلة: طاولة برقم، وكل حركة عبر Firestore
async function kCreate(){if(!netOK())return;const n=($('#kn').value||'').trim();if(!n)return toast('✏️ اكتب اسمك أولًا');S.cpme=n;save();try{let code=null;for(const c of [...sh([10,20,30,40,50,60,70,80,90]),...sh([11,22,33,44,55,66,77,88,99])]){const d=await roomRef(String(c)).get(),r=d.exists?d.data():null;if(!r||Date.now()-(r.ts||0)>3*3600e3||(r.state=='end'&&Date.now()-(r.ts||0)>600e3)){code=String(c);break}}if(!code)code=String(100+R(900));
await roomRef(code).set({kind:'cards',host:UID,state:'wait',ts:Date.now(),names:{[UID]:n}});kRoom(code)}catch(e){netErr(e)}}
async function kJoin(){if(!netOK())return;const code=($('#kcode').value||'').replace(/\D/g,''),n=($('#kn').value||'').trim();if(!n)return toast('✏️ اكتب اسمك أولًا');if(code.length<2)return toast('اكتب رقم الطاولة');S.cpme=n;save();
try{const d=await roomRef(code).get();if(!d.exists||d.data().kind!='cards')return toast('لا توجد طاولة بهذا الرقم');const r=d.data(),mine=!!(r.names||{})[UID];if(mine&&r.state!='wait')return kRoom(code);if(r.state!='wait')return toast('اللعبة بدأت بالفعل — انتظر الجولة القادمة');if(!mine&&GD()<FEE)return toast(`تحتاج 🪙 ${FEE} للمشاركة`);if(Object.keys(r.names||{}).length>=6&&!(r.names||{})[UID])return toast('الطاولة ممتلئة (6 لاعبين)');
await roomRef(code).update({['names.'+UID]:n});kRoom(code)}catch(e){netErr(e)}}
function kRoom(code){invOn('k',code,'#kx');chatOn('k'+code,'#kx');S.klast={code,ts:Date.now()};save();if(KG&&KG.uns)KG.uns();KG={mode:'net',code,me:UID,st:null};kListen(code);kLobby()}
function kListen(code){KG.uns=roomRef(code).onSnapshot(d=>{const g=KG;if(!g||g.code!==code)return;if(!$('#kx')){g.uns&&g.uns();KG=null;return}if(!d.exists)return;const r=d.data();g.room=r;
if(r.state=='wait')return kLobby();const key='k'+code+'_'+r.started;if(!(r.order||[]).includes(UID)){return shell('آخر ورقة 🃏','<div id=kx></div><div class=card><p>بدأت اللعبة بدونك.</p></div>')}
if(g.paid!==key){g.paid=key;g.ended=0;if(!kPay(key))toast('⚠️ رصيدك لا يكفي للرسوم')}g.key=key;g.pot=FEE*r.order.length;g.st=r;if(r.winner&&g.ended)return;kRender();if(r.winner&&!g.ended){g.ended=1;kEnd()}},netErr)}
function kLobby(){const r=KG.room||{},ns=r.names||{},host=r.host==UID;shell('طاولة آخر ورقة 🃏',`<div id=kx></div><div class="card cpt"><p class=sm>رقم الطاولة:</p><div class=cpcode dir=ltr>${KG.code}</div><p class=sm>يفتح كل لاعب «آخر ورقة ← 📱 مع العائلة» ويكتب هذا الرقم. رسوم كل لاعب 🪙 ${FEE}، والفائز يأخذ الكل.</p>
<h3>اللاعبون (${Object.keys(ns).length}/6)</h3><div class=cppl>${Object.keys(ns).map(u=>`<span>${esc(ns[u])}${u==r.host?' 👑':''}</span>`).join('')}</div>${host?`<button class=big ${Object.keys(ns).length>=2?'':'disabled'} onclick=kStart()>🃏 ابدأ اللعبة</button>`:'<p>⏳ بانتظار صاحب الطاولة ليبدأ…</p>'}</div>`)}
function kStart(){const r=KG.room,ids=sh(Object.keys(r.names));const st=kNew(ids,r.names);roomRef(KG.code).update(Object.assign(st,{state:'play',started:Date.now()})).catch(netErr)}
function kTx(fn){const ref=roomRef(KG.code);return FB.d.runTransaction(async tx=>{const d=await tx.get(ref),s=d.data();if(!fn(s))throw 'no';s.ts=Date.now();if(s.winner)s.state='end';tx.update(ref,{pend:s.pend||null,log:s.log||[],hands:s.hands,deck:s.deck,disc:s.disc,color:s.color,turn:s.turn,dir:s.dir,one:s.one||{},drew:s.drew||null,winner:s.winner||null,msg:s.msg,ts:s.ts,state:s.state})}).then(()=>tone(660,.08,'triangle',.12)).catch(e=>{if(e!=='no')netErr(e);else oops()})}
setInterval(()=>{const g=KG;if(g&&g.mode=='net'&&g.st&&g.st.order&&!g.st.winner&&!g.pick&&$('.khand')&&g.st.order[g.st.turn]!==UID&&Date.now()-(g.st.ts||0)>30000&&!$('.kbtns .kskip'))kRender()},5000);
function kSkip(){kTx(s=>{if(s.winner)return false;s.drew=null;s.msg='تم تخطّي '+s.names[s.order[s.turn]]+' (لم يلعب)';kLogAdd(s,s.msg,'skip');s.turn=kNext(s);return true})}
