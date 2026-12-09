// ===== نجوم الضرب — games/wchain.js: سلسلة الكلمات 🔗 =====
// ===== سلسلة الكلمات 🔗 (غرفة لعدة لاعبين) =====
// الأول يختار حرفًا، والتالي يؤلف كلمة تبدأ به، ثم كل لاعب كلمة تبدأ (أو تنتهي في الوضع المرن) بآخر حرف من الكلمة السابقة.
// كلمة غير موجودة في القاموس تُعرض على تصويت بقية اللاعبين. الخطأ أو انتهاء الوقت أو التخطي يُكلّف قلبًا. آخر لاعب يبقى يفوز.
let WC=null;const WCL='ابتثجحخدذرزسشصضطظعغفقكلمنهوي'.split(''),WCMAX=6;
const wcLk=c=>({'أ':'ا','إ':'ا','آ':'ا','ٱ':'ا','ى':'ي','ة':'ه','ؤ':'و','ئ':'ي'}[c]||c);
const wcClean=w=>String(w||'').replace(/[ً-ٰٟـ\s]/g,'');
function wcNorm(w){w=wcClean(w);if(w.length>=4&&w.startsWith('ال')&&w!='الله')w=w.slice(2);return w}
const wcKey=w=>wNk(wcNorm(w)).replace(/ة/g,'ه');
function wcNeed(w){w=wcClean(w).replace(/[ء]+$/,'');const c=w[w.length-1]||'';if(c=='ة')return['ه','ت'];return[wcLk(c)]}
const wcShow=n=>n.join(' / ');
function wcCheck(s,raw){const w=wcNorm(raw);if(!w)return{msg:'✏️ اكتب كلمة'};if(!/^[ء-ي]+$/.test(w))return{msg:'🔤 حروف عربية فقط'};if(w.length<2)return{msg:'الكلمة حرفان على الأقل'};
const k=wcKey(w);if(s.words.some(x=>wcKey(x.w)==k))return{msg:'♻️ هذه الكلمة استُخدمت من قبل'};
const st=s.need.includes(wcLk(w[0])),en=s.mode=='either'&&s.need.includes(wcLk(wcClean(w).replace(/[ء]+$/,'').slice(-1)));
if(!st&&!en)return{msg:'يجب أن '+(s.mode=='either'?'تبدأ أو تنتهي':'تبدأ')+' بحرف «'+wcShow(s.need)+'»'};
return{ok:1,w,known:wMap().has(wNk(w))||(S.wu||[]).includes(w)}}
// ---- منطق الغرفة (يُنفَّذ داخل معاملة Firestore) ----
const wcAlive=s=>s.order.filter(u=>s.lives[u]>0);
function wcLog(s,t){s.log=[...(s.log||[]),t].slice(-6)}
const wcNm=(s,u)=>kShort(s.names[u]||'؟');
function wcNextU(s,u){const n=s.order.length;let i=s.order.indexOf(u);for(let k=1;k<=n;k++){const c=s.order[(i+k)%n];if(s.lives[c]>0)return c}return u}
function wcFinish(s){const a=wcAlive(s);s.phase='end';s.state='end';s.winner=a[0]||null;s.pending=null;s.tid=(s.tid||0)+1;s.dl=0}
function wcAdv(s,now){if(wcAlive(s).length<=1)return wcFinish(s);s.turn=wcNextU(s,s.turn);s.pending=null;s.phase='word';s.tid++;s.dl=now+s.secs*1000}
function wcPick(s,l,now){s.need=[wcLk(l)];s.letter=wcLk(l);wcLog(s,'🔤 '+wcNm(s,s.turn)+' اختار الحرف «'+l+'»');wcAdv(s,now)}
function wcHit(s,u,why,now){s.lives[u]--;wcLog(s,'💔 '+wcNm(s,u)+' '+why);if(s.lives[u]<=0){s.elim.push(u);wcLog(s,'🚪 خرج '+wcNm(s,u))}s.turn=u;wcAdv(s,now)}
function wcAccept(s,now){const p=s.pending,w=p.w,n=w.length,pt=n+(n>=5?2:0);s.words.push({u:p.u,w,vt:p.vt?1:0});s.score[p.u]=(s.score[p.u]||0)+pt;s.need=wcNeed(w);s.letter='';wcLog(s,'✅ '+wcNm(s,p.u)+': '+w+' (+'+pt+')');s.turn=p.u;wcAdv(s,now)}
function wcVoters(s){return wcAlive(s).filter(u=>u!=s.pending.u)}
function wcVoteRes(s,now){const p=s.pending,vs=wcVoters(s);let y=0,n=0;vs.forEach(u=>{if(p.votes[u]===true)y++;else if(p.votes[u]===false)n++});
if(y>=n){p.vt=1;wcAccept(s,now)}else{wcLog(s,'🗳️ رُفضت «'+p.w+'»');wcHit(s,p.u,'خسر قلبًا',now)}}
function wcVoteChk(s,now){const vs=wcVoters(s);if(!vs.length||vs.every(u=>s.pending.votes[u]!==undefined))wcVoteRes(s,now)}
// يعيد true عند النجاح أو نصًّا للخطأ أو false لتجاهل صامت
function wcMove(s,u,mv,now){
if(s.state!='play')return false;const t=mv.t;
if(t=='quit'){if(s.lives[u]===undefined||s.lives[u]<=0)return false;s.lives[u]=0;s.elim.push(u);s.left=[...(s.left||[]),u];wcLog(s,'🚪 غادر '+wcNm(s,u));
if(wcAlive(s).length<=1){wcFinish(s);return true}
if(s.phase=='vote'){if(s.pending.u==u){s.pending=null;s.phase='word';s.turn=u;wcAdv(s,now)}else wcVoteChk(s,now)}
else if(s.turn==u){if(s.phase=='pick')wcPick(s,WCL[R(WCL.length)],now);else wcAdv(s,now)}return true}
if(t=='vote'){if(s.phase!='vote'||!s.pending||u==s.pending.u||!(s.lives[u]>0)||s.pending.votes[u]!==undefined)return false;s.pending.votes[u]=!!mv.v;wcVoteChk(s,now);return true}
if(t=='tick'){if(mv.tid!==s.tid||now<s.dl-1500)return false;
if(s.phase=='pick')wcPick(s,WCL[R(WCL.length)],now);else if(s.phase=='word')wcHit(s,s.turn,'انتهى وقته',now);else if(s.phase=='vote')wcVoteRes(s,now);else return false;return true}
if(u!=s.turn||s.lives[u]<=0)return false;
if(t=='pick'){if(s.phase!='pick'||!WCL.includes(wcLk(mv.l)))return false;wcPick(s,mv.l,now);return true}
if(t=='pass'){if(s.phase!='word')return false;wcHit(s,u,'تخطّى دوره',now);return true}
if(t=='word'){if(s.phase!='word')return false;const c=wcCheck(s,mv.w);if(!c.ok)return c.msg;
s.pending={u,w:c.w,votes:{},vt:0};
if(c.known||!wcVoters(s).length){wcAccept(s,now);return true}
s.phase='vote';s.tid++;s.dl=now+12000;wcLog(s,'🗳️ تصويت على «'+c.w+'»');return true}
return false}
function wcRun(fn){if(!WC)return Promise.resolve();const ref=roomRef(WC.code);
return FB.d.runTransaction(async tx=>{const d=await tx.get(ref);if(!d.exists)throw{no:false};const s=d.data(),r=fn(s);if(r!==true)throw{no:r};s.ts=Date.now();tx.set(ref,s)})
.then(()=>true).catch(e=>{if(e&&'no'in e){if(typeof e.no=='string')toast(e.no);return false}netErr(e)})}
const wcDo=(u,mv)=>wcRun(s=>wcMove(s,u,mv,Date.now()));
// ---- الشاشات ----
function wchain(){clr();if(WC)wcLeaveSilent(WC);const ok=FB&&UID;
shell('سلسلة الكلمات 🔗',`<div class="card kintro"><div class=wchero><i>س</i><b>🔗</b><i>ل</i><b>🔗</b><i>م</i></div><p class=sm>كل لاعب يؤلف كلمة تبدأ (أو تنتهي) بآخر حرف من كلمة من قبله. آخر لاعب يبقى يفوز! 🏆</p>
${!FB?`<p>☁️ تحتاج فتح اللعبة من رابطها على الإنترنت.</p>`:!UID?`<p>👤 سجّل الدخول أولًا.</p><button class=big onclick=acc()>👤 تسجيل الدخول</button>`:`<label class=cplb for=wcn>✏️ اسمك</label><input id=wcn class=nm maxlength=20 value="${esc(S.cpme||S.nm||'')}" placeholder="اكتب اسمك"><button class=big onclick=wcCreate()>🏠 أنشئ غرفة</button><h3>أو انضم</h3><input id=wcc class=nm inputmode=numeric maxlength=3 placeholder="رقم الغرفة (مثل 50)" dir=ltr><button class=big style="background:#18a999" onclick=wcJoin()>🔑 انضمام</button>`}
<details class=wcrules><summary>📖 القواعد</summary><ul><li>من 2 إلى ${WCMAX} لاعبين (ويمكن إضافة 🤖 لاعبين آليين).</li><li>اللاعب الأول يختار الحرف، ثم يبدأ الدور على من بعده.</li><li>لكل لاعب عدد من القلوب ❤️؛ الخطأ أو انتهاء الوقت أو التخطي يُكلّف قلبًا.</li><li>كلمة غير موجودة في قاموسنا؟ يصوّت عليها بقية اللاعبين، وتُضاف لقاموسك إن قُبلت.</li><li>النقاط: عدد حروف الكلمة (+2 لمن 5 حروف فأكثر).</li></ul></details></div>`)}
function wcOff(){if(WC){clearInterval(WC.iv);clearTimeout(WC.bt);WC.uns&&WC.uns();WC=null}}
const wcName=()=>(($('#wcn')||{}).value||'').trim();
async function wcCreate(){if(!netOK())return;const n=wcName();if(!n)return toast('✏️ اكتب اسمك أولًا');S.cpme=n;save();
try{const code=await tFreeCode();await roomRef(code).set({kind:'wchain',host:UID,state:'wait',ts:Date.now(),names:{[UID]:n},jn:[UID],bots:{},mode:'start',secs:25,life:3});wcRoom(code)}catch(e){netErr(e)}}
async function wcJoin(){if(!netOK())return;const code=(($('#wcc')||{}).value||'').replace(/\D/g,''),n=wcName();if(!n)return toast('✏️ اكتب اسمك أولًا');if(code.length<2)return toast('اكتب رقم الغرفة');S.cpme=n;save();
try{const ref=roomRef(code),d=await ref.get();if(!d.exists||d.data().kind!='wchain')return toast('لا توجد غرفة بهذا الرقم');
const r=d.data();if(r.jn.includes(UID))return wcRoom(code);
if(r.state!='wait')return toast('اللعبة بدأت بالفعل — انتظر الجولة القادمة');
const ok=await FB.d.runTransaction(async tx=>{const x=await tx.get(ref),s=x.data();if(s.state!='wait')return 'started';if(s.jn.includes(UID)){s.names[UID]=n;tx.set(ref,s);return 1}if(s.jn.length>=WCMAX)return 'full';s.jn.push(UID);s.names[UID]=n;s.ts=Date.now();tx.set(ref,s);return 1});
if(ok==='full')return toast('الغرفة ممتلئة');if(ok==='started')return toast('اللعبة بدأت بالفعل');wcRoom(code)}catch(e){netErr(e)}}
function wcRoom(code){wcOff();invOn('w',code,'#wcx');chatOn('w'+code,'#wcx');const g=WC={code,s:null,tk:'',pv:null};
shell('سلسلة الكلمات 🔗',`<div id=wcx></div><div class="card cpt"><div class=cpcode dir=ltr>${code}</div><p>⏳ جارٍ الاتصال…</p></div>`);
g.uns=roomRef(code).onSnapshot(d=>{if(WC!==g)return;if(!$('#wcx')){wcLeaveSilent(g);return}
if(!d.exists){toast('أُغلقت الغرفة');wcOff();return history.back()}
const s=d.data();if(!s.jn.includes(UID)){toast('لم تعد في هذه الغرفة');wcOff();return history.back()}
const pv=g.s;g.s=s;wcRender(pv)},netErr);
g.iv=setInterval(()=>wcTick(g),250)}
// مغادرة بصمت عند الخروج بزر الرجوع أو بتغيير الشاشة
function wcLeaveSilent(g){if(WC===g)WC=null;clearInterval(g.iv);clearTimeout(g.bt);g.uns&&g.uns();const s=g.s;if(!s||!UID)return;const ref=roomRef(g.code);
FB.d.runTransaction(async tx=>{const d=await tx.get(ref);if(!d.exists)return;const x=d.data();
if(x.state=='play'){if(wcMove(x,UID,{t:'quit'},Date.now())===true){x.ts=Date.now();tx.set(ref,x)}}
else{x.jn=x.jn.filter(u=>u!=UID);const hum=x.jn.filter(u=>!(x.bots||{})[u]);if(!hum.length){tx.delete(ref);return}if(x.host==UID)x.host=hum[0];delete x.names[UID];x.ts=Date.now();tx.set(ref,x)}}).catch(()=>{})}
async function wcLeaveAsk(){const s=WC&&WC.s;if(!s)return history.back();
if(s.state=='play'&&s.lives[UID]>0&&!await ask('تغادر الغرفة؟<br><small>ستخسر الجولة الحالية</small>',{icon:'🚪',title:'مغادرة',ok:'نعم، غادر',no:'ابقَ'}))return;
history.back()}
// تحديث المؤقت
function wcTick(g){if(WC!==g)return;if(!$('#wcx')){wcLeaveSilent(g);return}const s=g.s;if(!s||s.state!='play'||!s.dl)return;
const now=Date.now(),left=Math.max(0,(s.dl-now)/1000),tot=s.phase=='vote'?12:s.phase=='pick'?20:s.secs,tm=$('#wctm'),bi=$('#wcbi');
if(tm){tm.textContent=Math.ceil(left);tm.parentNode.classList.toggle('hot',left<=5)}if(bi)bi.style.width=Math.min(100,left/tot*100)+'%';
if(left<=0){const mine=s.phase=='vote'?true:s.turn==UID,late=now-s.dl,id=s.tid+':'+Math.floor(Math.max(0,late-(mine?0:3000))/4000);
if(late>=(mine?0:3000)&&g.tk!==id){g.tk=id;wcRun(x=>wcMove(x,UID,{t:'tick',tid:s.tid},Date.now()))}}}
function wcSet(k,v){if(!WC||!WC.s||WC.s.host!=UID)return;wcRun(s=>{if(s.state!='wait'||s.host!=UID)return false;s[k]=v;return true})}
function wcBotAdd(){wcRun(s=>{if(s.state!='wait'||s.host!=UID)return false;if(s.jn.length>=WCMAX)return 'الغرفة ممتلئة';const nm=['سامر','ليان','عمر','دانة','يزن','رنيم'],used=Object.values(s.names);let id,i=1;while(s.jn.includes('bot'+i))i++;id='bot'+i;s.jn.push(id);s.bots[id]=1;s.names[id]='🤖 '+(nm.find(x=>!used.includes('🤖 '+x))||'روبوت'+i).replace(/^🤖 /,'');return true})}
function wcBotRm(id){wcRun(s=>{if(s.state!='wait'||s.host!=UID||!s.bots[id])return false;s.jn=s.jn.filter(u=>u!=id);delete s.bots[id];delete s.names[id];return true})}
function wcStart(){wcRun(s=>{if(s.state!='wait'||s.host!=UID)return false;if(s.jn.length<2)return 'تحتاج لاعبين اثنين على الأقل';const o=sh(s.jn),now=Date.now(),lv={},sc={};o.forEach(u=>{lv[u]=s.life;sc[u]=0});
Object.assign(s,{state:'play',order:o,lives:lv,score:sc,words:[],phase:'pick',turn:o[0],need:[],letter:'',tid:1,dl:now+20000,pending:null,log:[],elim:[],left:[],winner:null});return true})}
function wcAgain(){wcRun(s=>{if(s.state!='end'||s.host!=UID)return false;const gone=s.left||[];s.jn=s.jn.filter(u=>!gone.includes(u));gone.forEach(u=>{delete s.names[u];delete s.bots[u]});
['order','lives','score','words','phase','turn','need','letter','tid','dl','pending','log','elim','left','winner'].forEach(k=>delete s[k]);s.state='wait';return true})}
function wcPickL(l){if(!WC)return;wcDo(UID,{t:'pick',l})}
function wcSend(){const el=$('#wcw');if(!el||!WC||!WC.s)return;const s=WC.s;const w=el.value;const c=wcCheck(s,w);if(!c.ok){oops();vib(80);return toast(c.msg)}el.value='';wcDo(UID,{t:'word',w})}
const wcPass=()=>WC&&wcDo(UID,{t:'pass'});
const wcVote=v=>WC&&wcDo(UID,{t:'vote',v});
function wcHearts(s,u){const m=s.life||3,l=s.lives?s.lives[u]:m;return l>0?'❤️'.repeat(l)+'<span class=wcl>'+'🖤'.repeat(Math.max(0,m-l))+'</span>':'💀'}
function wcRender(pv){const g=WC,s=g.s;if(!s)return;
if(s.state=='wait'){g.done=0;return wcLobby(s)}
const keep=$('#wcw')&&pv&&pv.tid===s.tid&&pv.phase===s.phase?{v:$('#wcw').value,f:document.activeElement===$('#wcw')}:null;
const me=UID,mine=s.turn==me&&s.lives[me]>0,alive=s.lives[me]>0;
// صوت وتنبيهات
if(pv&&pv.state=='play'){if(s.words.length>pv.words.length)kSfx('card');
const lost=s.order.some(u=>s.lives[u]<pv.lives[u]);if(lost)kSfx('bad');
const nw=s.words.slice(pv.words.length);nw.forEach(x=>{if(x.vt&&!(S.wu||[]).includes(x.w)){S.wu=[...new Set([...(S.wu||[]),x.w])].slice(-300);save()}});
if(s.state=='play'&&mine&&(pv.turn!=s.turn||pv.tid!=s.tid)&&s.phase!='vote'){kSfx('turn');vib(60);sayTurn((s.names||{})[UID])}}
const pl=s.order.map(u=>`<div class="wcp${s.turn==u&&s.state=='play'?' on':''}${s.lives[u]<=0?' out':''}${u==me?' me':''}"><b>${esc(kShort(s.names[u]))}</b><span>${wcHearts(s,u)}</span><small>⭐ ${s.score[u]||0}</small></div>`).join('');
const ch=s.words.slice(-4).map((x,i,a)=>`<span class="wcw${i==a.length-1?' last':''}" title="${esc(kShort(s.names[x.u]))}">${esc(x.w)}</span>`).join('<i>›</i>');
const nd=s.need.length?wcShow(s.need):'';
let ban,pan='';
if(s.state=='end'){return wcEnd(s)}
if(s.phase=='pick')ban=`<div class=wcban><small>الحرف الأول</small><b>؟</b></div>`;
else ban=`<div class=wcban><small>${s.mode=='either'?'ابدأ أو انتهِ بـ':'ابدأ بحرف'}</small><b>${esc(nd)}</b></div>`;
if(s.phase=='pick'){pan=mine?`<p class="kturn me">🎯 اختر حرف البداية</p><div class=wcgrid>${WCL.map(l=>`<button onclick="wcPickL('${l}')">${l}</button>`).join('')}</div>`:`<p class=kturn>⏳ ${esc(wcNm(s,s.turn))} يختار الحرف…</p>`}
else if(s.phase=='word'){pan=mine?`<p class="kturn me">🎯 دورك! اكتب كلمة</p><div class=wcin><input id=wcw class=nm maxlength=24 autocomplete=off autocapitalize=off placeholder="${s.mode=='either'?'تبدأ أو تنتهي':'تبدأ'} بـ ${esc(nd)}" onkeydown="if(event.key=='Enter')wcSend()"><button class=big onclick=wcSend()>إرسال ✔️</button></div><button class=wcpass onclick=wcPass()>⏭️ تخطَّ (يكلّفك قلبًا)</button>`:`<p class=kturn>⏳ دور ${esc(wcNm(s,s.turn))}${alive?'':' — أنت خارج اللعبة 👀'}</p>`}
else{const p=s.pending,vs=wcVoters(s),can=vs.includes(me)&&p.votes[me]===undefined;
pan=`<p class=sm>🗳️ هل «<b>${esc(p.w)}</b>» كلمة صحيحة؟</p>${can?`<div class=wcvt><button class=wcy onclick=wcVote(true)>✅ صحيحة</button><button class=wcno onclick=wcVote(false)>❌ غير صحيحة</button></div>`:`<p class=kturn>${me==p.u?'⏳ يصوّت الآخرون على كلمتك…':p.votes[me]!==undefined?'✔️ تم تصويتك':'⏳ بانتظار التصويت…'}</p>`}<small>${Object.keys(p.votes).length}/${vs.length} صوّتوا</small>`}
shell('سلسلة الكلمات 🔗',`<div id=wcx></div><div class=wcpl>${pl}</div><div class=wcchain>${ch||'<small>ابدأ السلسلة…</small>'}</div>${ban}
<div class="wctimer${(s.dl-Date.now())<5000?' hot':''}"><span id=wctm>${Math.max(0,Math.ceil((s.dl-Date.now())/1000))}</span><small>ث</small></div><div class=wcbar><i id=wcbi></i></div>
<div id=wcpan class=card>${pan}</div><div class=wclog>${(s.log||[]).slice().reverse().map(x=>`<div>${esc(x)}</div>`).join('')}</div><button class=wcleave onclick=wcLeaveAsk()>🚪 مغادرة الغرفة</button>`);
wcTick(g);
if(keep){const el=$('#wcw');if(el){el.value=keep.v;if(keep.f)el.focus()}}else if(mine&&s.phase=='word'&&(!pv||pv.tid!==s.tid)){const el=$('#wcw');if(el)setTimeout(()=>el.focus(),50)}
wcBots(g)}
function wcLobby(s){const host=s.host==UID,g=WC,b=(k,v,l)=>`<button class="${s[k]==v?'on':''}" onclick="wcSet('${k}',${v=='start'||v=='either'?`'${v}'`:v})">${l}</button>`;
const pl=s.jn.map(u=>`<div class=wcpr><span>${s.bots[u]?'':u==s.host?'👑 ':'🙂 '}${esc(s.names[u]||'؟')}</span>${host&&s.bots[u]?`<button onclick="wcBotRm('${u}')">✖</button>`:''}</div>`).join('');
shell('سلسلة الكلمات 🔗',`<div id=wcx></div><div class="card cpt"><p class=sm>رقم الغرفة — أخبر به أصدقاءك:</p><div class=cpcode dir=ltr>${g.code}</div><h3>👥 اللاعبون (${s.jn.length}/${WCMAX})</h3>${pl}
${host?`<button class=wcadd onclick=wcBotAdd()>🤖 أضف لاعبًا آليًا</button><h3>⚙️ الإعدادات</h3><p class=sm style="margin:2px">القاعدة</p><div class=seg>${b('mode','start','تبدأ بالحرف')+b('mode','either','تبدأ أو تنتهي')}</div><p class=sm style="margin:2px">وقت الدور</p><div class=seg>${b('secs',15,'15 ث')+b('secs',25,'25 ث')+b('secs',40,'40 ث')}</div><p class=sm style="margin:2px">القلوب ❤️</p><div class=seg>${b('life',1,'1')+b('life',3,'3')+b('life',5,'5')}</div><button class=big onclick=wcStart() ${s.jn.length<2?'disabled style="opacity:.5"':''}>▶️ ابدأ اللعب</button>`
:`<p>⏳ بانتظار المضيف… <br><small>${s.mode=='either'?'تبدأ أو تنتهي':'تبدأ'} بالحرف • ${s.secs} ث • ${s.life} ❤️</small></p>`}</div><button class=wcleave onclick=wcLeaveAsk()>🚪 مغادرة الغرفة</button>`);
if(host)wcBots(g)}
function wcEnd(s){const g=WC,me=UID,rk=[s.winner,...s.elim.slice().reverse()].filter(Boolean),host=s.host==me,win=s.winner==me;
const medal=['🥇','🥈','🥉'];
shell('سلسلة الكلمات 🔗',`<div id=wcx></div><div class="card wcend"><h2>${win?'🎉 فزت!':s.winner?'🏆 فاز '+esc(wcNm(s,s.winner))+'!':'🤝 انتهت الجولة'}</h2>
<table class=cptb><tr><th>#</th><th>اللاعب</th><th>الكلمات</th><th>⭐</th></tr>${rk.map((u,i)=>`<tr class="${i==0?'win':''}"><td>${medal[i]||i+1}</td><td>${esc(kShort(s.names[u]))}${u==me?' (أنت)':''}</td><td>${s.words.filter(x=>x.u==u).length}</td><td>${s.score[u]||0}</td></tr>`).join('')}</table>
<p class=sm>🔗 طول السلسلة: <b>${s.words.length}</b> كلمة${s.words.length?` — الأخيرة «${esc(s.words[s.words.length-1].w)}»`:''}</p>
${host?`<button class=big onclick=wcAgain()>🔁 جولة جديدة</button>`:`<p>⏳ بانتظار المضيف لبدء جولة جديدة…</p>`}</div><button class=wcleave onclick=wcLeaveAsk()>🚪 مغادرة الغرفة</button>`);
if(!g.done){g.done=1;if(win){kSfx('win');good();clap(14);cpRain();gWinPay('wchain')}else kSfx('rev')}}
// ---- اللاعبون الآليون (يشغّلهم جهاز المضيف) ----
function wcBotWord(s){const used=new Set(s.words.map(x=>wcKey(x.w))),c=[];for(const[k,v]of wMap()){const w=wcNorm(v);if(w.length<2||w.length>9||!/^[ء-ي]+$/.test(w))continue;
const st=s.need.includes(wcLk(w[0])),en=s.mode=='either'&&s.need.includes(wcLk(w.slice(-1)));if((st||en)&&!used.has(wcKey(w)))c.push(w)}return c.length?c[R(c.length)]:null}
function wcBots(g){if(WC!==g||!g.s||g.s.host!=UID)return;clearTimeout(g.bt);const s=g.s;if(s.state!='play')return;const bots=s.bots||{};let act=null;
if(s.phase=='vote'){const b=wcVoters(s).find(u=>bots[u]&&s.pending.votes[u]===undefined);if(b)act=[b,{t:'vote',v:Math.random()<.7}]}
else if(bots[s.turn]&&s.lives[s.turn]>0){if(s.phase=='pick')act=[s.turn,{t:'pick',l:WCL[R(WCL.length)]}];else{const w=Math.random()<.08?null:wcBotWord(s);act=[s.turn,w?{t:'word',w}:{t:'pass'}]}}
if(!act)return;const tid=s.tid;g.bt=setTimeout(()=>{if(WC!==g||!g.s||g.s.tid!==tid&&act[1].t!='vote')return;wcDo(act[0],act[1])},1500+R(2200))}
