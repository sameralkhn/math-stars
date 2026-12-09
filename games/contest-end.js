// ===== نجوم الضرب — games/contest-end.js: مسابقة تجميع الذهب (الجزء الثاني: النتائج، السجل، PDF، الغرف) =====
function genSci(N,seed){const r=rng(seed),a=SQ.map((_,i)=>i);for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a.slice(0,Math.min(N,a.length)).map(i=>[i])}
const cpGenQ=(g,N,tb,seed)=>g=='k'?genSci(N,seed):genQs(N,tb,seed);
function cpQK(){const p=cpMe(),i=CP.Q[p.q][0],it=SQ[i],r=rng(((CP.seed||7)>>>0)+i*131);CP.ka=it[1];CP.fb='الجواب: '+it[1];CP.ko=shR(it.slice(1),r);CP.qt=performance.now();
cpWrap(`<div class="q cpsq">${esc(it[0])}</div><div class="opts cpko">${CP.ko.map((v,j)=>`<button class=opt onclick="cpK(this,${j})">${esc(v)}</button>`).join('')}</div>`)}
function cpK(el,j){if(CP.lock)return;CP.lock=1;const ok=CP.ko[j]==CP.ka,t=(performance.now()-CP.qt)/1000;document.querySelectorAll('.opt').forEach(o=>{o.disabled=true;if(o.textContent==CP.ka)o.classList.add('ok')});if(!ok)el.classList.add('no');cpScore(ok,t,0,0,0);later(cpQ,ok?700:1600)}
function cpDone(){const p=cpMe();p.done=true;
if((CP.mode=='net'||CP.mode=='solo')&&!CP.paid&&p.g>0){CP.paid=1;const k='cp'+(CP.code||'s')+'_'+(CP.seed||CP.ts||0);S.cpPaid=S.cpPaid||[];if(!S.cpPaid.includes(k)){S.cpPaid=[k,...S.cpPaid].slice(0,30);S.gd=GD()+p.g;gLog(p.g,'🏆 تجميع الذهب — ما جمعته');save();later(()=>kPop(`🪙 <b>+${p.g.toLocaleString('en')}</b> <small>أُضيف ما جمعته إلى رصيدك</small>`,'turn',2600),700)}}
if(CP.mode=='net'){cpPush();return cpWait()}
if(CP.mode=='local'&&CP.i<CP.P.length-1){CP.i++;good();return cpTurn()}cpEnd(CP.P)}
const cpRank=P=>P.slice().sort((x,y)=>y.g-x.g||y.ok-x.ok||x.t-y.t);
function cpBoard(P,live){const md=['🥇','🥈','🥉'];return `<table class=cptb><tr><th>#</th><th>المتسابق</th><th>🪙 الذهب</th><th>✅</th><th>⏱️ متوسط<br>الإجابة</th></tr>${cpRank(P).map((p,i)=>`<tr${i==0&&!live?' class=win':''}><td>${md[i]||i+1}</td><td>${esc(p.n)}${live&&!p.done?' <small>('+p.q+')</small>':''}</td><td><b>${p.g}</b></td><td>${cpGame()=='w'?p.ok:p.ok+'/'+(p.q||CP.N)}</td><td>${cpGame()!='w'&&p.q?(p.t/p.q).toFixed(1)+' ث':'-'}</td></tr>`).join('')}</table>${live?'':'<p class=sm style="margin:0">⏱️ متوسط الإجابة = متوسط الثواني للسؤال الواحد</p>'}`}
// ----- النتيجة: الورود والبالونات وشهادة PDF -----
function cpRain(){let d=$('#cprain');if(d)d.remove();d=document.createElement('div');d.id='cprain';document.body.appendChild(d);
for(let i=0;i<46;i++){const e=document.createElement('span'),bl=i%2==0;e.textContent=bl?['🎈','🎈','🎉'][i%3]:['🌹','🌷','💐','🌸'][i%4];e.className=bl?'up':'dn';e.style.left=R(96)+'%';e.style.fontSize=(26+R(26))+'px';e.style.animationDuration=(4+Math.random()*4)+'s';e.style.animationDelay=(Math.random()*3)+'s';d.appendChild(e)}
setTimeout(()=>d.remove(),12000)}
function cpEnd(P,hist){cpOff();CP.final=P;const W=cpRank(P)[0],solo=P.length==1;
if(!hist&&!CP.saved){CP.saved=1;CP.ts=Date.now();S.cph=[{ts:CP.ts,game:cpGame(),N:CP.N,mode:CP.mode,P:P.map(p=>({n:p.n,g:p.g,ok:p.ok,q:p.q,t:+(+p.t).toFixed(2)}))},...(S.cph||[])].slice(0,10);save()}
if(!hist){good();clap(25);cpRain();say('أحسنت يا بطل')}
shell('تجميع الذهب 🏆',`<div id=cpx></div><div class="card cpw"><div class=res>🏆</div><div class=cpflow>🌹🎈🌷🎈🌹</div><p class=sm style="margin:0">${cpGName()}</p><h2>${solo?'أحسنت يا '+esc(W.n)+'!':'الفائز هو '+esc(W.n)+'!'}</h2><p class=cpbig>🪙 ${W.g} ذهبة</p><div class=cpflow>🎈🌹🎈🌷🎈</div>${cpBoard(P)}<button class=big onclick=cpPDF()>📄 مشاركة النتائج PDF</button>${hist?`<button class=big style="background:#5b6b8c" onclick=cpHist()>📜 رجوع إلى السجل</button>`:`<button class=big style="background:#18a999" onclick=contest()>🔁 مسابقة جديدة</button>`}</div>`)}
// ----- سجل آخر 10 مسابقات -----
function cpHist(){const H=S.cph||[];shell('سجل المسابقات 📜',`<div id=cpx></div>${H.length?H.map((h,i)=>{const W=cpRank(h.P)[0];return `<button class="card cph1" onclick=cpHistOpen(${i})><div><b>${(CPG[h.game]||CPG.q)[0]} ${h.P.length==1?'فردية':h.P.length+' متسابقين'}</b><small>${new Date(h.ts).toLocaleString('ar-SA-u-nu-latn',{day:'numeric',month:'short',hour:'numeric',minute:'2-digit'})} • ${h.game=='w'?h.N+' جولات':h.N+' سؤال'}</small></div><div class=cphw>🏆 ${esc(W.n)}<small>🪙 ${W.g}</small></div></button>`}).join(''):'<div class=card><p>لا توجد مسابقات بعد. العب مسابقة وستظهر هنا 🏆</p></div>'}<p class=sm style="text-align:center">يُحفظ آخر 10 مسابقات في حسابك</p>`)}
function cpHistOpen(i){const h=(S.cph||[])[i];if(!h)return;CP={mode:h.mode,game:h.game,N:h.N,ts:h.ts,saved:1};cpEnd(h.P,1)}
async function cpPDF(){const P=cpRank(CP.final),W=P[0],solo=P.length==1;try{await document.fonts.ready}catch(e){}
const c=document.createElement('canvas'),w=1240,h=1754;c.width=w;c.height=h;const x=c.getContext('2d'),F="'Baloo Bhaijaan 2',Tahoma,Arial,sans-serif";
const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#fff6d8');g.addColorStop(1,'#e8f5ff');x.fillStyle=g;x.fillRect(0,0,w,h);
x.strokeStyle='#f0b400';x.lineWidth=14;x.strokeRect(30,30,w-60,h-60);x.strokeStyle='#ffd34d';x.lineWidth=4;x.strokeRect(56,56,w-112,h-112);
const em=(t,X,Y,s)=>{x.font=`${s}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`;x.textAlign='center';x.fillText(t,X,Y)};
[['🎈',150,190,90],['🌹',260,150,70],['🎈',1090,190,90],['🌹',980,150,70],['🌷',130,360,64],['💐',1110,360,64],['🎉',300,300,60],['🎉',940,300,60]].forEach(a=>em(...a));
x.direction='rtl';x.textAlign='center';x.fillStyle='#1b2a5c';x.font=`800 64px ${F}`;x.fillText('🏆 مسابقة تجميع الذهب',w/2,180);
x.font=`600 30px ${F}`;x.fillStyle='#5b6b8c';x.fillText('نجوم الضرب • '+new Date(CP.ts||Date.now()).toLocaleDateString('ar-SA-u-nu-latn',{year:'numeric',month:'long',day:'numeric'})+' • '+CP.N+(cpGame()=='w'?' جولات • ':' سؤال • ')+CPG[cpGame()][1],w/2,240);
x.fillStyle='#1b2a5c';x.font=`800 52px ${F}`;x.fillText(solo?'أحسنت يا':'الفائز هو',w/2,400);
let ns=110;x.font=`800 ${ns}px ${F}`;while(x.measureText(W.n).width>w-380&&ns>40){ns-=4;x.font=`800 ${ns}px ${F}`}const nw=x.measureText(W.n).width;x.fillStyle='#e8a000';x.fillText(W.n,w/2,530);x.font=`800 48px ${F}`;x.fillStyle='#1b2a5c';x.fillText('🪙 '+W.g+' ذهبة',w/2,610);
em('🌹',w/2-nw/2-60,520,72);em('🌹',w/2+nw/2+60,520,72);
let y=720;const cols=[1080,850,580,410,235],hd=['#','المتسابق','الذهب','الصحيحة','متوسط الإجابة'];
x.fillStyle='#1b2a5c';x.fillRect(110,y-56,w-220,76);x.fillStyle='#fff';hd.forEach((t,i)=>{x.font=`800 ${i==4?24:32}px ${F}`;x.fillText(t,cols[i],y-6)});
const md=['🥇','🥈','🥉'],rh=Math.min(92,Math.floor(880/P.length));
P.forEach((p,i)=>{y+=rh;x.fillStyle=i==0?'#fff1b8':i%2?'#ffffff':'#f2f6ff';x.fillRect(110,y-rh+20,w-220,rh);x.fillStyle='#1b2a5c';x.font=`700 ${Math.min(38,rh*.45)}px ${F}`;
if(md[i])em(md[i],cols[0],y-rh*.25,Math.min(44,rh*.5));else{x.font=`700 34px ${F}`;x.fillText(String(i+1),cols[0],y-rh*.25)}x.font=`700 ${Math.min(38,rh*.45)}px ${F}`;
{let fs=Math.min(38,rh*.45);x.font=`700 ${fs}px ${F}`;while(x.measureText(p.n).width>360&&fs>16){fs-=2;x.font=`700 ${fs}px ${F}`}x.fillText(p.n,cols[1],y-rh*.25);x.font=`700 ${Math.min(38,rh*.45)}px ${F}`}x.fillText(String(p.g),cols[2],y-rh*.25);x.fillText(p.ok+'/'+CP.N,cols[3],y-rh*.25);x.fillText(p.q?(p.t/p.q).toFixed(1)+' ث':'-',cols[4],y-rh*.25)});
['🎈','🌹','🎈','🌷','🎈','🌹','🎈'].forEach((t,i)=>em(t,190+i*143,h-120,64));x.font=`600 26px ${F}`;x.fillStyle='#5b6b8c';x.fillText('⏱️ متوسط الإجابة: متوسط الثواني التي استغرقها المتسابق للإجابة عن السؤال الواحد',w/2,y+70);x.fillText('مبروك للجميع! 🌟',w/2,h-200);
const blob=jpgPDF(c),name=`تجميع-الذهب-${W.n}.pdf`.replace(/[\\/:*?"<>|]/g,''),file=new File([blob],name,{type:'application/pdf'});
try{if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],title:'مسابقة تجميع الذهب',text:(solo?'أحسنت يا ':'الفائز هو ')+W.n+' 🏆'});return}}catch(e){if(e&&e.name=='AbortError')return}
const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},4000);toast('📄 تم تنزيل ملف PDF')}
// PDF من صفحة واحدة فيها صورة اللوحة (يحافظ على الخط العربي كما يرسمه المتصفح)
function jpgPDF(c){const d=atob(c.toDataURL('image/jpeg',.9).split(',')[1]),img=new Uint8Array(d.length);for(let i=0;i<d.length;i++)img[i]=d.charCodeAt(i);
const enc=new TextEncoder(),parts=[],xr=[];let off=0;const push=v=>{const b=typeof v=='string'?enc.encode(v):v;parts.push(b);off+=b.length},obj=(n,f)=>{xr[n]=off;push(n+' 0 obj\n');f();push('\nendobj\n')};
push('%PDF-1.4\n');obj(1,()=>push('<</Type/Catalog/Pages 2 0 R>>'));obj(2,()=>push('<</Type/Pages/Kids[3 0 R]/Count 1>>'));
obj(3,()=>push('<</Type/Page/Parent 2 0 R/MediaBox[0 0 595 842]/Resources<</XObject<</Im0 4 0 R>>>>/Contents 5 0 R>>'));
obj(4,()=>{push(`<</Type/XObject/Subtype/Image/Width ${c.width}/Height ${c.height}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${img.length}>>\nstream\n`);push(img);push('\nendstream')});
const cs='q 595 0 0 842 0 0 cm /Im0 Do Q';obj(5,()=>push(`<</Length ${cs.length}>>\nstream\n${cs}\nendstream`));
const xo=off;push('xref\n0 6\n0000000000 65535 f \n'+[1,2,3,4,5].map(n=>String(xr[n]).padStart(10,'0')+' 00000 n \n').join(''));push(`trailer\n<</Size 6/Root 1 0 R>>\nstartxref\n${xo}\n%%EOF`);
return new Blob(parts,{type:'application/pdf'})}
// ----- عدة أجهزة: غرفة برمز من 4 أرقام -----
const roomRef=c=>FB.d.collection('rooms').doc(c);
const netErr=e=>{console.warn(e);toast(e&&e.code=='permission-denied'?'⚠️ يجب تحديث قواعد Firestore للمسابقة الجماعية':'⚠️ تعذّر الاتصال، تحقق من الإنترنت')};
async function cpCreate(){if(!netOK())return;const n=($('#cpn1').value||'').trim();if(!n){$('#cpn1').focus();return toast('✏️ اكتب اسمك أولًا')}S.cpme=n;save();try{let code=null;const easy=[...sh([10,20,30,40,50,60,70,80,90]),...sh([11,22,33,44,55,66,77,88,99]),...sh([100,200,300,400,500,600,700,800,900])];
for(const c of easy){const d=await roomRef(String(c)).get(),r=d.exists?d.data():null;if(!r||Date.now()-(r.ts||0)>3*3600e3||(r.state=='end'&&Date.now()-(r.ts||0)>600e3)){code=String(c);break}}
if(!code)code=String(10+R(90));
if(!await gPay('contest','cpc'+code+'_'+Date.now()))return;
const N=cpN();await roomRef(code).set({host:UID,N,game:S.cpgm||'q',tabs:cpTabs(),seed:Date.now()%1e9,state:'wait',ts:Date.now(),players:{[UID]:newP(n)}});cpRoom(code)}catch(e){netErr(e)}}
async function cpJoin(){if(!netOK())return;const code=($('#cpcode').value||'').replace(/\D/g,''),n=($('#cpn1').value||'').trim();if(!n){$('#cpn1').focus();return toast('✏️ اكتب اسمك أولًا')}if(code.length<2)return toast('اكتب رقم الغرفة، مثل 50');S.cpme=n;save();
try{const d=await roomRef(code).get();if(!d.exists||d.data().kind)return toast('لا توجد غرفة بهذا الرقم');const r=d.data();if(r.state!='wait'&&!(r.players||{})[UID])return toast('المسابقة بدأت بالفعل');if(!(r.players||{})[UID]&&!await gPay('contest','cpj'+code+'_'+r.seed))return;
const mine=(r.players||{})[UID];if(!mine)await roomRef(code).update({['players.'+UID]:newP(n)});else if(mine.n!=n)await roomRef(code).update({['players.'+UID+'.n']:n});cpRoom(code)}catch(e){netErr(e)}}
function cpRoom(code){invOn('c',code,'#cpx');chatOn('c'+code,'#cpx');cpOff();CP={mode:'net',code,view:'lobby',P:[],me:null};cpLobby();CP.uns=roomRef(code).onSnapshot(cpSnap,netErr)}
function cpSnap(d){if(!CP||CP.mode!='net')return;if(!$('#cpx')&&CP.view!='lobby')return cpOff();if(!d.exists)return;const r=CP.room=d.data();if(r.kind)return;const pl=r.players||{};CP.game=r.game||'q';
CP.P=Object.keys(pl).map(u=>Object.assign({u},pl[u]));CP.host=r.host==UID;
if(CP.view=='lobby'){if(r.state=='wait')return cpLobby();if(r.state=='play'||r.state=='end'){CP.N=r.N;CP.seed=r.seed;CP.Q=cpGenQ(r.game||'q',r.N,r.tabs,r.seed);CP.me=Object.assign({},pl[UID]||newP(S.cpme||NM()));CP.view='play';
 if(r.state=='end'||CP.me.done)return cpWait();return cpNetGo()}}
const all=CP.P.length&&CP.P.every(p=>p.done);
if(r.state=='end'||all){if(CP.host&&r.state!='end')roomRef(CP.code).update({state:'end'}).catch(()=>{});if(CP.view!='end'){CP.view='end';cpEnd(CP.P)}return}
if(CP.view=='wait')cpWait();else cpLive()}
function cpLobby(){const P=CP.P,host=CP.room&&CP.room.host==UID;
shell('غرفة المسابقة 📱',`<div id=cpx></div><div class="card cpt"><p class=sm>رقم الغرفة — أخبر به من سيشارك:</p><div class=cpcode dir=ltr>${CP.code}</div><p class=sm>يفتح كل متسابق «تجميع الذهب ← 📱 عدة أجهزة» من جواله، ويكتب هذا الرقم.</p><h3>المتسابقون (${P.length})</h3><div class=cppl>${P.map(p=>`<span>${esc(p.n)}${CP.room&&p.u==CP.room.host?' 👑':''}</span>`).join('')||'…'}</div>
<button class=buy onclick=cpRename()>✏️ تغيير اسمي</button>${host?`<button class=big onclick=cpNetStart()>🏁 ابدأ للجميع</button>`:'<p>⏳ بانتظار المضيف ليبدأ المسابقة…</p>'}${CP.room?`<p class=sm><b>${(CPG[CP.room.game||'q']||CPG.q).join(' ')}</b> • ${CP.room.game=='w'?CP.room.N+' جولات لكل متسابق':CP.room.N+' سؤال لكل متسابق • '+(CP.room.game=='k'?'علوم متنوعة':(CP.room.tabs||[]).length==10?'كل الجداول':'الجداول: '+(CP.room.tabs||[]).join('، '))}</p>`:''}</div>`)}
function cpRename(){const me=(CP.P.find(p=>p.u==UID)||{}).n||'';const n=(prompt('اكتب اسمك في المسابقة:',me)||'').trim().slice(0,20);if(!n||n==me)return;S.cpme=n;save();roomRef(CP.code).update({['players.'+UID+'.n']:n}).catch(netErr)}
function cpNetStart(){roomRef(CP.code).update({state:'play',ts:Date.now()}).catch(netErr)}
function cpNetGo(){shell('تجميع الذهب 🏆',`<div id=cpx></div><div class="card cpt"><h2>انطلقت المسابقة!</h2></div><div id=cplive></div>`);cpLive();cpGo()}
function cpPush(){const m=CP.me;roomRef(CP.code).update({['players.'+UID]:{n:m.n,g:m.g,ok:m.ok,q:m.q,t:+m.t.toFixed(2),done:!!m.done}}).catch(()=>{})}
function cpLive(){const e=$('#cplive');if(!e||!CP.P.length)return;const P=CP.P.map(p=>p.u==UID&&CP.me?Object.assign({},p,CP.me):p);e.innerHTML=`<div class=card><p class=sm style="margin:0 0 4px">📊 الترتيب الآن</p>${cpBoard(P,1)}</div>`}
function cpWait(){CP.view='wait';const P=CP.P.map(p=>p.u==UID&&CP.me?Object.assign({},p,CP.me):p),left=P.filter(p=>!p.done).length;
shell('تجميع الذهب 🏆',`<div id=cpx></div><div class="card cpt"><div class=res>⏳</div><h2>أنهيت أسئلتك! 🪙 ${CP.me?CP.me.g:0}</h2><p>بانتظار ${left} متسابق${left==1?'':'ين'}…</p>${cpBoard(P,1)}${CP.host?`<button class=big style="background:#5b6b8c" onclick="roomRef(CP.code).update({state:'end'})">🏁 أنهِ المسابقة الآن</button>`:''}</div>`)}
