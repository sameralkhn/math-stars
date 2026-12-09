// ===== نجوم الضرب — games/tarneeb.js: الطرنيب ♠️ =====
// ===== ♠️ شدّ الطرنيب: 4 لاعبين في فريقين، مزايدة 7–13، الطرنيب يختاره المشتري =====
// ضد الكمبيوتر (أنت + شريك آلي) أو مع العائلة على طاولة برقم (rooms/{code} بنوع tarneeb)، والكمبيوتر يكمل الأماكن الفارغة
const TS={S:'♠',H:'♥',D:'♦',C:'♣'},TSN={S:'بستوني',H:'كبّة',D:'ديناري',C:'سباتي'},TSC={S:'#1b2a5c',H:'#e8453c',D:'#e8453c',C:'#1b2a5c'},TR=r=>({11:'J',12:'Q',13:'K',14:'A'}[r]||String(r));
const tSuit=c=>c[0],tRank=c=>+c.slice(1);let TG=null;
function tDeck(){const d=[];for(const s of 'SHDC')for(let r=2;r<=14;r++)d.push(s+r);return sh(d)}
function tLog(st,m,c){st.log=st.log||[];st.log.push({m,c:c||'',t:Date.now()});if(st.log.length>60)st.log.splice(0,st.log.length-60)}
function tDeal(st){const d=tDeck();st.order.forEach((u,i)=>st.hands[u]=d.slice(i*13,i*13+13));Object.assign(st,{phase:'bid',bids:{},bid:null,trump:null,trick:[],won:[0,0],lt:null,res:null,turn:(st.dealer+1)%4})}
function tNew(ids,names,bots,target){const st={order:ids,names,bots,hands:{},dealer:R(4),score:[0,0],target,log:[],msg:'',round:1,winner:null,ts:Date.now()};tDeal(st);return st}
function tLegal(st,h){if(!st.trick.length)return h;const l=tSuit(st.trick[0].c),f=h.filter(c=>tSuit(c)==l);return f.length?f:h}
function tWin(tr,tp){let b=tr[0];for(const x of tr.slice(1)){const s=tSuit(x.c),bs=tSuit(b.c);if(s==tp&&bs!=tp||s==bs&&tRank(x.c)>tRank(b.c))b=x}return b.s}
function tRoundEnd(st){const bt=st.bid.s%2,v=st.bid.v,got=st.won[bt],made=got>=v,add=[0,0];if(made)add[bt]=got;else{add[bt]=-v;add[1-bt]=st.won[1-bt]}
st.score[0]+=add[0];st.score[1]+=add[1];st.res={bt,v,got,made,add};tLog(st,`انتهت الجولة ${st.round}: ${made?'✅':'❌'} ${st.names[st.order[st.bid.s]]} اشترى ${v} وأخذ فريقه ${got}`);
if(Math.max(...st.score)>=st.target){st.winner=st.score[0]>=st.target&&st.score[1]>=st.target?bt:(st.score[0]>=st.target?0:1);st.phase='end';st.msg='انتهت اللعبة'}else st.phase='roundEnd'}
function tMove(st,u,mv){if(st.winner!=null)return false;
if(mv.t=='next'){if(st.phase!='roundEnd')return false;st.round=(st.round||1)+1;st.dealer=(st.dealer+1)%4;tDeal(st);st.msg='جولة جديدة';tLog(st,'🔄 الجولة '+st.round);return true}
const s=st.order.indexOf(u);if(s!==st.turn)return false;const nm=st.names[u];
if(st.phase=='bid'){if(mv.t!='bid')return false;const cur=st.bid?st.bid.v:6,passes=Object.values(st.bids).filter(x=>x===0).length;
 if(mv.v){if(mv.v<=cur||mv.v>13)return false;st.bid={s,v:mv.v};st.bids[s]=mv.v;st.msg=nm+' اشترى '+mv.v}else{if(!st.bid&&passes>=3)return false;st.bids[s]=0;st.msg=nm+' باس'}tLog(st,st.msg);
 const act=[0,1,2,3].filter(i=>st.bids[i]!==0);
 if(st.bid&&(st.bid.v==13||act.length==1&&act[0]==st.bid.s)){st.phase='trump';st.turn=st.bid.s;st.msg=st.names[st.order[st.bid.s]]+' يختار الطرنيب';return true}
 let t=st.turn;do{t=(t+1)%4}while(st.bids[t]===0);st.turn=t;return true}
if(st.phase=='trump'){if(mv.t!='trump'||!TS[mv.s])return false;st.trump=mv.s;st.phase='play';st.turn=st.bid.s;st.msg=`${nm} اختار الطرنيب ${TS[mv.s]} ${TSN[mv.s]}`;tLog(st,st.msg);return true}
if(st.phase!='play'||mv.t!='play')return false;const h=st.hands[u],i=h.indexOf(mv.c);if(i<0||!tLegal(st,h).includes(mv.c))return false;
h.splice(i,1);st.trick.push({s,c:mv.c});if(st.trick.length<4){st.turn=(s+1)%4;st.msg=nm+' لعب';return true}
const w=tWin(st.trick,st.trump),wc=st.trick.find(x=>x.s==w).c;st.won[w%2]++;st.lt={cards:st.trick,w,n:st.round*20+st.won[0]+st.won[1]};st.trick=[];st.turn=w;
st.msg=st.names[st.order[w]]+' أخذ الأكلة';tLog(st,`${st.msg} بـ ${TR(tRank(wc))}${TS[tSuit(wc)]}`,'trick');if(st.won[0]+st.won[1]==13)tRoundEnd(st);return true}
// الكمبيوتر
function tEval(h){let e=0,best='S',bs=-1;const by={S:[],H:[],D:[],C:[]};h.forEach(c=>by[tSuit(c)].push(tRank(c)));
for(const s in by){const r=by[s];e+=r.filter(x=>x==14).length+r.filter(x=>x==13).length*.7+r.filter(x=>x==12).length*.3;const sc=r.length*2+r.reduce((a,x)=>a+(x>10?x-10:0),0);if(sc>bs){bs=sc;best=s}}
return {e:e+Math.max(0,by[best].length-3)*.8,best}}
function tBotMv(st,u){const s=st.order.indexOf(u),h=st.hands[u];
if(st.phase=='bid'){const cur=st.bid?st.bid.v:6,passes=Object.values(st.bids).filter(x=>x===0).length;if(!st.bid&&passes>=3)return {t:'bid',v:7};if(st.bid&&st.bid.s%2==s%2)return {t:'bid',v:0};const est=Math.min(10,Math.floor(tEval(h).e+3.2));return {t:'bid',v:est>cur?cur+1:0}}
if(st.phase=='trump')return {t:'trump',s:tEval(h).best};
const L=tLegal(st,h),tp=st.trump,by=(a,b)=>tRank(a)-tRank(b);
if(!st.trick.length){const ns=L.filter(c=>tSuit(c)!=tp),ac=ns.filter(c=>tRank(c)==14);if(ac.length)return {t:'play',c:ac[0]};const pool=ns.length?ns:L,cnt={};pool.forEach(c=>cnt[tSuit(c)]=(cnt[tSuit(c)]||0)+1);
 const ls=Object.keys(cnt).sort((a,b)=>cnt[b]-cnt[a])[0];return {t:'play',c:pool.filter(c=>tSuit(c)==ls).sort(by)[0]}}
const pw=tWin(st.trick,tp)%2==s%2,wins=L.filter(c=>tWin([...st.trick,{s,c}],tp)==s).sort((a,b)=>(tSuit(a)==tp)-(tSuit(b)==tp)||by(a,b));
if(pw||!wins.length){const non=L.filter(c=>tSuit(c)!=tp);return {t:'play',c:(non.length?non:L).slice().sort(by)[0]}}return {t:'play',c:wins[0]}}
// الواجهة
function tCard(c,cls='',attr=''){const s=tSuit(c),r=TR(tRank(c));return `<div class="tcard ${cls}" style="--t:${TSC[s]}" ${attr}><i>${r}<br>${TS[s]}</i><b>${TS[s]}</b><em>${r}</em></div>`}
function tSort(h,tp){const o=['S','H','C','D'];if(tp){o.splice(o.indexOf(tp),1);o.unshift(tp)}return h.slice().sort((a,b)=>o.indexOf(tSuit(a))-o.indexOf(tSuit(b))||tRank(b)-tRank(a))}
function tarneeb(){clr();gFeeSet('tarneeb');if(TG&&TG.uns)TG.uns();TG=null;const g=GD(),can=g>=FEE,m=S.tm||'bot',tg=S.tgt||21,b=(v,l)=>`<button class="${m==v?'on':''}" onclick="S.tm='${v}';save();tarneeb()">${l}</button>`,lastOk=S.tlast&&Date.now()-S.tlast.ts<3*3600e3;
const back=m=='net'&&FB&&UID&&lastOk?`<button class="big kback2" onclick="tRejoin('${S.tlast.code}')">🔁 العودة إلى الطاولة ${S.tlast.code}</button>`:'';
const tgt=`<h3>تنتهي اللعبة عند</h3><div class=seg>${[11,21,31].map(n=>`<button class="${tg==n?'on':''}" onclick="S.tgt=${n};save();tarneeb()">${n} نقطة</button>`).join('')}</div>`;
const body=m=='bot'?`${tgt}<p class=sm>أنت وشريكك 🤖 ضد فريق الكمبيوتر. إن فاز فريقك تكسب مكافأة 🪙 ${BONUS.toLocaleString('en')} (الرسوم + 25%)</p><button class=big ${can?'':'disabled'} onclick=tBotStart()>♠️ العب (🪙 ${FEE})</button>`
:!FB?`<p>☁️ تحتاج اللعبة الجماعية فتح اللعبة من رابطها على الإنترنت.</p>`:!UID?`<p>👤 سجّل الدخول أولًا، وكذلك كل من سيشارك.</p><button class=big onclick=acc()>👤 تسجيل الدخول</button>`
:`<label class=cplb for=tn>✏️ اسمك في اللعبة</label><input id=tn class=nm maxlength=20 value="${esc(S.cpme||'')}" placeholder="اكتب اسمك">${tgt}<button class=big ${can?'':'disabled'} onclick=tCreate()>🏠 أنشئ طاولة (🪙 ${FEE})</button><h3>أو انضم إلى طاولة</h3><input id=tcode class=nm inputmode=numeric maxlength=3 placeholder="رقم الطاولة (مثل 50)" dir=ltr value="${lastOk?S.tlast.code:''}"><button class=big style="background:#18a999" onclick=tJoin()>🔑 انضمام / عودة إلى الطاولة</button><p class=sm>من 2 إلى 4 لاعبين، والكمبيوتر يكمل الأماكن الفارغة. أول اثنين ينضمّان فريق واحد.</p>`;
shell('الطرنيب ♠️',`<div id=tx></div><div class="card kintro"><div class=kfan>${['S14','H13','D12','C11','H10'].map((c,i)=>tCard(c,'',`style="transform:rotate(${(i-2)*12}deg) translateY(${Math.abs(i-2)*6}px)"`)).join('')}</div>
<p class=sm>4 لاعبين في فريقين، وشريكك يجلس مقابلك. زايِد على عدد الأكلات (7–13)، ومن يشتري يختار <b>الطرنيب</b> (النوع الأقوى). العب من نفس النوع إن كان معك، وإلا اقطع بالطرنيب. يجب أن يأخذ فريق المشتري ما اشتراه!</p>
<div class=kfee>🎟️ رسوم المشاركة: <b>🪙 ${FEE}</b> • رصيدك: <b class="${can?'':'kno'}">🪙 ${g.toLocaleString('en')}</b></div>${can?'':`<p class=kno>تحتاج 🪙 ${(FEE-g).toLocaleString('en')} إضافية — اجمعها من الألعاب 💪</p>`}${kFeeNote()}
<div class=seg>${b('bot','🤖 ضد الكمبيوتر')+b('net','📱 مع العائلة')}</div>${back}${body}</div>`)}
function tBotStart(){const key='tb'+Date.now();if(!kPay(key,'♠️ الطرنيب — رسوم'))return toast('رصيدك لا يكفي');const ids=['me','b0','b1','b2'],names={me:NM(),b0:BOTN[0],b1:BOTN[1],b2:BOTN[2]};
TG={mode:'bot',key,me:'me',st:tNew(ids,names,{b0:1,b1:1,b2:1},S.tgt||21)};tRender()}
function tRender(){const g=TG,st=g&&g.st;if(!st)return;if(st.winner!=null)return tEnd();const me=g.me,ms=st.order.indexOf(me),tm=ms%2,my=st.hands[me]||[],act=['bid','trump','play'].includes(st.phase),myT=act&&st.turn===ms,pos=k=>(ms+k)%4;
const seat=k=>{const si=pos(k),u=st.order[si],bd=st.bids[si];return `<div class="tseat tp${k}${act&&st.turn==si?' on':''}${si%2==tm?' tus':''}" id="ts_${si}"><b>${k==0?'أنت':esc(kShort(st.names[u]))}${st.bots[u]&&k?' 🤖':''}</b>${k==2?'<span>🤝 شريكك</span>':''}<small>🂠 ${st.hands[u].length}${st.bid&&st.bid.s==si?' • 🏷️'+st.bid.v:st.phase=='bid'&&bd!=null?' • '+(bd||'باس'):''}</small></div>`};
const tk=st.trick.length?st.trick:((g.ltUntil||0)>Date.now()&&st.lt?st.lt.cards:[]);
const mid=tk.map(x=>tCard(x.c,'tc'+((x.s-ms+4)%4)+(!st.trick.length&&st.lt&&x.s==st.lt.w?' twin':''))).join('');
const bn=st.bid?esc(kShort(st.names[st.order[st.bid.s]])):'';
const top=`<div class=tsb><div class="tsbx us"><small>🤝 فريقنا</small><b>${st.score[tm]}</b><span>أكلات ${st.won[tm]}</span></div><div class=tsbm><span>🎯 ${st.target}</span><small>${st.bid?'🏷️ '+bn+' '+st.bid.v:'المزايدة'}</small><small>الجولة ${st.round}</small></div><div class="tsbx them"><small>فريقهم</small><b>${st.score[1-tm]}</b><span>أكلات ${st.won[1-tm]}</span></div></div>`;
let pan='';const cur=st.bid?st.bid.v:6,forced=!st.bid&&Object.values(st.bids).filter(x=>x===0).length>=3;
if(st.phase=='bid'&&myT)pan=`<div class=tpan><b>🏷️ ${forced?'الكل باس — اشترِ 7 على الأقل':'كم أكلة تأخذ مع شريكك؟'}</b><div class=tbids>${Array.from({length:13-cur},(_,i)=>cur+1+i).map(v=>`<button onclick="tDo({t:'bid',v:${v}})">${v}</button>`).join('')}${forced?'':`<button class=tpass onclick="tDo({t:'bid',v:0})">باس</button>`}</div></div>`;
else if(st.phase=='trump'&&myT)pan=`<div class=tpan><b>👑 اشتريت ${st.bid.v} — اختر الطرنيب</b><div class=tsuits>${'SHDC'.split('').map(x=>`<button style="color:${TSC[x]}" onclick="tDo({t:'trump',s:'${x}'})">${TS[x]}<small>${TSN[x]}</small></button>`).join('')}</div></div>`;
else if(st.phase=='roundEnd'){const r=st.res,ours=r.bt==tm,f=n=>(n>=0?'+':'')+n;pan=`<div class="tpan tres"><b>${r.made?'✅':'❌'} ${ours?'فريقنا':'فريقهم'} اشترى ${r.v} وأخذ ${r.got}</b><p>فريقنا ${f(r.add[tm])} • فريقهم ${f(r.add[1-tm])}</p><button class=big onclick="tDo({t:'next'})">▶️ الجولة التالية</button></div>`}
else pan=`<p class="kturn${myT?' me':''}">${myT?'🎯 دورك!'+(st.trick.length?` <small>العب ${TS[tSuit(st.trick[0].c)]} إن كان معك</small>`:''):'⏳ '+(st.phase=='bid'?'يزايد ':st.phase=='trump'?'يختار الطرنيب ':'دور ')+esc(kShort(st.names[st.order[st.turn]]))}</p>`;
const L=myT&&st.phase=='play'?tLegal(st,my):[],cu=st.order[st.turn],stale=g.mode=='net'&&act&&!myT&&Date.now()-(st.ts||0)>(st.bots[cu]?8000:40000);
shell('الطرنيب ♠️',`<div id=tx></div>${top}<div class=ttab>${st.trump?`<span class=ttrump style="color:${TSC[st.trump]}">${TS[st.trump]}<small>طرنيب</small></span>`:''}${[2,1,3,0].map(seat).join('')}<div class=tmid>${mid}</div><button class=klogb onclick=tLogPop() aria-label="سجل الأحداث">📜<small>السجل</small></button></div>
${pan}<div class=thand>${tSort(my,st.trump).map(c=>tCard(c,(L.includes(c)?'tok':'')+(st.trump&&tSuit(c)==st.trump?' ttp':''),`onclick="tPlay('${c}')"`)).join('')}</div>${stale?`<div class=kbtns><button class="buy tauto" onclick=tAuto()>🤖 العب بدلًا عن ${esc(kShort(st.names[cu]))}</button></div>`:''}`);
tAlerts();if(st.winner==null&&act)backGuard(tLeaveAsk);tBotTick()}
function tPlay(c){const g=TG,st=g&&g.st;if(!st)return;const ms=st.order.indexOf(g.me);if(st.phase!='play'||st.turn!==ms||Date.now()<(g.ltUntil||0))return;
if(!tLegal(st,st.hands[g.me]).includes(c)){oops();const l=tSuit(st.trick[0].c);return toast(`يجب أن تلعب ${TS[l]} ${TSN[l]} لأنه معك`)}tDo({t:'play',c})}
function tDo(mv){const g=TG;if(!g||!g.st)return;if(g.mode=='net')return tTx(s=>tMove(s,UID,mv));if(!tMove(g.st,g.me,mv))return oops();tRender()}
function tBotTick(){const g=TG;if(!g||!g.st)return;const st=g.st;if(st.winner!=null||!['bid','trump','play'].includes(st.phase))return;if(g.mode=='net'&&!g.host)return;const u=st.order[st.turn];if(!st.bots[u])return;clearTimeout(g.botT);
g.botT=setTimeout(()=>{if(TG!==g)return;if(g.mode=='net')return tTx(s=>s.order[s.turn]===u&&tMove(s,u,tBotMv(s,u)));const s=g.st;if(s.order[s.turn]!==u)return;tMove(s,u,tBotMv(s,u));tRender()},Math.max(0,(g.ltUntil||0)-Date.now())+700+R(500))}
function tAuto(){tTx(s=>{const u=s.order[s.turn];return tMove(s,u,tBotMv(s,u))})}
function tAlerts(){const g=TG,st=g.st,ms=st.order.indexOf(g.me),ln=st.lt?st.lt.n:-1,P=g.prev,cur={turn:st.turn,phase:st.phase,ln,tl:st.trick.length};g.prev=cur;if(!P)return;
if(ln!==P.ln&&ln>=0){g.ltUntil=Date.now()+1500;later(()=>{if(TG===g)tRender()},1550);const us=st.lt.w%2==ms%2;kSfx(us?'one':'draw');kPop(us?'✅ <b>أكلة لفريقنا!</b>':'❌ <b>أكلة لفريقهم</b>',us?'warn':'soft',1200)}
else if(cur.tl>P.tl)kSfx('card');
if(cur.phase=='play'&&P.phase=='trump'){kPop(`👑 <b>${esc(kShort(st.names[st.order[st.bid.s]]))}</b> اشترى <b>${st.bid.v}</b> • الطرنيب <b style="color:${TSC[st.trump]}">${TS[st.trump]} ${TSN[st.trump]}</b>`,'give',2400);kSfx('wild')}
if(cur.phase=='roundEnd'&&P.phase!='roundEnd')kSfx(st.res.made==(st.res.bt==ms%2)?'win':'bad');
if(st.turn===ms&&(P.turn!==ms||P.phase!==cur.phase)&&['bid','trump','play'].includes(st.phase))later(()=>{if(TG!==g||g.st.turn!==ms)return;kSfx('turn');vib([60,40,60]);kPop('🎯 <b>دورك!</b>','turn',1400);sayTurn((g.st.names||{})[g.me])},ln!==P.ln?1500:200)}
async function tLeaveAsk(){if(await ask('لن تُعاد رسوم المشاركة.',{title:'مغادرة اللعبة؟',icon:'🚪',ok:'نعم، اخرج',no:'أكمل اللعب',danger:1})){if(TG&&TG.uns)TG.uns();TG=null;history.back()}else backGuard(tLeaveAsk)}
function tLogPop(){const st=TG&&TG.st;if(!st)return;$('.ksheetw')&&$('.ksheetw').remove();const d=document.createElement('div');d.className='ksheetw';d.onclick=e=>{if(e.target===d)kSheetClose(d)};const L=(st.log||[]).slice().reverse();
d.innerHTML=`<div class=ksheet><div class=kgrab></div><div class=kshh><b>📜 سجل الأحداث</b><button class=kpx onclick="kSheetClose(this.closest('.ksheetw'))" aria-label="إغلاق">✖</button></div><div class=kshl>${L.length?L.map((x,i)=>`<div class="klr${i==0?' new':''}"><span class=klic>${x.c=='trick'?'🃏':'•'}</span><span>${esc(kSm(x.m,st))}</span><small>${new Date(x.t).toLocaleTimeString('ar-SA-u-nu-latn',{hour:'numeric',minute:'2-digit'})}</small></div>`).join(''):'<p>لا أحداث بعد</p>'}</div></div>`;document.body.appendChild(d);requestAnimationFrame(()=>d.classList.add('show'))}
function tEnd(){const g=TG,st=g.st,ms=st.order.indexOf(g.me),win=st.winner==ms%2;if(g.ended2===g.key)return;g.ended2=g.key;backRelease();if(win){kReward(g.key,'♠️ الطرنيب');good()}kSfx('win');clap(win?25:12);cpRain();vib(win?[100,60,300]:[200]);
const team=t=>st.order.filter((_,i)=>i%2==t).map(u=>esc(kShort(st.names[u]))).join(' و ');
shell('الطرنيب ♠️',`<div id=tx></div><div class="card kend"><div class=cpflow>🌹🎈🌷🎈🌹</div><div class=res>🏆</div><p class=kendt>${win?'مبروك! فاز فريقكم 🎉':'انتهت اللعبة'}</p><h2>الفائز: <span class=kwn>${team(st.winner)}</span></h2><p class=kprize>${st.score[st.winner]} مقابل ${st.score[1-st.winner]}</p><p>${win?'🎁 '+kRwTxt():'حظًا أوفر في المرة القادمة 💪'}</p><p class=sm>رصيدك 🪙 ${GD().toLocaleString('en')}</p>${g.mode=='net'?(()=>{const r=g.room||st,h=[...(r.hist||[]),st.winner],w=[h.filter(x=>x==0).length,h.filter(x=>x==1).length],my=ms%2;return `<h3 style="margin:10px 0 4px">📊 نتيجة الغرفة — ${h.length} ${h.length>1?'ألعاب':'لعبة'}</h3><div class=cppl><span>🔵 ${team(0)}: <b>${w[0]}</b></span><span>🟠 ${team(1)}: <b>${w[1]}</b></span></div>
${g.host?`<button class=big onclick=tNext()>🔁 لعبة جديدة في نفس الغرفة</button>`:`<p class=sm>⏳ بانتظار صاحب الطاولة ليبدأ اللعبة التالية…</p>`}<button class=big style="background:#8a63ff" onclick=tFinal()>🏁 إنهاء وعرض النتيجة النهائية</button>`})():`<button class=big onclick=tarneeb()>♠️ لعبة جديدة</button><button class=big style="background:#18a999" onclick="history.back()">🎮 الألعاب</button>`}</div>`)}
function tNext(){const r=TG.room;if(!r||r.winner==null)return;const hist=[...(r.hist||[]),r.winner],ns={},bots={};r.order.forEach(u=>{ns[u]=r.names[u];if(r.bots&&r.bots[u])bots[u]=1});
roomRef(TG.code).set(Object.assign({kind:'tarneeb',host:r.host,jn:r.jn,started:Date.now(),state:'play',hist},tNew(r.order,ns,bots,r.target||21))).catch(netErr)}
function tFinal(){const g=TG,r=g&&g.room;if(!r)return tarneeb();const h=[...(r.hist||[]),...(r.winner!=null?[r.winner]:[])],ms=r.order.indexOf(UID),tm=t=>r.order.filter((_,i)=>i%2==t).map(u=>kShort(r.names[u])).join(' و ');g.uns&&g.uns();TG=null;
finBoard('الطرنيب ♠️','♠️',[0,1].map(t=>({n:(t?'🟠 ':'🔵 ')+tm(t),w:h.filter(x=>x==t).length,me:ms%2==t})),0,h.length,'tarneeb()')}
// مع العائلة
async function tFreeCode(){for(const c of [...sh([10,20,30,40,50,60,70,80,90]),...sh([11,22,33,44,55,66,77,88,99])]){const d=await roomRef(String(c)).get(),r=d.exists?d.data():null;if(!r||Date.now()-(r.ts||0)>3*3600e3||(r.state=='end'&&Date.now()-(r.ts||0)>600e3))return String(c)}return String(100+R(900))}
async function tCreate(){if(!netOK())return;const n=($('#tn').value||'').trim();if(!n)return toast('✏️ اكتب اسمك أولًا');S.cpme=n;save();try{const code=await tFreeCode();await roomRef(code).set({kind:'tarneeb',host:UID,state:'wait',ts:Date.now(),names:{[UID]:n},jn:[UID],target:S.tgt||21});tRoom(code)}catch(e){netErr(e)}}
async function tJoin(){if(!netOK())return;const code=($('#tcode').value||'').replace(/\D/g,''),n=($('#tn').value||'').trim();if(!n)return toast('✏️ اكتب اسمك أولًا');if(code.length<2)return toast('اكتب رقم الطاولة');S.cpme=n;save();
try{const d=await roomRef(code).get();if(!d.exists||d.data().kind!='tarneeb')return toast('لا توجد طاولة طرنيب بهذا الرقم');const r=d.data();if((r.names||{})[UID])return tRoom(code);if(r.state!='wait')return toast('اللعبة بدأت بالفعل');if((r.jn||[]).length>=4)return toast('الطاولة ممتلئة (4 لاعبين)');if(GD()<FEE)return toast(`تحتاج 🪙 ${FEE} للمشاركة`);
await roomRef(code).update({['names.'+UID]:n,jn:firebase.firestore.FieldValue.arrayUnion(UID)});tRoom(code)}catch(e){netErr(e)}}
async function tRejoin(code){try{const d=await roomRef(code).get(),r=d.exists?d.data():null;if(!r||r.kind!='tarneeb'||!(r.names||{})[UID]){S.tlast=null;save();toast('انتهت هذه الطاولة');return tarneeb()}tRoom(code)}catch(e){netErr(e)}}
function tRoom(code){invOn('t',code,'#tx');chatOn('t'+code,'#tx');S.tlast={code,ts:Date.now()};save();if(TG&&TG.uns)TG.uns();const g=TG={mode:'net',code,me:UID,st:null};tLobby();
g.uns=roomRef(code).onSnapshot(d=>{if(TG!==g)return;if(!$('#tx')){g.uns&&g.uns();TG=null;return}if(!d.exists)return;const r=d.data();g.room=r;g.host=r.host==UID;
if(r.state=='wait')return tLobby();if(!(r.order||[]).includes(UID))return shell('الطرنيب ♠️','<div id=tx></div><div class=card><p>بدأت اللعبة بدونك.</p></div>');
const key='t'+code+'_'+r.started;if(g.paid!==key){g.paid=key;kPay(key,'♠️ الطرنيب — رسوم')}g.key=key;g.st=r;tRender()},netErr)}
function tLobby(){const r=TG.room||{},ns=r.names||{},jn=(r.jn||[]).filter(u=>ns[u]),host=r.host==UID;
shell('طاولة الطرنيب ♠️',`<div id=tx></div><div class="card cpt"><p class=sm>رقم الطاولة:</p><div class=cpcode dir=ltr>${TG.code}</div><p class=sm>يفتح كل لاعب «الطرنيب ← 📱 مع العائلة» ويكتب هذا الرقم. رسوم كل لاعب 🪙 ${FEE}.</p>
<h3>اللاعبون (${jn.length}/4)</h3><div class=cppl>${jn.map((u,i)=>`<span>${i<2?'🔵':'🟠'} ${esc(ns[u])}${u==r.host?' 👑':''}</span>`).join('')||'…'}</div><p class=sm>🔵 فريق و🟠 فريق — الأماكن الفارغة يكملها الكمبيوتر 🤖 • حتى ${r.target||21} نقطة</p>
${host?`<button class=big onclick=tStart()>♠️ ابدأ اللعبة</button>`:'<p>⏳ بانتظار صاحب الطاولة ليبدأ…</p>'}</div>`)}
function tStart(){const r=TG.room,ns=Object.assign({},r.names),jn=(r.jn||[]).filter(u=>ns[u]),ids=[0,0,0,0],bots={};[0,2,1,3].forEach((s,i)=>{if(jn[i])ids[s]=jn[i];else{const b='bot'+s;ids[s]=b;ns[b]=BOTN[s%3];bots[b]=1}});
roomRef(TG.code).set(Object.assign({kind:'tarneeb',host:r.host,jn:r.jn,started:Date.now(),state:'play'},tNew(ids,ns,bots,r.target||21))).catch(netErr)}
function tTx(fn){const ref=roomRef(TG.code);return FB.d.runTransaction(async tx=>{const d=await tx.get(ref),s=d.data();if(!fn(s))throw 'no';s.ts=Date.now();if(s.winner!=null)s.state='end';tx.set(ref,s)}).catch(e=>{if(e!=='no')netErr(e);else oops()})}
setInterval(()=>{const g=TG;if(g&&g.mode=='net'&&g.st&&g.st.winner==null&&$('.thand')&&!$('.tauto')&&!$('.ksheetw')&&Date.now()-(g.st.ts||0)>8000)tRender()},5000);
