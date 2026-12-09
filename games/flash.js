// ===== نجوم الضرب — games/flash.js: البطاقات التعليمية =====
// ===== البطاقات =====
let FC={};
function fcFacts(){const ts=tabs();let L=[];ts.forEach(a=>{for(let b=1;b<=10;b++)L.push([a,b])});
if(L.length>20){const u=new Set(),o=[];let g=0;while(o.length<20&&g++<500){const f=pick();if(!u.has(key(f[0],f[1]))){u.add(key(f[0],f[1]));o.push([f[0],f[1]])}}L=o}
return FC.sh?sh(L):L}
function cards(){clr();FC={m:S.fm||'deck',sh:S.fs!==0,rv:!!S.fr};const L=fcFacts();Object.assign(FC,{q:L.slice(),n:L.length,ok:0,first:new Set(),miss:new Set(),seen:new Set(),gd:0});FC.m=='deck'?fcDeck():fcGrid()}
function fcOpts(){const b=(js,l,on)=>`<button class="${on?'on':''}" onclick="${js};save();cards()">${l}</button>`;
return `<div class=seg>${b("S.fm='deck'",'🎴 بطاقة بطاقة',FC.m=='deck')+b("S.fm='grid'",'🧩 شبكة البطاقات',FC.m=='grid')}</div><div class=seg>${b('S.fs='+(FC.sh?0:1),'🔀 خلط الترتيب',FC.sh)+b('S.fr='+(FC.rv?0:1),'🔄 الرقم المخفي',FC.rv)}</div>`}
function face(f,back){const[a,b]=f,p=a*b;if(back)return FC.rv?`<div class=fq>${a} × <b>${b}</b> = ${p}</div><div class=fr>${b}</div>`:`<div class=fq>${a} × ${b} =</div><div class=fr>${p}</div>`;
return FC.rv?`<div class=fq>${a} × <bdi class=qm>؟</bdi> = ${p}</div><div class=fh>ما الرقم المخفي؟</div>`:`<div class=fq>${a} × ${b} = <bdi class=qm>؟</bdi></div><div class=fh>فكّر في الجواب</div>`}
const dotsM=([a,b])=>`<div class=fdots style="grid-template-columns:repeat(${b},8px)">${Array.from({length:a*b},(_,i)=>`<i style="background:hsl(${(i/b|0)*37+10},85%,58%)"></i>`).join('')}</div>`;
function fcDeck(){const f=FC.q[0];if(!f)return fcEnd();FC.cur=f;FC.flip=0;
shell('البطاقات 🎴',fcOpts()+`<div class=prog><i style="width:${(FC.n-FC.q.length)*100/FC.n}%"></i></div><p class=sm style="text-align:center;margin:0">✅ عرفت ${FC.ok} من ${FC.n} • باقي ${FC.q.length}</p><div class="fc fbig" id=fc onclick="fcFlip()"><div class=in><div class=fa>${face(f,0)}<span class=tap>👆 فكّر في الجواب، ثم اضغط لتقلب البطاقة</span></div><div class=fb>${face(f,1)}${dotsM(f)}</div></div></div><div id=fk style="visibility:hidden"><div class=fkt><i></i><span>🔊 استمع للبطاقة…</span></div><div class=opts><button class="opt fk1" disabled onclick="fcKnow(1)">✅ عرفتها</button><button class="opt fk0" disabled onclick="fcKnow(0)">🔁 أعدها لي</button></div></div>`)}
function fcFlip(){const e=$('#fc');if(!e||FC.flip)return;FC.flip=1;e.classList.add('on');tone(660,.12,'triangle',.15);const[a,b]=FC.cur,tk=FC.vt=(FC.vt||0)+1;
const bar=ms=>{const i=$('#fk .fkt i');if(i){i.style.transition='none';i.style.width='0';void i.offsetWidth;i.style.transition=`width ${ms}ms linear`;i.style.width='100%'}};
const ok=()=>{if(FC.vt!==tk||FC.flip!==1)return;FC.flip=2;const k=$('#fk');if(!k)return;k.querySelectorAll('button').forEach(b=>b.disabled=false);k.querySelector('.fkt').classList.add('done');k.querySelector('.fkt span').textContent='✅ الآن: هل عرفتها؟'};
later(()=>{const k=$('#fk');if(k)k.style.visibility='visible'},300);
if(!S.sound){bar(1200);return later(ok,1200)}
later(()=>{if(FC.vt!==tk)return;SAYD=null;say(`${a} ضرب ${b} يساوي ${a*b}`,ok);
let n=0;const chk=()=>{if(FC.vt!==tk)return;if(SAYD){const ms=SAYD.dur*1000;bar(ms);later(ok,Math.max(300,ms-300))}else if(++n<6)later(chk,80);else bar(2600)};chk()},350)}
function fcKnow(k){if(FC.flip!==2)return;FC.flip=0;const[a,b]=FC.cur,id=key(a,b);FC.q.shift();rec(a,b,!!k,1);
if(k){FC.ok++;if(!FC.miss.has(id))FC.first.add(id);S.gd=GD()+3;gLog(3,'🎴 البطاقات');save();toast('🪙 +3');FC.kc=(FC.kc||0)+1;(FC.rc=FC.rc||[]).push([a,b]);good();clap(3);const p=mid($('.fk1'));burst(p[0],p[1])}else{FC.miss.add(id);FC.q.splice(Math.min(FC.q.length,3),0,FC.cur);oops()}later(k&&FC.kc%10==0?fcTest:fcDeck,k?600:350)}
function fcTest(){const L=FC.rc||[];FC.rc=[];if(!L.length)return fcDeck();const [a,b]=L[R(L.length)];FC.t=[a,b];FC.tp=Math.round(L.length*1.5);FC.tl=Math.round(L.length*4.5);
shell('البطاقات 🎴',`<div class="card fctest"><div style="font-size:52px">🕵️</div><h2 style="margin:4px 0">اختبار الصدق!</h2><p class=sm style="margin:0 0 6px">قلت إنك تعرف هذه البطاقة… أثبت ذلك 😉<br>✅ الصح: <b>+${FC.tp}</b> ذهبة • ❌ الخطأ: <b>−${FC.tl}</b></p>${qHTML(a,b)}<div class=opts>${opts(a,b).map(v=>`<button class=opt onclick=fcTA(this,${v})>${v}</button>`).join('')}</div></div>`);say(`${a} ضرب ${b}`)}
function fcTA(el,v){const t=FC.t;if(!t)return;FC.t=null;const [a,b]=t,ok=v==a*b;rec(a,b,ok,1);document.querySelectorAll('.fctest .opt').forEach(o=>{o.disabled=true;if(+o.textContent==a*b)o.classList.add('ok')});
if(ok){el.classList.add('ok');const w=FC.tp||15;S.gd=GD()+w;gLog(w,'🕵️ اختبار الصدق — نجاح');good();clap(14);cpRain();kPop(`🕵️ <b>صادق وبطل!</b> <small>+🪙 ${w}</small>`,'turn',2000)}
else{el.classList.add('no');const d=Math.min(FC.tl||45,GD());S.gd=GD()-d;if(d)gLog(-d,'🕵️ اختبار الصدق — خطأ');oops();kPop(`🙈 <b>${a} × ${b} = ${a*b}</b> <small>−🪙 ${d} • راجعها مرة أخرى</small>`,'turn',2600);FC.q.splice(Math.min(FC.q.length,2),0,[a,b])}
save();later(fcDeck,ok?1800:2800)}
function fcEnd(){const r=FC.first.size/FC.n,n=r>=.9?3:r>=.7?2:r>=.4?1:0;award(n);if(n){good();clap(16);say('أحسنت يا بطل');for(let i=0;i<5;i++)later(()=>burst(R(innerWidth),R(300)+100),i*250)}
shell('البطاقات 🎴',`<div class=card><div class=res>${'⭐'.repeat(n)||'💪'}</div><h2>${n==3?'ذاكرة بطل!':n?'أحسنت!':'تمرّن أكثر وستحفظها!'}</h2><p>عرفت ${FC.first.size} من ${FC.n} من أول مرة</p>${U}<button class=big onclick="cards()">🎴 مجموعة جديدة</button></div>`)}
function fcGrid(){shell('البطاقات 🎴',fcOpts()+`<div class=gtools><button class=buy onclick="fcAll(1)">👀 اقلب الكل</button><button class=buy onclick="fcAll(0)">🙈 أخفِ الكل</button><button class=buy onclick="cards()">🔀 مجموعة جديدة</button></div><div class=fg>${FC.q.map((f,i)=>`<div class=fc id=g${i} onclick="fcG(${i})"><div class=in><div class=fa>${face(f,0)}</div><div class=fb>${face(f,1)}</div></div></div>`).join('')}</div><p class="sm gc" id=gc>قل الجواب بصوت عالٍ، ثم اقلب البطاقة لتتأكد!</p>`)}
function fcG(i){const e=$('#g'+i);if(!e)return;if(e.classList.toggle('on')){const[a,b]=FC.q[i];tone(660,.1,'triangle',.12);say(`${a} ضرب ${b} يساوي ${a*b}`);FC.seen.add(i);if(FC.seen.size==FC.q.length&&!FC.gd){FC.gd=1;good();clap(10);$('#gc').textContent='🎉 قلبت كل البطاقات! أحسنت'}}}
function fcAll(v){stopA();document.querySelectorAll('.fg .fc').forEach(e=>e.classList.toggle('on',!!v))}
