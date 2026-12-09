// ===== نجوم الضرب — games/contest.js: مسابقة تجميع الذهب (الجزء الأول) =====
// ===== مسابقة تجميع الذهب =====
// فردية، أو جماعية على جهاز واحد (بالدور)، أو جماعية من عدة أجهزة عبر غرفة برمز (Firestore: rooms/{code})
let CP=null;
const cpGold=()=>`<span class=cpg>🪙</span>`;
function cpOff(){if(CP&&CP.uns){CP.uns();CP.uns=null}}
function rng(seed){let a=seed>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function genQs(N,tb,seed){const r=rng(seed),Q=[];let last='';for(let i=0;i<N;i++){let a,b,k,g=0;do{a=tb[Math.floor(r()*tb.length)];b=1+Math.floor(r()*10);k=a+'x'+b}while(k==last&&g++<20);last=k;Q.push([a,b])}return Q}
function contest(){clr();cpOff();CP=null;const m=S.cpm||'solo',q=S.cpq||100,b=(v,l)=>`<button class="${m==v?'on':''}" onclick="S.cpm='${v}';save();contest()">${l}</button>`,
wk=S.cpgm=='w',kk=S.cpgm=='k',qs=`<div class=cpqs${wk||kk?' style="display:none"':''}><h3>عدد الأسئلة</h3><div class=seg>${[10,20,50,100].map(n=>`<button class="${q==n?'on':''}" onclick="S.cpq=${n};save();this.parentNode.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x==this))">${n}</button>`).join('')}</div></div><div class=cpws${wk?'':' style="display:none"'}><h3>عدد الجولات (60 ثانية لكل جولة)</h3><div class=seg>${[2,3,5].map(n=>`<button class="${(S.cpwr||3)==n?'on':''}" onclick="S.cpwr=${n};save();this.parentNode.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x==this))">${n}</button>`).join('')}</div></div><div class=cpks${kk?'':' style="display:none"'}><h3>عدد أسئلة العلوم (10 ذهبات لكل إجابة صحيحة)</h3><div class=seg>${[20,50,70,100,200,500,1000].map(n=>`<button class="${(S.cpkq||50)==n?'on':''}" onclick="S.cpkq=${n};save();this.parentNode.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x==this))">${n}</button>`).join('')}</div></div>`;let body='';
const gu=cpGameUI();if(m=='solo')body=`<label class=cplb for=cpn1>✏️ اسم المتسابق (اكتبه كما تحب)</label><input id=cpn1 class=nm maxlength=20 value="${esc(NM())}" placeholder="اسم المتسابق">${qs}${gu}<button class=big onclick=cpStartLocal(1)>🏁 ابدأ</button>`;
else if(m=='local'){const ns=(S.cpn&&S.cpn.length>1?S.cpn:[NM(),'']);body=`<div id=cpl>${ns.map((n,i)=>cpRow(n,i)).join('')}</div><button class=buy onclick=cpAdd()>➕ أضف متسابقًا</button>${qs}${gu}<div id=cptbw${S.cpgm=='w'||S.cpgm=='k'?' style="display:none"':''}>${cpTabUI()}</div><p class=sm>يلعب المتسابقون بالدور على هذا الجهاز، وكلهم يُسألون نفس الأسئلة.</p><button class=big onclick=cpStartLocal(0)>🏁 ابدأ المسابقة</button>`}
else body=!FB?`<p>☁️ تحتاج هذه المسابقة اتصالًا بالإنترنت وفتح اللعبة من رابطها.</p>`:!UID?`<p>👤 سجّل الدخول أولًا، وكذلك كل من سيشارك من جواله.</p><button class=big onclick=acc()>👤 تسجيل الدخول</button>`:
`<label class=cplb for=cpn1>✏️ اسمك في المسابقة — يظهر للآخرين وفي الشهادة، ويمكن أن يختلف عن اسم حسابك</label><input id=cpn1 class=nm maxlength=20 value="${esc(S.cpme||'')}" placeholder="اكتب اسمك هنا">${qs}${gu}<div id=cptbw${S.cpgm=='w'||S.cpgm=='k'?' style="display:none"':''}>${cpTabUI()}</div><button class=big onclick=cpCreate()>🏠 أنشئ غرفة</button><h3>أو انضم إلى غرفة</h3><input id=cpcode class=nm inputmode=numeric maxlength=3 placeholder="رقم الغرفة (مثل 50)" dir=ltr><button class=big style="background:#18a999" onclick=cpJoin()>🔑 انضمام</button>`;
shell('تجميع الذهب 🏆',`<div id=cpx></div><p class=tip>🪙 كل إجابة صحيحة تعطي ذهبًا حسب سرعتك: نصف ثانية 50، ثانية 40، … والأكثر ذهبًا يفوز! وفي «كوّن الكلمات» تأخذ ذهبًا لكل كلمة حسب طولها، وفي «مسابقة العلوم» 10 ذهبات لكل إجابة صحيحة. الأسئلة ${m=='solo'?'من '+(cur?'جدول '+cur:'كل الجداول'):'من كل جداول الضرب، إلا إذا اختار المنظّم جداول معيّنة'}.</p><button class="buy cphb" onclick=cpHist()>📜 سجل المسابقات (${(S.cph||[]).length})</button><div class=card><div class=seg>${b('solo','👤 فردية')+b('local','👥 جهاز واحد')+b('net','📱 عدة أجهزة')}</div>${body}</div>`)}
const cpTabs=()=>{const t=(S.cptb||[]).filter(x=>x>=1&&x<=10);return t.length?t.sort((a,b)=>a-b):[1,2,3,4,5,6,7,8,9,10]};
function cpTabUI(){const t=cpTabs(),all=t.length==10;return `<h3>جداول الضرب</h3><div class=cptbs><button class="${all?'on':''}" onclick="S.cptb=[];save();cpTabRe()">الكل</button>${[1,2,3,4,5,6,7,8,9,10].map(n=>`<button class="${!all&&t.includes(n)?'on':''}" onclick="cpTabT(${n})">${n}</button>`).join('')}</div>`}
function cpTabT(n){let t=all10()?[]:cpTabs();t=t.includes(n)?t.filter(x=>x!=n):[...t,n];S.cptb=t.length==10?[]:t;save();cpTabRe()}
const all10=()=>cpTabs().length==10;function cpTabRe(){const e=$('#cptbw');if(e)e.innerHTML=cpTabUI()}
const cpRow=(n,i)=>`<div class=cpr><input class=nm maxlength=20 value="${esc(n)}" placeholder="اسم المتسابق"><button class=ic onclick="if(document.querySelectorAll('.cpr').length>2)this.parentNode.remove()" aria-label="حذف">✖️</button></div>`;
function cpAdd(){const l=$('#cpl');if(l.children.length<10)l.insertAdjacentHTML('beforeend',cpRow('',l.children.length))}
/* v3: عدد الجولات في «كوّن الكلمات» */
const cpN=()=>S.cpgm=='w'?(S.cpwr||3):S.cpgm=='k'?Math.min(S.cpkq||50,SQ.length):(S.cpq||100);
const newP=n=>({n,g:0,ok:0,q:0,t:0,done:false});
async function cpStartLocal(solo){const names=solo?[($('#cpn1').value||'').trim()||NM()]:[...document.querySelectorAll('.cpr input')].map(e=>e.value.trim()).filter(Boolean);
if(!solo&&names.length<2)return toast('اكتب اسمي متسابقَين على الأقل');if(!solo){S.cpn=names;save()}
if(!await gPay('contest','cpl'+Date.now()))return;
const N=cpN();CP={mode:solo?'solo':'local',game:S.cpgm||'q',seed:Date.now()%1e6,N,Q:cpGenQ(S.cpgm||'q',N,solo?tabs():cpTabs(),Date.now()%1e9),P:names.map(newP),i:0};cpTurn()}
function cpTurn(){const p=CP.P[CP.i];shell('تجميع الذهب 🏆',`<div id=cpx></div><div class="card cpt"><div class=res>🎯</div><h2>${CP.mode=='local'?'دور '+esc(p.n):'مستعد يا '+esc(p.n)+'؟'}</h2><p><b>${cpGName()}</b> • ${cpGame()=='w'?CP.N+' جولات • كوّن أكبر عدد من الكلمات!':cpGame()=='k'?CP.N+' سؤال علوم • 10 ذهبات لكل إجابة صحيحة!':CP.N+' سؤال • أجب بسرعة لتجمع ذهبًا أكثر!'}</p>${CP.mode=='local'&&CP.i?cpBoard(CP.P.slice(0,CP.i)):''}<button class=big onclick=cpGo()>🚀 أنا جاهز</button></div>`)}
function cpGo(){CP.rp=0;const ct=$('.cpt');let n=3;const step=()=>{if(!$('#cpx'))return;if(n){ct.innerHTML=`<div class="res cd">${n}</div>`;tone(440,.2,'square',.1);n--;later(step,700)}else cpQ()};step()}
const cpMe=()=>CP.mode=='net'?CP.me:CP.P[CP.i];
// ----- ألعاب المسابقة: كلها بنفس الأسئلة ونفس ذهب السرعة -----
const CPG={q:['⚡','أسئلة سريعة'],b:['🎈','فرقعة البالونات'],r:['🏎️','سباق السيارات'],m:['🃏','طابق البطاقات'],f:['🐸','قفزة الضفدع'],t:['🏗️','برج المكعبات'],x:['☄️','حارس الأرض'],v:['✅','صح أم خطأ'],s:['🪜','السلسلة المفقودة'],/* v1: الحرف الناقص في المسابقة */l:['🔤','الحرف الناقص'],/* v3: كوّن الكلمات في المسابقة */w:['🔠','كوّن الكلمات'],k:['🔬','مسابقة العلوم']};
const cpGame=()=>CP.game||'q',cpGName=()=>CPG[cpGame()].join(' ');
function cpGPick(k,el){S.cpgm=k;save();el.parentNode.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x==el));const w=k=='w',s=k=='k';document.querySelectorAll('.cpqs').forEach(e=>e.style.display=w||s?'none':'');document.querySelectorAll('.cpws').forEach(e=>e.style.display=w?'':'none');document.querySelectorAll('.cpks').forEach(e=>e.style.display=s?'':'none');const tb=document.getElementById('cptbw');if(tb)tb.style.display=w||s?'none':''}
function cpGameUI(){const g=S.cpgm||'q';return `<h3>اللعبة</h3><div class=cpgms>${Object.keys(CPG).map(k=>`<button class="${g==k?'on':''}" onclick="cpGPick('${k}',this)"><i>${CPG[k][0]}</i>${CPG[k][1]}</button>`).join('')}</div>`}
function cpHead(p){return `<div class=cph><span>${esc(p.n)}</span><span>${CPG[cpGame()][0]} ${cpGame()=='w'?'جولة':'❓'} ${Math.min(p.q+1,CP.N)}/${CP.N}</span></div><div class=cpgold><span class=cpcoin>🪙</span><b id=cpgt>${p.g}</b></div><div class=prog><i style="width:${p.q*100/CP.N}%"></i></div>${cpGame()=='k'?'<div class=cptimer><span class=cpnext>🪙 10 لكل إجابة صحيحة</span></div>':cpGame()=='w'?'<div class=cptimer><span id=cptm>60</span><small>ثانية</small></div>':'<div class=cptimer><span id=cptm>0.0</span><small>ثانية</small><span class=cpnext id=cpnx>🪙 50</span></div>'}`}
// عدّاد الوقت: يبدأ من الآن (لكل سؤال، أو لكل زوج في طابق البطاقات)
function cpTimer(){const tk=CP.tk=(CP.tk||0)+1;requestAnimationFrame(()=>{if(tk!==CP.tk)return;CP.qt=performance.now();const tick=()=>{const e=$('#cptm');if(!e||tk!==CP.tk)return;const t=(performance.now()-CP.qt)/1000,g=goldFor(t);e.textContent=t.toFixed(1);
const n=$('#cpnx');if(n&&n.dataset.g!=g){n.dataset.g=g;n.textContent='🪙 '+g;n.classList.remove('drop');void n.offsetWidth;n.classList.add('drop')}e.parentNode.classList.toggle('hot',t>2);requestAnimationFrame(tick)};tick()})}
// تسجيل إجابة: يحدّث الذهب والإحصاءات ويعرض «+40 🪙»
function cpScore(ok,t,miss,a,b){const p=cpMe();p.q++;p.t+=t;let g=0;
if(ok){g=cpGame()=='k'?10:miss?1:goldFor(t);p.g+=g;if(!miss)p.ok++;tone(1046,.08,'triangle',.15);if(g>=40)tone(1318,.15,'triangle',.15,.06);const gt=$('#cpgt');if(gt){gt.textContent=p.g;gt.classList.remove('pop');void gt.offsetWidth;gt.classList.add('pop')}}else oops();
const f=$('#cpf');if(f)f.innerHTML=ok?`+${g} 🪙 <small>⏱️ ${t.toFixed(1)} ث${g==50?' ⚡':''}</small>`:`<small>${CP.fb||a+' × '+b+' = '+a*b}</small>`;
if(CP.mode=='net')cpPush();return g}
const cpWrap=(inner,extra='')=>shell('تجميع الذهب 🏆',`<div id=cpx></div><div class="card cpcard">${cpHead(cpMe())}${inner}<div id=cpf class=cpf></div></div>${extra}${CP.mode=='net'?'<div id=cplive></div>':''}`);
function cpQ(){const p=cpMe();if(p.q>=CP.N)return cpDone();CP.lock=0;({q:cpQQ,b:cpQB,r:cpQR,m:cpQM,f:cpQF,t:cpQT,x:cpQX,v:cpQV,s:cpQS,l:cpQL,w:cpQW,k:cpQK})[cpGame()]();if(CP.mode=='net')cpLive()}
// ⚡ أسئلة سريعة
function cpQQ(){const[a,b]=CP.Q[cpMe().q];CP.a=a;CP.b=b;cpWrap(`<div class=q>${a} × ${b} = <bdi>؟</bdi></div><div class=opts>${opts(a,b).map(v=>`<button class=opt onclick=cpA(this,${v})>${v}</button>`).join('')}</div>`);cpTimer()}
function cpA(el,v){if(CP.lock)return;CP.lock=1;CP.tk++;const ok=v==CP.a*CP.b,t=(performance.now()-CP.qt)/1000;document.querySelectorAll('.opt').forEach(o=>o.disabled=true);
if(ok)el.classList.add('ok');else{el.classList.add('no');document.querySelectorAll('.opt').forEach(o=>{if(+o.textContent==CP.a*CP.b)o.classList.add('ok')})}
cpScore(ok,t,0,CP.a,CP.b);if(cpGame()=='r')cpCar();later(cpQ,ok?(cpGame()=='r'?650:380):1100)}
// 🏎️ سباق السيارات: كل ذهبة تدفع السيارة، والمسافة = الذهب
const cpPos=g=>Math.min(100,g/(CP.N*50)*100*1.6);
function cpTrack(){const me=cpMe(),P=CP.mode=='net'?CP.P.map(p=>p.u==UID?Object.assign({},p,me):p):CP.P.filter((p,i)=>i<=CP.i),mc=myCar();
return `<div class=cptrack>${P.map(p=>{const mine=p===me||p.u==UID||p.n==me.n&&CP.mode!='net',c=mine?mc:{s:(p.n.length*7)%100,c:CARC[(p.n.length*3)%CARC.length]};
return `<div class="cplane${mine?' me':''}"><span class=cpln>${esc(p.n)}</span><div class=cpcarw ${mine?'id=cpme':''} style="right:${mine?(CP.rp||0):cpPos(p.g)}%"><span class=cpcar>${isP(c.s)?carSVG(PC(c.s).top,c.c,40):carSVG(c.s,c.c,40)}</span></div><span class=cpfl>🏁</span></div>`}).join('')}</div>`}
function cpCar(){const e=$('#cpme');const x=cpPos(cpMe().g);CP.rp=x;if(e)e.style.right=x+'%'}
function cpQR(){const[a,b]=CP.Q[cpMe().q];CP.a=a;CP.b=b;cpWrap(`${cpTrack()}<div class=q>${a} × ${b} = <bdi>؟</bdi></div><div class=opts>${opts(a,b).map(v=>`<button class=opt onclick=cpA(this,${v})>${v}</button>`).join('')}</div>`);cpTimer()}
// 🎈 فرقعة البالونات: البالونات تصعد، اضغط على الجواب الصحيح قبل أن تطير
function cpQB(){const p=cpMe(),[a,b]=CP.Q[p.q];CP.a=a;CP.b=b;const qi=p.q,cols=['#ff6b5b','#ffc531','#3ed6a0','#4aa3ff','#8a63ff','#ff8ad8'];
const o=sh(opts(a,b)),xs=sh([4,28,52,76]);
cpWrap(`<div class=q>${a} × ${b} = <bdi>؟</bdi></div><div class=cparena>${o.map((v,i)=>`<button class=cpbal style="left:${xs[i]}%;--c:${cols[(qi+i)%cols.length]};animation-delay:${i*.15}s" onclick=cpBal(this,${v})><span>${v}</span></button>`).join('')}</div>`);cpTimer();
later(()=>{if(cpMe().q!==qi||CP.lock)return;CP.lock=1;CP.tk++;document.querySelectorAll('.cpbal').forEach(e=>{e.disabled=true;if(+e.textContent==a*b)e.classList.add('right')});cpScore(false,7,0,a,b);later(cpQ,1100)},7000)}
function cpBal(el,v){if(CP.lock)return;CP.lock=1;CP.tk++;const ok=v==CP.a*CP.b,t=(performance.now()-CP.qt)/1000;document.querySelectorAll('.cpbal').forEach(e=>e.disabled=true);
if(ok){el.classList.add('pop');const r=el.getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height/2)}else{el.classList.add('bad');document.querySelectorAll('.cpbal').forEach(e=>{if(+e.textContent==CP.a*CP.b)e.classList.add('right')})}
cpScore(ok,t,0,CP.a,CP.b);later(cpQ,ok?450:1100)}
// 🐸 الضفدع في المسابقة
function cpQF(){const p=cpMe(),[a,b]=CP.Q[p.q];CP.a=a;CP.b=b;const o=sh(opts(a,b)).slice(0,3);if(!o.includes(a*b))o[R(3)]=a*b;const pos=p.q*100/CP.N;
cpWrap(`<div class=cpriver><span class=cpfrog style="right:${pos}%">🐸</span><span class=cpisl>🏝️</span></div>${qHTML(a,b)}<div class=pads>${o.map(v=>`<button class=pad onclick="cpPad(this,${v})"><span>${v}</span></button>`).join('')}</div>`);cpTimer()}
function cpPad(el,v){if(CP.lock)return;CP.lock=1;CP.tk++;const ok=v==CP.a*CP.b,t=(performance.now()-CP.qt)/1000;document.querySelectorAll('.pad').forEach(e=>e.disabled=true);
if(ok)el.classList.add('hop');else{el.classList.add('sink');document.querySelectorAll('.pad').forEach(e=>{if(+e.textContent==CP.a*CP.b)e.classList.add('right')})}
cpScore(ok,t,0,CP.a,CP.b);const f=$('.cpfrog');if(ok&&f)f.style.right=cpMe().q*100/CP.N+'%';later(cpQ,ok?500:1100)}
// 🏗️ البرج في المسابقة: الطوابق = الإجابات الصحيحة (يظهر آخر 10)
function cpQT(){const p=cpMe(),[a,b]=CP.Q[p.q];CP.a=a;CP.b=b;const h=p.ok,sh0=Math.max(0,h-10);
cpWrap(`<div class="twr cptw">${Array.from({length:h-sh0},(_,i)=>`<i style="background:${TWC[(i+sh0)%TWC.length]};width:${120-((i+sh0)%10)*3}px"></i>`).join('')}<b class=twbase></b><span class=cptwn>🏗️ ${h}</span></div>${qHTML(a,b)}<div class=opts>${opts(a,b).map(v=>`<button class=opt onclick=cpA(this,${v})>${v}</button>`).join('')}</div>`);cpTimer()}
// ☄️ النيازك في المسابقة
function cpQX(){const p=cpMe(),[a,b]=CP.Q[p.q],qi=p.q;CP.a=a;CP.b=b;const o=sh(opts(a,b)).slice(0,3);if(!o.includes(a*b))o[R(3)]=a*b;const xs=sh([8,40,72]);
cpWrap(`${qHTML(a,b)}<div class="space cpsp">${o.map((v,i)=>`<button class=met style="left:${xs[i]}%;animation-duration:7s" onclick="cpMet(this,${v})"><span>${v}</span></button>`).join('')}<div class=earth>🌍🏙️🌳🏠🌳🏙️🌍</div></div>`);cpTimer();
later(()=>{if(cpMe().q!==qi||CP.lock)return;CP.lock=1;CP.tk++;document.querySelectorAll('.met').forEach(e=>{e.disabled=true;if(+e.textContent==a*b)e.classList.add('right')});cpScore(false,7,0,a,b);later(cpQ,1100)},7000)}
function cpMet(el,v){if(CP.lock)return;CP.lock=1;CP.tk++;const ok=v==CP.a*CP.b,t=(performance.now()-CP.qt)/1000;document.querySelectorAll('.met').forEach(e=>{e.disabled=true;e.style.animationPlayState='paused'});
if(ok){el.classList.add('boom');tone(300,.2,'square',.12)}else{el.classList.add('bad');document.querySelectorAll('.met').forEach(e=>{if(+e.textContent==CP.a*CP.b)e.classList.add('right')})}
cpScore(ok,t,0,CP.a,CP.b);later(cpQ,ok?450:1100)}
// ✅ صح أم خطأ في المسابقة: نفس المعادلة (صحيحة أو خاطئة) لكل المتسابقين
function cpQV(){const p=cpMe(),[a,b]=CP.Q[p.q],r=rng((CP.seed||7)+p.q*131),w=[a*b+a,a*b-a,a*b+b,a*b+1,a*b-1,a*(b+1)].filter(x=>x>0&&x!=a*b);CP.a=a;CP.b=b;CP.c=r()<.5?a*b:w[Math.floor(r()*w.length)];
cpWrap(`<div class=q>${a} × ${b} = ${CP.c}</div><div class=tfb><button class="opt tfy" onclick=cpTF(this,1)>✅ صح</button><button class="opt tfn" onclick=cpTF(this,0)>❌ خطأ</button></div>`);cpTimer()}
function cpTF(el,y){if(CP.lock)return;CP.lock=1;CP.tk++;const ok=!!y==(CP.c==CP.a*CP.b),t=(performance.now()-CP.qt)/1000;document.querySelectorAll('.opt').forEach(e=>e.disabled=true);el.classList.add(ok?'ok':'no');
cpScore(ok,t,0,CP.a,CP.b);later(cpQ,ok?380:1100)}
// 🪜 السلسلة في المسابقة: الرقم الناقص هو ناتج المسألة
function cpQS(){const p=cpMe(),[a,b]=CP.Q[p.q];CP.a=a;CP.b=b;const m=Math.min(b-1,1+p.q%3),k=b-m,terms=[0,1,2,3,4].map(i=>a*(k+i));
cpWrap(`<div class="q seq">${terms.map((t,i)=>i==m?'<b class=sqm>؟</b>':`<span>${t}</span>`).join('<i>،</i>')}</div><div class=opts>${opts(a,b).map(v=>`<button class=opt onclick=cpA(this,${v})>${v}</button>`).join('')}</div>`);cpTimer()}
/* v1: 🔤 الحرف الناقص في المسابقة — نفس الكلمة والحرف لكل المتسابقين (مبذور بـ CP.seed) ونفس ذهب السرعة */
function cpQL(){const p=cpMe(),sd=(CP.seed||7)>>>0;CP.wo=CP.wo||shR(LTW.map((_,i)=>i),rng(sd+5));const q=ltMake(CP.wo[p.q%LTW.length],rng(sd+p.q*977));CP.lc=q.c;CP.fb=q.w;
cpWrap(`${ltView(q)}${ltOpts(q,'cpL')}`);cpTimer()}
function cpL(el,v){if(CP.lock)return;CP.lock=1;CP.tk++;const ok=v==CP.lc,t=(performance.now()-CP.qt)/1000;document.querySelectorAll('.opt').forEach(o=>{o.disabled=true;if(o.textContent==CP.lc)o.classList.add('ok')});
if(!ok)el.classList.add('no');cpScore(ok,t,0,0,0);later(cpQ,ok?380:1100)}
/* v3: 🔠 كوّن الكلمات في المسابقة — كل جولة 60 ثانية بنفس الحروف لكل المتسابقين، وكل كلمة تعطي ذهبًا حسب طولها */
const WG=[0,0,15,30,50,80,120,180];
function cpQW(){const p=cpMe(),r=wRound(rng(((CP.seed||7)>>>0)+p.q*7919)),tk=CP.tk=(CP.tk||0)+1;GX={w:1,cp:1,r,T:60,t0:0,sc:0,gold:0,f:[],sel:[],end:0};
cpWrap(`<p class=tip style="margin:4px 0">💡 كوّن كلمات من الحروف — فيها كلمة من <b>${r.mx}</b> حروف!</p><b id=wsc hidden></b><div class=wcur id=wcur onclick=wClr()></div><div class=wfb id=wfb></div><div class=wtiles id=wtl></div>
<div class=wbtns style="grid-template-columns:1fr 1fr 2fr"><button class=wb onclick=wDel() aria-label="حذف">⌫</button><button class=wb onclick=wShuf() aria-label="خلط">🔀</button><button class="wb wgo" onclick=wSend()>✅ أرسل</button></div>
<p class=sm id=wcnt style="text-align:center;margin:0"></p><div class=wlen id=wlen></div><div class=wfound id=wfd></div>`);
GX.t0=Date.now();wDraw();cpWTick(tk)}
function cpWTick(tk){const g=GX;if(tk!==CP.tk||!g||!g.cp||g.end)return;const left=Math.max(0,g.T-(Date.now()-g.t0)/1000),e=$('#cptm');if(!e)return;e.textContent=Math.ceil(left);e.parentNode.classList.toggle('hot',left<10);if(left<=0)return cpWEnd();later(()=>cpWTick(tk),250)}
function cpWSend(){const g=GX,r=g.r,w=g.sel.map(i=>r.L[i]).join('');
if(w.length<2)return wFb('اختر حرفين على الأقل',1);
if(g.f.includes(w)){g.sel=[];wDraw();oops();return wFb('وجدتها من قبل 😉',1)}
if(!r.ok.includes(w)){g.sel=[];wDraw();oops();wRej(w);return wFb('ليست في قائمتنا 🤔',1)}/* v4: تسجيل المرفوضة */
const p=cpMe(),n=w.length,gd=WG[Math.min(n,7)];g.f.push(w);g.sc+=gd;g.gold+=gd;p.g+=gd;p.ok++;g.sel=[];wDraw();
const gt=$('#cpgt');if(gt){gt.textContent=p.g;gt.classList.remove('pop');void gt.offsetWidth;gt.classList.add('pop')}
tone(1046,.08,'triangle',.15);if(n>=5){tone(1318,.15,'triangle',.15,.06);burst(innerWidth/2,260)}
wFb(`✅ ${r.d.get(w)}  +${gd} 🪙`,0);if(CP.mode=='net')cpPush();if(g.f.length==r.ok.length)cpWEnd()}
function cpWEnd(){const g=GX;if(!g||!g.cp||g.end)return;g.end=1;CP.tk++;const p=cpMe();p.q++;p.t+=Math.min(g.T,(Date.now()-g.t0)/1000);if(CP.mode=='net')cpPush();save();
shell('تجميع الذهب 🏆',`<div id=cpx></div><div class="card cpt"><div class=res>⏰</div><h2>انتهت الجولة ${p.q}</h2><p>🔠 ${g.f.length} كلمة • 🪙 +${g.gold}</p></div>`);later(cpQ,1800)}
// 🃏 طابق البطاقات: كل مسألة مع ناتجها، الذهب حسب الوقت حتى كل مطابقة
function cpQM(){const p=cpMe(),k=Math.min(4,CP.N-p.q),items=CP.Q.slice(p.q,p.q+k).map(([a,b],i)=>({a,b,i,miss:0,done:0}));CP.mr={items,sel:null};
const cards=sh([...items.map(it=>({k:'q',i:it.i,t:`${it.a} × ${it.b}`})),...items.map(it=>({k:'a',i:it.i,t:it.a*it.b}))]);
cpWrap(`<p class=sm style="text-align:center;margin:4px 0">اضغط على مسألة ثم على ناتجها</p><div class=cpmg>${cards.map(c=>`<button class="cpmc ${c.k}" data-k=${c.k} data-i=${c.i} onclick=cpMC(this)>${c.t}</button>`).join('')}</div>`);cpTimer()}
function cpMC(el){const M=CP.mr;if(!M||el.classList.contains('done'))return;const k=el.dataset.k,i=+el.dataset.i;
if(!M.sel||M.sel.dataset.k==k){if(M.sel)M.sel.classList.remove('sel');M.sel=el;el.classList.add('sel');tone(600,.05,'triangle',.08);return}
const s=M.sel;M.sel=null;s.classList.remove('sel');const q=k=='q'?el:s,a=k=='a'?el:s,it=M.items[+q.dataset.i-M.items[0].i],ok=it.a*it.b==+a.textContent;
if(!ok){it.miss=1;[q,a].forEach(e=>{e.classList.add('bad');later(()=>e.classList.remove('bad'),500)});oops();return}
const fi=M.items.find(x=>!x.done&&x.a*x.b==it.a*it.b&&+q.dataset.i==x.i)||it;fi.done=1;[q,a].forEach(e=>e.classList.add('done'));
const t=(performance.now()-CP.qt)/1000;cpScore(true,t,fi.miss,fi.a,fi.b);const pg=$('.prog i');if(pg)pg.style.width=cpMe().q*100/CP.N+'%';
if(M.items.every(x=>x.done)){CP.tk++;later(cpQ,500)}else cpTimer()}
