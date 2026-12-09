// ===== نجوم الضرب — games/arcade.js: الديناصور، القطة والسمك، متاهة الأسهم =====
// ===== 🦖 الهروب من الديناصور: حلّ المسائل لتأخذ طاقة وتركض أسرع، واقفز فوق مخاطر الغابة =====
let DN=null;
const DNE={50:36,40:30,25:24,20:20,10:14,5:10,1:6},DNOB=[['🕸️','علقت في شبكة العنكبوت!'],['🐍','ثعبان في الطريق!'],['🪨','تعثّرت بصخرة!'],['🌵','شوك!'],['🕳️','حفرة!'],['🪵','جذع شجرة!']];
function dino(){clr();const lv=S.dnl||1;DN={lv,d:0,dd:-320,v:0,en:60,jump:0,e:0,ok:0,t:0,on:1,FIN:5200+lv*900,dv:118+lv*14,ob:[],last:'',ph:'intro',warn:0};
for(let w=500;w<DN.FIN-300;w+=520+R(380))DN.ob.push({w,k:R(DNOB.length)});
shell('الهروب من الديناصور 🦖',`<div class=dnw><div class=dnsc id=dnsc><div class=dnmoon>🌕</div><div class="dnl dnl1"></div><div class="dnl dnl2"></div><div class=dnground></div>
<div id=dnw2>${DN.ob.map((o,i)=>`<span class=dnob id=dno${i} data-w=${o.w}>${DNOB[o.k][0]}</span>`).join('')}<span class=dnhome data-w=${DN.FIN}>🏡</span>${[...Array(14)].map((_,i)=>`<span class=dnbat data-w=${300+i*420} style="top:${10+R(30)}%">${['🦇','👀','🦉','🕷️'][i%4]}</span>`).join('')}</div>
<div class=dnkid id=dnkid><span class=dnrunner>🏃</span></div><div class=dnrex id=dnrex>🦖</div><div class=dnred id=dnred></div></div>
<div class=dnhud><span class=dnmeter><i id=dnmk style="right:0">🧒</i><i id=dnmr style="right:0">🦖</i><b>🏡</b></span><span class=dnen>⚡<span class=fgw><i id=dneg></i></span></span></div></div>
<div id=dnp class=card></div>`);

$('#dnp').innerHTML=`<h2>🦖 الديناصور جائع!</h2><p>اركض في الغابة حتى تصل إلى البيت 🏡. كل إجابة صحيحة تعطيك ⚡ طاقة لتركض أسرع — والأسرع في الإجابة يأخذ طاقة أكثر! والطاقة تجعلك <b>تقفز تلقائيًا</b> فوق مخاطر الغابة — فإن نفدت تتعثّر!</p><div class=seg>${[1,2,3].map(n=>`<button class="${lv==n?'on':''}" onclick="S.dnl=${n};save();dino()">${['🙂 سهل','😬 متوسط','😱 صعب'][n-1]}</button>`).join('')}</div><button class=big onclick=dnGo()>🏃 اهرب!</button>`;
DN.els=[...document.querySelectorAll('#dnw2 [data-w]')];dnDraw()}
function dnGo(){const g=DN;g.ph='run';g.t=0;dnQ();tone(120,.4,'sawtooth',.12);tone(90,.5,'sawtooth',.12,.2);requestAnimationFrame(t=>dnLoop(t,g))}
function dnQ(){const g=DN;if(g.ph!='run')return;const f=pick(g.last),a=f[0],b=f[1];g.last=key(a,b);g.a=a;g.b=b;g.lock=0;
$('#dnp').innerHTML=`${qHTML(a,b)}<div class=opts>${opts(a,b).map(v=>`<button class=opt onclick=dnA(this,${v})>${v}</button>`).join('')}</div><div id=dnf class=cpf></div>`}
function dnA(el,v){const g=DN;if(g.lock||g.ph!='run')return;g.lock=1;const ok=v==g.a*g.b;rec(g.a,g.b,ok);document.querySelectorAll('#dnp .opt').forEach(o=>o.disabled=true);
if(ok){const add=DNE[LASTG.g]||6;g.en=Math.min(100,g.en+add);g.ok++;el.classList.add('ok');$('#dnf').innerHTML=`+${add} ⚡`;tone(880,.08,'triangle',.12)}
else{g.en=Math.max(0,g.en-15);g.e++;el.classList.add('no');document.querySelectorAll('#dnp .opt').forEach(o=>{if(+o.textContent==g.a*g.b)o.classList.add('ok')});$('#dnf').innerHTML='<span style="color:#e8453c">−15 ⚡</span>';oops();const k=$('#dnkid');k&&k.classList.add('dnstum');later(()=>k&&k.classList.remove('dnstum'),500)}
later(dnQ,ok?260:900)}
function dnJump(){const g=DN;if(!g||g.ph!='run'||g.jump>0)return;g.jump=.75;tone(600,.12,'triangle',.12);tone(900,.1,'triangle',.1,.08)}
function dnLoop(t,g){if(g!==DN||!g.on||!$('#dnsc'))return;const dt=Math.min(.05,(t-(g.tt||t))/1000);g.tt=t;if(g.ph=='run'){g.t+=dt;
 g.en=Math.max(0,g.en-5.5*dt);g.v=70+g.en*2.4;g.d+=g.v*dt;g.dv+=(1.3+g.lv*.5)*dt;g.dd+=g.dv*dt;if(g.jump>0)g.jump-=dt;
 g.ob.forEach((o,i)=>{if(!o.j&&o.w-g.d<70&&o.w-g.d>0){o.j=1;if(g.en>=15){g.en-=12;g.jump=.75;tone(600,.12,'triangle',.12);tone(900,.1,'triangle',.1,.08)}}if(o.hit||Math.abs(o.w-g.d)>22)return;o.hit=1;if(g.jump>0){const e=$('#dno'+i);e&&e.classList.add('dnok')}else{g.en=Math.max(0,g.en-10);g.d-=40;toast(DNOB[o.k][0]+' '+DNOB[o.k][1]+' طاقتك قليلة — أجب لتقفز ⚡');tone(150,.2,'square',.1);const k=$('#dnkid');k&&k.classList.add('dnstum');later(()=>k&&k.classList.remove('dnstum'),600)}});
 const gap=g.d-g.dd;if(gap<170&&!g.warn){g.warn=1;tone(90,.6,'sawtooth',.15);toast('🦖 الديناصور يقترب! أجب بسرعة!');try{navigator.vibrate&&navigator.vibrate(200)}catch(e){}}if(gap>260)g.warn=0;
 if(g.d>=g.FIN)return dnEnd(1);if(gap<=0)return dnEnd(0)}
dnDraw();requestAnimationFrame(t=>dnLoop(t,g))}
function dnDraw(){const g=DN,sc=$('#dnsc');if(!sc)return;const W=sc.clientWidth,KX=W*.42,gap=g.d-g.dd;
g.els.forEach(e=>e.style.left=(KX-(e.dataset.w-g.d))+'px');$('#dnrex').style.left=Math.min(W-10,KX+gap*.75+40)+'px';
const k=$('#dnkid');k.style.left=KX+'px';k.classList.toggle('dnjmp',g.jump>0);k.classList.toggle('dnrun',g.ph=='run');$('#dnrex').classList.toggle('dnrun',g.ph=='run');
sc.style.setProperty('--p1',(g.d*.25)%600+'px');sc.style.setProperty('--p2',(g.d*.6)%400+'px');$('#dnred').style.opacity=g.ph=='run'?Math.max(0,Math.min(.6,(220-gap)/220)):0;
$('#dneg').style.width=g.en+'%';$('#dnmk').style.right=Math.min(100,g.d/g.FIN*100)+'%';$('#dnmr').style.right=Math.max(0,Math.min(100,g.dd/g.FIN*100))+'%'}
function dnEnd(win){const g=DN;g.ph='end';g.on=0;const n=win?(g.e<=2?3:g.e<=5?2:1):0;chRes(n);
if(win){award(n);good();clap(20);say('أحسنت يا بطل');for(let i=0;i<6;i++)later(()=>burst(R(innerWidth),R(300)+60),i*250)}else{tone(80,.8,'sawtooth',.18);oops()}
$('#dnp').innerHTML=`<div class=res>${win?'🏡🎉':'🦖😱'}</div><div class=res>${win?'⭐'.repeat(n):''}</div><h2>${win?'نجوت من الديناصور!':'أمسكك الديناصور!'}</h2><p>${win?`وصلت البيت في ${Math.round(g.t)} ثانية • ✅ ${g.ok} إجابة`:'أجب أسرع لتأخذ طاقة أكثر ⚡ — الطاقة تجعلك تركض وتقفز'}</p>${U}<button class=big onclick=dino()>🔁 ${win?'العب مرة أخرى':'حاول مرة أخرى'}</button><button class=big style="background:#18a999" onclick="history.back()">🎮 الألعاب</button>`}
// ===== 🐱 القطة والسمك: أطعم القطة بالإجابات الصحيحة قبل أن يفرغ شبعها =====
let CT=null;
const CTF={50:['🐠',26],40:['🐠',22],25:['🐟',18],20:['🐟',15],10:['🐟',12],5:['🦐',9],1:['🦐',6]};
function catg(){clr();const lv=S.ctl||1;CT={lv,full:70,fish:0,goal:15,e:0,on:1,ph:'intro',drain:3.2+lv*1.3,last:''};
shell('القطة والسمك 🐱',`<div class=ctsc id=ctsc><div class=ctwin>🪟</div><div class=ctrug></div><div class=ctcat id=ctcat><span id=ctface>😺</span></div><div class=ctbowl id=ctbowl>🥣</div><div class=ctz id=ctz></div></div>
<div class=cthud><span class=ctfull>🍽️ الشبع <span class=fgw><i id=ctbar></i></span></span><span class=ctfish>🐟 <b id=ctn>0</b>/${CT.goal}</span></div><div id=ctp class=card></div>`);
$('#ctp').innerHTML=`<h2>🐱 القطة جائعة!</h2><p>كل إجابة صحيحة تعطيها سمكة 🐟، والإجابة الأسرع سمكة أكبر 🐠 تُشبعها أكثر. شبع القطة ينقص مع الوقت — أطعمها ${CT.goal} سمكة لتنام سعيدة 😻</p><div class=seg>${[1,2,3].map(n=>`<button class="${lv==n?'on':''}" onclick="S.ctl=${n};save();catg()">${['🙂 سهل','😬 متوسط','😱 صعب'][n-1]}</button>`).join('')}</div><button class=big onclick=ctGo()>🐟 ابدأ الإطعام</button>`;ctDraw()}
function ctGo(){const g=CT;g.ph='play';ctQ();requestAnimationFrame(t=>ctLoop(t,g));ctMeow(1)}
function ctMeow(happy){if(!S.sound)return;try{const c=kAC(),o=c.createOscillator(),gn=c.createGain(),t=c.currentTime;o.type='triangle';const f=happy?620:480;o.frequency.setValueAtTime(f,t);o.frequency.linearRampToValueAtTime(f*1.35,t+.12);o.frequency.linearRampToValueAtTime(f*(happy?1.1:.8),t+.38);gn.gain.setValueAtTime(0,t);gn.gain.linearRampToValueAtTime(.12,t+.04);gn.gain.exponentialRampToValueAtTime(.001,t+.45);o.connect(gn);gn.connect(c.destination);o.start(t);o.stop(t+.5)}catch(e){}}
function ctQ(){const g=CT;if(g.ph!='play')return;const f=pick(g.last),a=f[0],b=f[1];g.last=key(a,b);g.a=a;g.b=b;g.lock=0;
$('#ctp').innerHTML=`${qHTML(a,b)}<div class=opts>${opts(a,b).map(v=>`<button class=opt onclick=ctA(this,${v})>${v}</button>`).join('')}</div><div id=ctf class=cpf></div>`;say(`${a} ضرب ${b}`)}
function ctA(el,v){const g=CT;if(g.lock||g.ph!='play')return;g.lock=1;const ok=v==g.a*g.b;rec(g.a,g.b,ok);document.querySelectorAll('#ctp .opt').forEach(o=>o.disabled=true);
if(ok){el.classList.add('ok');const[fe,add]=CTF[LASTG.g]||['🦐',6];ctThrow(el,fe,()=>{g.full=Math.min(100,g.full+add);g.fish++;$('#ctn').textContent=g.fish;const c=$('#ctcat');c&&(c.classList.remove('cteat'),void c.offsetWidth,c.classList.add('cteat'));ctMeow(1);kBell(1318,0,.07);if(g.fish>=g.goal)ctEnd(1)});$('#ctf').innerHTML=`${fe} +${add} شبع`}
else{el.classList.add('no');g.e++;g.full=Math.max(0,g.full-5);document.querySelectorAll('#ctp .opt').forEach(o=>{if(+o.textContent==g.a*g.b)o.classList.add('ok')});$('#ctf').innerHTML='<span style="color:#e8453c">😿 لا سمك هذه المرة</span>';ctMeow(0)}
later(ctQ,ok?650:1100)}
function ctThrow(from,fe,done){const to=$('#ctbowl');if(!to)return done();const a=from.getBoundingClientRect(),b=to.getBoundingClientRect(),f=document.createElement('div');f.className='ctfly';f.textContent=fe;f.style.left=a.left+a.width/2-20+'px';f.style.top=a.top+'px';app.appendChild(f);
requestAnimationFrame(()=>{f.style.transform=`translate(${b.left+b.width/2-(a.left+a.width/2)}px,${b.top-a.top}px) rotate(540deg) scale(1.3)`});setTimeout(()=>{f.remove();done()},600)}
function ctLoop(t,g){if(g!==CT||!g.on||!$('#ctsc'))return;const dt=Math.min(.05,(t-(g.tt||t))/1000);g.tt=t;if(g.ph=='play'){g.full=Math.max(0,g.full-g.drain*dt);if(g.full<=0)return ctEnd(0);
 if(g.full<25&&!g.warn){g.warn=1;toast('🙀 القطة جائعة جدًا! أسرع!');ctMeow(0);try{navigator.vibrate&&navigator.vibrate(150)}catch(e){}}if(g.full>35)g.warn=0}ctDraw();requestAnimationFrame(t=>ctLoop(t,g))}
