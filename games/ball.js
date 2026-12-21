// ===== نجوم الضرب — games/ball.js: الكرة النطّاطة 🔴 (كرة تتحرك بالجاذبية وتنطّ، وتجيب بلمس فقاعة الجواب الصحيح) =====
// تستعمل أدوات الألعاب العامة من games/atari.js: rQ و rHud و rEnd و rLv
let BL=null;
let BLW=520;const BLH=480; // أبعاد اللوحة المنطقية (العرض يتغير في الوضع العرضي)
function ball(){clr();if(BL)BL.on=0;const lv=S.bll||1;BL={lv,free:!!S.blfree,on:0,ok:0,e:0,hp:3,nq:[0,8,10,12][lv],goal:[0,8,10,12][lv],keys:{}};
shell('الكرة النطّاطة 🔴',`<div class=bgame id=bgame><button class=blx onclick=blLand(0) aria-label="خروج من الوضع العرضي">✕</button><div id=rq class=rq>🔴 المس فقاعة الجواب الصحيح!</div><div class=bwrap><canvas id=blcv width=${BLW} height=${BLH}></canvas><div id=rhud class=rhud></div></div>
<div class=bpad><button class=bpl onpointerdown="blKey('l',1,event)" onpointerup="blKey('l',0)" onpointerleave="blKey('l',0)" onpointercancel="blKey('l',0)" oncontextmenu="return false">⬅️</button><button class=bpj onpointerdown="blKey('j',1,event)" onpointerup="blKey('j',0)" onpointerleave="blKey('j',0)" onpointercancel="blKey('j',0)" oncontextmenu="return false">⤴️<small>نطّ</small></button><button class=bpr onpointerdown="blKey('r',1,event)" onpointerup="blKey('r',0)" onpointerleave="blKey('r',0)" onpointercancel="blKey('r',0)" oncontextmenu="return false">➡️</button></div>
<div id=rpan class=card><h2>🔴 الكرة النطّاطة</h2><p>دحرج الكرة بالسهمين وانطّ بالزر الأوسط. الكرة ثقيلة: تسقط بوزنها وترتدّ عن الأرض. عند كل بوابة ⛔ قف تحت <b>فقاعة الجواب الصحيح</b> وانطّ إليها لتُفتح البوابة. الحفر والأشواك تُنقص قلبًا ❤️</p><div class=seg><button class="${S.blfree?'':'on'}" onclick="S.blfree=0;save();ball()">🧮 مع جدول الضرب</button><button class="${S.blfree?'on':''}" onclick="S.blfree=1;save();ball()">🎮 لعب حر</button></div>${S.blfree?'<p class=sm style="margin:4px 0">🎮 بلا أسئلة: اجمع العملات 🪙 ووصل إلى العلم 🏁</p>':''}${rLv('bll','ball')}<button class=big onclick=blGo()>🔴 ابدأ</button><button class=big style="background:#3b7ddd" onclick=blLand(1)>📱↔️ العب بالعرض</button></div></div>`);
blKeys();blBuild();blFit();blDraw()}
// 📱↔️ الوضع العرضي: ملء الشاشة وقفل الاتجاه (أندرويد)، أو تلقائيًا عند تدوير الجوال
function blLand(on){const el=$('#bgame');if(!el)return;S.blland=on?1:0;save();
if(on){try{const d=document.documentElement;(d.requestFullscreen?d.requestFullscreen({navigationUI:'hide'}):Promise.reject()).then(()=>screen.orientation&&screen.orientation.lock&&screen.orientation.lock('landscape')).catch(()=>{})}catch(e){}
 if(innerHeight>innerWidth)toast('📱↔️ أدِر الجوال بالعرض')}
else{try{screen.orientation&&screen.orientation.unlock&&screen.orientation.unlock()}catch(e){}try{document.fullscreenElement&&document.exitFullscreen()}catch(e){}}
setTimeout(blFit,250)}
function blFit(){const el=$('#bgame'),cv=$('#blcv');if(!el||!cv)return;const wide=innerWidth>innerHeight,land=wide&&(S.blland||innerHeight<560);el.classList.toggle('land',land);document.body.classList.toggle('bland',land);
const nw=land?Math.round(Math.max(520,Math.min(1100,BLH*innerWidth/innerHeight))):520;if(nw!==BLW){BLW=nw;cv.width=BLW;if(BL&&BL.o)BL.cam=BL.o.x-BLW*.35}blDraw()}
addEventListener('resize',()=>{if($('#bgame'))blFit();else document.body.classList.remove('bland')});
function blKey(k,on,ev){if(ev)ev.preventDefault();if(!BL)return;BL.keys[k]=on;if(k=='j'&&on)BL.jq=0.15}
function blKeys(){const m={ArrowLeft:'l',ArrowRight:'r',ArrowUp:'j',' ':'j',w:'j',a:'l',d:'r'},h=e=>{if(!$('#blcv')){removeEventListener('keydown',h);removeEventListener('keyup',u);return}const k=m[e.key];if(k){e.preventDefault();if(!e.repeat)blKey(k,1)}},u=e=>{const k=m[e.key];if(k)blKey(k,0)};addEventListener('keydown',h);addEventListener('keyup',u)}
// بناء المرحلة: منصّات وحفر وأشواك وبوابات أسئلة
function blBuild(){const g=BL,lv=g.lv,P=[],SP=[],Z=[],C=[];let x=-200,y=400,zi=0;
P.push({x,y,w:700,h:BLH-y+200});x+=700;
for(let i=0;g.free?i<g.nq*2:zi<g.nq;i++){const gap=i%3==2?0:60+R(40+lv*25),dy=(R(3)-1)*(30+lv*15);x+=gap;y=Math.max(260,Math.min(420,y+dy));
 const zone=i%3==1,w=zone?640:260+R(200);P.push({x,y,w,h:BLH-y+200});
 if(g.free){const n=2+R(2),arc=R(2);for(let k=0;k<n;k++)C.push({x:x+60+k*(w-120)/Math.max(1,n-1),y:y-(arc?60+Math.sin(Math.PI*k/Math.max(1,n-1))*90:45),got:0});if(i%3==1&&lv>1&&w>320)SP.push({x:x+w/2-30,y,w:60})}
 else if(zone){const zx=x+90,vals=[0,1,2];Z.push({x:zx,y,i:zi++,bub:vals.map(j=>({x:zx+j*175,y:y-150,r:36,alive:1})),gate:{x:x+w-40,y:y-260,w:26,h:260},open:0});}
 else if(lv>1&&w>320&&R(10)<4+lv){SP.push({x:x+w/2-30,y,w:60})}
 x+=w}
P.push({x:x+80,y:380,w:600,h:BLH});g.flag={x:x+300,y:380};g.P=P;g.SP=SP;g.Z=Z;g.zi=0;g.C=C;if(g.free){g.goal=C.length;g.done=0}
g.o={x:0,y:300,vx:0,vy:0,r:22,rot:0,gr:0};g.safe={x:0,y:300};g.cam=0;g.t=0;g.inv=0}
function blGo(){const g=BL;blBuild();g.on=1;g.ok=0;g.e=0;g.hp=3;g.keys={};$('#rpan').innerHTML='<p class="sm bltip" style="margin:0">⬅️ ➡️ للدحرجة • ⤴️ للنطّ (أو المسطرة والأسهم في لوحة المفاتيح)</p>';if(g.free){g.done=1;const q=$('#rq');if(q)q.innerHTML='🪙 اجمع العملات وانطلق إلى 🏁'}else blQ();blHud(g);g.tt=0;requestAnimationFrame(t=>blLoop(t,g))}
function blFreeEnd(g){const f=g.goal?g.ok/g.goal:1,n=g.hp<=0?0:f>=.9?3:f>=.6?2:1;chRes(n);if(n)award(n);kSfx('win');clap(16);cpRain();
$('#rpan').innerHTML=`<h2>🏁 وصلت!</h2><p>🪙 العملات: <b>${g.ok}</b> من ${g.goal} • ${'❤️'.repeat(g.hp)}</p><p>${'⭐'.repeat(n)}</p><button class=big onclick="ball()">🔁 العب مرة أخرى</button>`}
function blHud(g){if(!g.free)return rHud(g);const h=$('#rhud');if(h)h.innerHTML=`<span>🪙 ${g.ok}/${g.goal}</span><span>${'❤️'.repeat(Math.max(0,g.hp))}${'🤍'.repeat(Math.max(0,3-g.hp))}</span>`}
function blQ(){const g=BL,z=g.Z[g.zi];if(!z)return;rQ(g);z.bub.forEach((b,j)=>{b.v=g.vals[j]??g.ans;b.alive=1;b.bad=0});if(!z.bub.some(b=>b.v==g.ans))z.bub[R(3)].v=g.ans}
function blHit(msg,stay){const g=BL;if(g.inv>0)return;g.hp--;g.e++;oops();vib(120);toast(msg);blHud(g);if(g.hp<=0){g.on=0;blDraw();if(g.free){kSfx('bad');$('#rpan').innerHTML=`<h2>💥 انتهت اللعبة</h2><p>🪙 العملات: <b>${g.ok}</b></p><button class=big onclick="ball()">🔁 العب مرة أخرى</button>`;return}return rEnd(g,0,'الكرة النطّاطة','ball')}
g.inv=1.2;if(stay)return;const b=g.o;b.x=g.safe.x;b.y=g.safe.y-60;b.vx=0;b.vy=0}
function blLoop(t,g){if(g!==BL||!g.on||!$('#blcv'))return;if(!g.tt)g.tt=t;let dt=Math.min(.05,(t-g.tt)/1000);g.tt=t;if(document.hidden)dt=0;
const N=4;for(let i=0;i<N&&g.on;i++)blStep(g,dt/N);if(!g.on)return;blDraw();requestAnimationFrame(tt=>blLoop(tt,g))}
function blStep(g,dt){const b=g.o,K=g.keys,G=1900,ACC=g.lv==3?1150:1000,MAX=g.lv==3?360:320;g.t+=dt;if(g.inv>0)g.inv-=dt;if(g.jq>0)g.jq-=dt;
if(K.l)b.vx-=ACC*dt;if(K.r)b.vx+=ACC*dt;if(!K.l&&!K.r)b.vx*=Math.pow(b.gr>0?.04:.6,dt);b.vx=Math.max(-MAX,Math.min(MAX,b.vx));
b.vy+=G*dt;b.vy=Math.min(b.vy,1400);
if((K.j||g.jq>0)&&b.gr>0){b.vy=-820;b.gr=0;g.jq=0;tone(520,.06,'sine',.12);tone(780,.08,'sine',.1,.05)}
b.x+=b.vx*dt;b.y+=b.vy*dt;b.rot+=b.vx*dt/b.r;if(b.gr>0)b.gr-=dt;
const solids=g.P.slice();g.Z.forEach(z=>{if(!z.open)solids.push(z.gate)});
for(const p of solids){if(b.x+b.r<p.x||b.x-b.r>p.x+p.w||b.y+b.r<p.y||b.y-b.r>p.y+p.h)continue;
 const cx=Math.max(p.x,Math.min(b.x,p.x+p.w)),cy=Math.max(p.y,Math.min(b.y,p.y+p.h));let dx=b.x-cx,dy=b.y-cy,d=Math.hypot(dx,dy);
 if(d>=b.r)continue;if(d<1e-4){dx=0;dy=-1;d=1}const nx=dx/d,ny=dy/d,pen=b.r-d;b.x+=nx*pen;b.y+=ny*pen;const vn=b.vx*nx+b.vy*ny;
 if(vn<0){const e=ny<-.6?(Math.abs(vn)>260?.5:0):.3;b.vx-=(1+e)*vn*nx;b.vy-=(1+e)*vn*ny;if(Math.abs(vn)>260)tone(200+Math.min(300,Math.abs(vn)/4),.05,'triangle',.08)}
 if(ny<-.6){b.gr=.08;if(g.P.includes(p)&&!g.SP.some(s2=>Math.abs(b.x-(s2.x+s2.w/2))<s2.w/2+70))g.safe={x:Math.max(p.x+30,Math.min(b.x,p.x+p.w-30)),y:p.y}}}
// الأشواك
for(const s of g.SP)if(b.x>s.x-b.r*.5&&b.x<s.x+s.w+b.r*.5&&b.y+b.r>s.y-22)return blHit('🌵 أشواك!')
if(b.y>BLH+120)return blHit('🕳️ سقطت في الحفرة!');
// الفقاعات
const z=g.Z[g.zi];if(z&&!z.open)for(const q of z.bub){if(!q.alive)continue;if(Math.hypot(b.x-q.x,b.y-(q.y0??q.y))<b.r+q.r-(q.v==g.ans?-8:6)){
 if(q.v==g.ans){rec(g.a,g.b,true);g.ok++;z.open=1;q.alive=0;z.bub.forEach(o=>o.alive=0);tone(880,.08,'triangle',.15);tone(1320,.12,'triangle',.12,.08);good&&good();blHud(g);g.zi++;
  if(g.ok>=g.goal){g.done=1}else later(()=>{if(BL===g&&g.on)blQ()},600)}
 else{rec(g.a,g.b,false);q.alive=0;q.bad=1;g.e++;oops();vib(80);toast('❌ ليس '+q.v+' — جرّب فقاعة أخرى');b.vy=Math.max(b.vy,150);blHud(g)}break}}
if(g.free)for(const c of g.C)if(!c.got&&Math.hypot(b.x-c.x,b.y-c.y)<b.r+14){c.got=1;g.ok++;tone(1320,.06,'square',.08);tone(1760,.08,'square',.06,.05);blHud(g)}
if(g.done&&b.x>g.flag.x-10){g.on=0;blDraw();return g.free?blFreeEnd(g):rEnd(g,1,'الكرة النطّاطة','ball')}
const want=b.x-BLW*.35;g.cam+=(want-g.cam)*Math.min(1,dt*6)}
function blDraw(){const cv=$('#blcv');if(!cv||!BL)return;const x=cv.getContext('2d'),g=BL,cam=g.cam,b=g.o;
const sky=x.createLinearGradient(0,0,0,BLH);sky.addColorStop(0,'#7cc7ff');sky.addColorStop(1,'#dff3ff');x.fillStyle=sky;x.fillRect(0,0,BLW,BLH);
// تلال الخلفية
x.fillStyle='#b8e3c4';for(let i=-1;i<6;i++){const hx=i*260-(cam*.3)%260;x.beginPath();x.arc(hx,BLH-40,170,Math.PI,0);x.fill()}
x.fillStyle='#fff9';for(let i=-1;i<5;i++){const cx=i*300-(cam*.15)%300+80;x.beginPath();x.arc(cx,70,26,0,7);x.arc(cx+28,60,32,0,7);x.arc(cx+60,72,24,0,7);x.fill()}
x.save();x.translate(-cam,0);
for(const p of g.P){if(p.x+p.w<cam-20||p.x>cam+BLW+20)continue;x.fillStyle='#b4713d';x.fillRect(p.x,p.y,p.w,p.h);x.fillStyle='#9a5d2e';for(let yy=p.y+26;yy<BLH;yy+=30)for(let xx=p.x+((yy/30|0)%2)*20;xx<p.x+p.w;xx+=40)x.fillRect(xx,yy,18,4);x.fillStyle='#3fbf5a';x.fillRect(p.x,p.y,p.w,14);x.fillStyle='#2e9a46';x.fillRect(p.x,p.y+12,p.w,4)}
for(const s of g.SP){x.fillStyle='#8a94a6';for(let i=0;i<s.w;i+=15){x.beginPath();x.moveTo(s.x+i,s.y);x.lineTo(s.x+i+7.5,s.y-22);x.lineTo(s.x+i+15,s.y);x.fill()}}
g.Z.forEach((z,zi)=>{if(!z.open){const gt=z.gate;x.fillStyle='#e8579a';x.globalAlpha=.85;x.fillRect(gt.x,gt.y,gt.w,gt.h);x.globalAlpha=1;x.font='28px sans-serif';x.textAlign='center';x.fillText('⛔',gt.x+gt.w/2,gt.y-8)}
 if(zi===g.zi&&!z.open)for(const q of z.bub){if(!q.alive)continue;const fy=q.y+Math.sin(g.t*2.5+q.x)*4;x.fillStyle='#ffffffdd';x.strokeStyle='#2e8bff';x.lineWidth=4;x.beginPath();x.arc(q.x,fy,q.r,0,7);x.fill();x.stroke();x.fillStyle='#fff';x.beginPath();x.arc(q.x-12,fy-12,7,0,7);x.fill();x.fillStyle='#1b2a5c';x.font='bold 26px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(q.v,q.x,fy+1);x.textBaseline='alphabetic';q.y0=fy}});
for(const c of g.C||[]){if(c.got||c.x<cam-30||c.x>cam+BLW+30)continue;const sw=Math.abs(Math.cos(g.t*4+c.x));x.fillStyle='#ffcf3f';x.strokeStyle='#c98a00';x.lineWidth=3;x.beginPath();x.ellipse(c.x,c.y,13*sw+2,14,0,0,7);x.fill();x.stroke()}
// العلم
const f=g.flag;x.fillStyle='#555';x.fillRect(f.x,f.y-130,6,130);x.fillStyle=g.done?'#ffcf3f':'#ccc';x.beginPath();x.moveTo(f.x+6,f.y-130);x.lineTo(f.x+70,f.y-110);x.lineTo(f.x+6,f.y-90);x.fill();
// الكرة
if(!(g.inv>0&&((g.t*12)|0)%2)){x.save();x.translate(b.x,b.y);x.fillStyle='#0002';x.beginPath();x.ellipse(0,b.r+2,b.r*.9,5,0,0,7);x.fill();x.rotate(b.rot);
 const bg=x.createRadialGradient(-7,-8,3,0,0,b.r);bg.addColorStop(0,'#ff8a8a');bg.addColorStop(1,'#d81f2e');x.fillStyle=bg;x.beginPath();x.arc(0,0,b.r,0,7);x.fill();
 x.strokeStyle='#fff8';x.lineWidth=3;x.beginPath();x.arc(0,0,b.r*.6,-.6,.6);x.stroke();x.restore();x.fillStyle='#fffa';x.beginPath();x.arc(b.x-7,b.y-9,5,0,7);x.fill()}
x.restore();
if(g.done&&!g.free){x.fillStyle='#1b2a5ccc';x.fillRect(BLW/2-170,10,340,40);x.fillStyle='#fff';x.font='bold 22px sans-serif';x.textAlign='center';x.fillText('🏁 أحسنت! اذهب إلى العلم ←',BLW/2,38)}}
