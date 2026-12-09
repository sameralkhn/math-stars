// ===== نجوم الضرب — js/gifts.js: هدايا الذهب وطلبها 🎁 =====
// ===== 🎁 الهدايا: إهداء الذهب للاعبين، وطلب الذهب منهم =====
const giftOK=()=>!!FB&&!!UID&&CFG.gifts!==false&&!(ACL&&ACL.gift===false)&&!isBlocked();let GFU=null,GQU=null;
function gfWatch(){if(GFU){GFU();GFU=null}if(GQU){GQU();GQU=null}if(!UID||!FB)return;
GFU=FB.d.collection('gifts').where('to','==',UID).where('claimed','==',false).onSnapshot(q=>q.docs.forEach(d=>gfClaim(d.ref)),()=>{});
GQU=FB.d.collection('giftreq').where('to','==',UID).where('st','==','open').onSnapshot(q=>q.docs.forEach(d=>gfAsk(d)),()=>{})}
async function gfClaim(ref){try{const g=await FB.d.runTransaction(async tx=>{const d=await tx.get(ref);if(!d.exists)return null;const x=d.data();if(x.claimed||x.to!=UID)return null;tx.update(ref,{claimed:true,cat:Date.now()});return x});
if(!g)return;const a=Math.max(0,Math.round(+g.amt||0));if(!a)return;S.gd=GD()+a;gLog(a,'🎁 هدية من '+(g.n||'لاعب'));save();kSfx('win');clap(10);
kPop(`<div class=kpbig>🎁</div><div><b>${esc(g.n||'لاعب')}</b> أهداك<br><span class=kbig>🪙 ${a.toLocaleString('en')}</span>${g.msg?`<br><small>${esc(g.msg)}</small>`:''}</div>`,'give',4000)}catch(e){}}
const GFA=new Set();
async function gfAsk(d){if(GFA.has(d.id))return;GFA.add(d.id);const x=d.data(),a=Math.round(+x.amt||0);
const ok=await ask(`<b>${esc(x.n||'لاعب')}</b> يطلب منك هدية<br><span style="font-size:26px;font-weight:900">🪙 ${a.toLocaleString('en')}</span>${x.msg?`<br><small>${esc(x.msg)}</small>`:''}<br><small>رصيدك: 🪙 ${GD().toLocaleString('en')}</small>`,{icon:'🙏',title:'طلب ذهب',ok:'🎁 أهدِه',no:'لا، شكرًا'});
if(ok&&GD()<a){toast('⚠️ رصيدك لا يكفي');return d.ref.update({st:'no'}).catch(()=>{})}
if(ok){const s=await gfSend(x.from,x.n,a,'تلبيةً لطلبك 💛');d.ref.update({st:s?'ok':'open'}).catch(()=>{})}else d.ref.update({st:'no'}).catch(()=>{})}
async function gfSend(to,n,a,msg){a=Math.round(+a||0);if(!giftOK())return toast('🎁 الهدايا غير متاحة'),false;if(a<1)return toast('اكتب مبلغًا صحيحًا'),false;if(a>GD())return toast('⚠️ رصيدك لا يكفي'),false;
S.gd=GD()-a;gLog(-a,'🎁 هدية إلى '+(n||'لاعب'));save();try{await FB.d.collection('gifts').add({to,from:UID,n:kShort(S.cpme||S.nm||'لاعب'),amt:a,msg:msg||'',ts:Date.now(),claimed:false});toast(`🎁 أُرسلت 🪙 ${a.toLocaleString('en')} إلى ${n||'اللاعب'}`);kSfx('win');return true}
catch(e){S.gd=GD()+a;gLog(a,'↩️ استرجاع هدية لم تُرسل');save();netErr(e);return false}}
async function gfReq(to,n,a){a=Math.round(+a||0);if(!giftOK())return toast('🎁 الهدايا غير متاحة');if(a<1)return toast('اكتب مبلغًا صحيحًا');
try{await FB.d.collection('giftreq').add({to,from:UID,n:kShort(S.cpme||S.nm||'لاعب'),amt:a,st:'open',ts:Date.now()});toast('🙏 أُرسل طلبك إلى '+(n||'اللاعب'));
}catch(e){netErr(e)}}
function gfAmt(u,n,mode,pre){const w=document.createElement('div');w.className='ksheetw';const P=[100,250,500,1000,2000];
w.innerHTML=`<div class=ksheet style="padding:14px;text-align:center"><h3 style="margin:0 0 4px">${mode=='req'?'🙏 اطلب ذهبًا من':'🎁 أهدِ ذهبًا إلى'} <bdi>${esc(n)}</bdi></h3><p class=sm style="margin:0 0 8px">رصيدك: 🪙 ${GD().toLocaleString('en')}</p>
<div class=gfp>${P.map(v=>`<button onclick="$('#gfa').value=${v}">🪙 ${v.toLocaleString('en')}</button>`).join('')}</div><input id=gfa class=nm inputmode=numeric dir=ltr placeholder="المبلغ" value="${pre||''}"><input id=gfm class=nm maxlength=40 placeholder="رسالة قصيرة (اختياري)" style="margin-top:6px">
<button class=big id=gfgo style="background:${mode=='req'?'#3b7ddd':'#e8579a'}">${mode=='req'?'🙏 أرسل الطلب':'🎁 أرسل الهدية'}</button><button class=big style="background:#5b6b8c" onclick="this.closest('.ksheetw').remove()">إلغاء</button></div>`;
w.style.zIndex=90;w.onclick=e=>{if(e.target==w)w.remove()};document.body.appendChild(w);requestAnimationFrame(()=>w.classList.add('show'));
w.querySelector('#gfgo').onclick=async()=>{const a=+($('#gfa').value||'').replace(/\D/g,''),m=($('#gfm').value||'').trim();if(!a)return toast('اكتب المبلغ');
if(mode=='req'){w.remove();return gfReq(u,n,a)}if(a>GD())return toast('⚠️ رصيدك لا يكفي');if(!await ask(`ترسل <b>🪙 ${a.toLocaleString('en')}</b> هدية إلى <b>${esc(n)}</b>؟`,{icon:'🎁',title:'تأكيد الهدية',ok:'🎁 أرسل',no:'إلغاء'}))return;w.remove();gfSend(u,n,a,m)}}
async function gifts(pre){if(!FB||!UID)return toast('👤 سجّل الدخول أولًا');if(!giftOK())return toast('🎁 الهدايا موقوفة حاليًا');const w=document.createElement('div');w.className='ksheetw';
w.innerHTML=`<div class=ksheet style="padding:14px;overflow:auto"><h3 style="margin:0 0 4px">🎁 الهدايا</h3><p class=sm style="margin:0 0 8px">أهدِ ذهبك لصديق، أو اطلب منه أن يهديك لتلعب. رصيدك: 🪙 ${GD().toLocaleString('en')}</p><div id=gfl><p class=sm>⏳ جارٍ التحميل…</p></div><button class=big style="background:#5b6b8c" onclick="this.closest('.ksheetw').remove()">إغلاق</button></div>`;
w.style.zIndex=80;w.onclick=e=>{if(e.target==w)w.remove()};document.body.appendChild(w);requestAnimationFrame(()=>w.classList.add('show'));
try{const q=await FB.d.collection('presence').orderBy('ts','desc').limit(60).get(),L=q.docs.map(d=>({u:d.id,...d.data()})).filter(x=>x.u!=UID);const l=$('#gfl');if(!l)return;
l.innerHTML=L.length?L.map(x=>{const on=Date.now()-x.ts<4*60e3,n=esc(x.n||'لاعب'),nj=esc(JSON.stringify(x.n||'لاعب'));return `<div class=invr><span class=admav style="width:36px;height:36px;font-size:16px">${esc((x.n||'?').trim()[0]||'?')}</span><span class=invn><b>${n}</b><small>${on?'🟢 متصل الآن':'⚪ '+ago(x.ts)}</small></span><span class=gfbt><button class=invs style="background:#e8579a" onclick='gfAmt("${x.u}",${nj},"give")'>🎁 أهدِ</button><button class=invs style="background:#3b7ddd" onclick='gfAmt("${x.u}",${nj},"req",${pre||0})'>🙏 اطلب</button></span></div>`}).join(''):'<p class=sm>لا يوجد لاعبون آخرون بعد.</p>'}catch(e){netErr(e)}}