function ctDraw(){const g=CT,b=$('#ctbar'),f=$('#ctface');if(!b)return;b.style.width=g.full+'%';const m=g.full>70?'😻':g.full>40?'😺':g.full>20?'😿':'🙀';if(f.textContent!==m)f.textContent=m;
$('#ctcat').style.transform=`scale(${1+g.fish*.025})`;$('#ctz').textContent=g.full<20?'💭🐟':''}
function ctEnd(win){const g=CT;g.ph='end';g.on=0;const n=win?(g.e<=2?3:g.e<=5?2:1):0;chRes(n);const f=$('#ctface');if(f)f.textContent=win?'😻':'😿';
if(win){award(n);good();clap(18);say('أحسنت يا بطل');$('#ctz').textContent='💤💕';for(let i=0;i<5;i++)later(()=>burst(R(innerWidth),R(260)+80),i*250)}else{ctMeow(0);oops();$('#ctz').textContent='💭🐟'}
$('#ctp').innerHTML=`<div class=res>${win?'😻💤':'😿'}</div><div class=res>${win?'⭐'.repeat(n):''}</div><h2>${win?'شبعت القطة ونامت سعيدة!':'القطة ما زالت جائعة!'}</h2><p>${win?`أطعمتها ${g.fish} سمكة 🐟`:`أطعمتها ${g.fish} من ${g.goal} سمكة — أجب أسرع لتعطيها سمكًا أكبر 🐠`}</p>${U}<button class=big onclick=catg()>🔁 ${win?'العب مرة أخرى':'حاول مرة أخرى'}</button><button class=big style="background:#18a999" onclick="history.back()">🎮 الألعاب</button>`}
// ===== 🏹 متاهة الأسهم: اضغط السهم ليخرج في اتجاهه إن كان طريقه فارغًا. كل سهم يحتاج ⚡ طاقة، والطاقة من حل المسائل =====
let AW=null;
const ADIR={u:[-1,0,'↑'],d:[1,0,'↓'],l:[0,-1,'←'],r:[0,1,'→']},ACOL={u:'#ff6b5b',d:'#2e8bff',l:'#18a959',r:'#8a63ff'},AEN={50:4,40:3,25:3,20:2,10:2,5:1,1:1};
// لوحة قابلة للحل دائمًا: كل سهم يُوضع وطريقه للخارج فارغ، فالحل هو إخراجها بالعكس
function awGen(n,fill){const g=Array.from({length:n},()=>Array(n).fill(null));let placed=0,tries=0;const free=(r,c,d)=>{let[y,x]=[r+ADIR[d][0],c+ADIR[d][1]];while(y>=0&&y<n&&x>=0&&x<n){if(g[y][x])return false;y+=ADIR[d][0];x+=ADIR[d][1]}return true};
while(placed<n*n*fill&&tries<4000){tries++;const r=R(n),c=R(n);if(g[r][c])continue;const ds=sh(['u','d','l','r']).filter(d=>free(r,c,d));if(!ds.length)continue;g[r][c]=ds[0];placed++}return g}
function arrows(){clr();const lv=S.awl||1,n=[5,6,7][lv-1];AW={lv,n,g:awGen(n,.72),en:4,e:0,moves:0,ph:'play',last:''};AW.total=AW.g.flat().filter(Boolean).length;awRender();awQ()}
function awRender(){const g=AW,left=g.g.flat().filter(Boolean).length;
shell('متاهة الأسهم 🏹',`<div class=awtop><span>🏹 باقي <b>${left}</b></span><span class=awen id=awen>⚡ <b>${g.en}</b></span><span>${'⭐'.repeat(3-Math.min(2,Math.floor(g.e/3)))}</span></div>
<div class=awgrid style="grid-template-columns:repeat(${g.n},1fr)">${g.g.map((row,r)=>row.map((d,c)=>d?`<button class=aw id=aw${r}_${c} style="--c:${ACOL[d]}" onclick=awTap(${r},${c})>${ADIR[d][2]}</button>`:`<i class=awe></i>`).join('')).join('')}</div>
<p class=sm style="text-align:center;margin:4px 0">اضغط السهم الذي طريقه فارغ ليخرج • كل سهم يحتاج ⚡ واحدة</p><div id=awp class=card></div>`,undefined);
if(g.ph=='play')awQ(1)}
function awQ(keep){const g=AW;if(g.ph!='play')return;if(keep&&g.a){$('#awp').innerHTML=g.qh;return}const f=pick(g.last),a=f[0],b=f[1];g.last=key(a,b);g.a=a;g.b=b;g.lock=0;
g.qh=`<p class=sm style="margin:0">⚡ حلّ لتشحن الطاقة (الأسرع يعطي طاقة أكثر)</p>${qHTML(a,b)}<div class=opts>${opts(a,b).map(v=>`<button class=opt onclick=awA(this,${v})>${v}</button>`).join('')}</div><div id=awf class=cpf></div>`;$('#awp').innerHTML=g.qh}
function awA(el,v){const g=AW;if(g.lock||g.ph!='play')return;g.lock=1;const ok=v==g.a*g.b;rec(g.a,g.b,ok);document.querySelectorAll('#awp .opt').forEach(o=>o.disabled=true);
if(ok){const add=AEN[LASTG.g]||1;g.en=Math.min(12,g.en+add);el.classList.add('ok');$('#awf').innerHTML=`+${add} ⚡`;kBell(1046,0,.08);const e=$('#awen');if(e){e.innerHTML=`⚡ <b>${g.en}</b>`;e.classList.remove('pop');void e.offsetWidth;e.classList.add('pop')}}
else{el.classList.add('no');document.querySelectorAll('#awp .opt').forEach(o=>{if(+o.textContent==g.a*g.b)o.classList.add('ok')});oops()}
g.a=0;later(()=>awQ(),ok?500:1100)}
function awTap(r,c){const g=AW;if(g.ph!='play'||!g.g[r][c])return;const el=$(`#aw${r}_${c}`);
if(g.en<1){el.classList.add('awno');later(()=>el.classList.remove('awno'),400);toast('⚡ نفدت الطاقة! حلّ مسألة لتشحنها');const p=$('#awp');p&&p.classList.add('awglow');later(()=>p&&p.classList.remove('awglow'),900);return}
const d=g.g[r][c],[dy,dx]=ADIR[d];let y=r+dy,x=c+dx,steps=0,blocked=null;while(y>=0&&y<g.n&&x>=0&&x<g.n){if(g.g[y][x]){blocked=[y,x];break}y+=dy;x+=dx;steps++}
g.en--;g.moves++;const e=$('#awen');if(e)e.innerHTML=`⚡ <b>${g.en}</b>`;
if(blocked){g.e++;g.en=Math.max(0,g.en-1);if(e)e.innerHTML=`⚡ <b>${g.en}</b>`;el.style.setProperty('--bx',dx*(steps*100+30)+'%');el.style.setProperty('--by',dy*(steps*100+30)+'%');el.classList.add('awbump');const b=$(`#aw${blocked[0]}_${blocked[1]}`);b&&b.classList.add('awhit');
 later(()=>{el.classList.remove('awbump');b&&b.classList.remove('awhit')},450);tone(160,.15,'square',.1);toast('💥 الطريق مسدود! −2 ⚡');return}
g.g[r][c]=null;el.style.setProperty('--fx',dx*900+'%');el.style.setProperty('--fy',dy*900+'%');el.classList.add('awout');kSwish(0,.1);kBell(PENTA[R(PENTA.length)],.04,.06);
later(()=>{el.outerHTML='<i class=awe></i>';const left=g.g.flat().filter(Boolean).length;const L=$('.awtop b');L&&(L.textContent=left);if(!left)awEnd()},380)}
function awEnd(){const g=AW;g.ph='end';const n=g.e<=1?3:g.e<=4?2:1;award(n);good();clap(18);kSfx('win');say('أحسنت يا بطل');for(let i=0;i<5;i++)later(()=>burst(R(innerWidth),R(300)+80),i*250);
$('#awp').innerHTML=`<div class=res>🏹🎉</div><div class=res>${'⭐'.repeat(n)}</div><h2>أخرجت كل الأسهم!</h2><p>${g.total} سهمًا • اصطدامات: ${g.e}</p>${U}<div class=seg>${[1,2,3].map(l=>`<button class="${g.lv==l?'on':''}" onclick="S.awl=${l};save();arrows()">${['🙂 5×5','😬 6×6','😱 7×7'][l-1]}</button>`).join('')}</div><button class=big onclick=arrows()>🔁 لوحة جديدة</button><button class=big style="background:#18a999" onclick="history.back()">🎮 الألعاب</button>`}
