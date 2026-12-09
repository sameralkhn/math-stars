// ===== نجوم الضرب — games/atari.js: الدودة 🐛 والدبابة 🪖 =====
// ===== ألعاب الأتاري: الدودة 🐛 والدبابة 🪖 =====
const RDIR={u:[0,-1],d:[0,1],l:[-1,0],r:[1,0]},ROPP={u:'d',d:'u',l:'r',r:'l'};
function rPad(pre,fire){return `<div class=rpad><div class=rpdir>${[['u','⬆️'],['l','⬅️'],['r','➡️'],['d','⬇️']].map(([k,e])=>`<button class="rp${k}" onpointerdown="${pre}Dir('${k}',1,event)" onpointerup="${pre}Dir('${k}',0)" onpointerleave="${pre}Dir('${k}',0)" oncontextmenu="return false">${e}</button>`).join('')}</div>${fire?`<button class=rpf onpointerdown="${pre}Fire(event)" oncontextmenu="return false">🔥<small>أطلق</small></button>`:''}</div>`}
function rSwipe(el,fn){let x0,y0;el.addEventListener('touchstart',e=>{x0=e.touches[0].clientX;y0=e.touches[0].clientY},{passive:true});el.addEventListener('touchend',e=>{if(x0==null)return;const dx=e.changedTouches[0].clientX-x0,dy=e.changedTouches[0].clientY-y0;x0=null;if(Math.max(Math.abs(dx),Math.abs(dy))<20)return;fn(Math.abs(dx)>Math.abs(dy)?(dx>0?'r':'l'):(dy>0?'d':'u'))},{passive:true})}
function rKeys(pre,fire){const h=e=>{if(!document.getElementById(pre+'cv')){removeEventListener('keydown',h);removeEventListener('keyup',u);return}const m={ArrowUp:'u',ArrowDown:'d',ArrowLeft:'l',ArrowRight:'r'}[e.key];if(m){e.preventDefault();window[pre+'Dir'](m,1)}else if(fire&&(e.key==' '||e.key=='Enter')){e.preventDefault();window[pre+'Fire']()}},u=e=>{const m={ArrowUp:'u',ArrowDown:'d',ArrowLeft:'l',ArrowRight:'r'}[e.key];if(m)window[pre+'Dir'](m,0)};addEventListener('keydown',h);addEventListener('keyup',u)}
function rQ(g){const f=pick(g.last);g.last=key(f[0],f[1]);g.a=f[0];g.b=f[1];g.ans=f[0]*f[1];const o=sh(opts(f[0],f[1]));g.vals=o;const q=$('#rq');if(q)q.innerHTML=`<span>${f[0]} × ${f[1]} = <b>؟</b></span>`}
function rHud(g,extra){const h=$('#rhud');if(h)h.innerHTML=`<span>✅ ${g.ok}/${g.goal}</span><span>${'❤️'.repeat(Math.max(0,g.hp))}${'🤍'.repeat(Math.max(0,3-g.hp))}</span>${extra||''}`}
function rEnd(g,win,title,again){g.on=0;const n=g.ok>=g.goal?3:g.ok>=g.goal*.6?2:g.ok>=g.goal*.3?1:0;chRes(n);if(n)award(n);if(win){kSfx('win');clap(16);cpRain()}else kSfx('bad');
$('#rpan').innerHTML=`<h2>${win?'🎉 فزت!':'💥 انتهت اللعبة'}</h2><p>✅ إجابات صحيحة: <b>${g.ok}</b> • ❌ ${g.e}</p><p>${'⭐'.repeat(n)||'حاول مرة أخرى 💪'}</p><button class=big onclick="${again}()">🔁 العب مرة أخرى</button>`}
function rLv(v,fn){return `<div class=seg>${[1,2,3].map(n=>`<button class="${(S[v]||1)==n?'on':''}" onclick="S.${v}=${n};save();${fn}()">${['🙂 سهل','😬 متوسط','😱 صعب'][n-1]}</button>`).join('')}</div>`}

// ----- الدودة -----
let SN=null;
function snake(){clr();const lv=S.snl||1;SN={lv,on:0,N:15,ok:0,e:0,hp:3,goal:12};
shell('الدودة 🐛',`<div id=rq class=rq>🐛 كُل الرقم الصحيح!</div><div class=rwrap><canvas id=sncv width=450 height=450></canvas><div id=rhud class=rhud></div></div>${rPad('sn')}
<div id=rpan class=card><h2>🐛 الدودة الجائعة</h2><p>حرّك الدودة بالأسهم أو بسحب إصبعك على اللوح، وكُل <b>الرقم الذي هو جواب المسألة</b> لتكبر. الرقم الخطأ يُنقص قلبًا ❤️، والاصطدام بالجدار أو بنفسك كذلك!</p>${rLv('snl','snake')}<button class=big onclick=snGo()>🐛 ابدأ</button></div>`);
rSwipe($('#sncv'),d=>snDir(d,1));rKeys('sn');snDraw()}
function snGo(){const g=SN,c=7;g.on=1;g.body=[[c,c],[c-1,c],[c-2,c]];g.dir='r';g.nd='r';g.grow=0;g.ok=0;g.e=0;g.hp=3;g.step=[0,230,170,125][g.lv];g.acc=0;$('#rpan').innerHTML='<p class=sm style="margin:0">⬆️⬇️⬅️➡️ أو اسحب إصبعك على اللوح</p>';snFood();rHud(g);requestAnimationFrame(t=>snLoop(t,g))}
function snFood(){const g=SN;rQ(g);const occ=new Set(g.body.map(p=>p+''));g.food=g.vals.map(v=>{let p;do p=[R(g.N),R(g.N)];while(occ.has(p+'')||Math.abs(p[0]-g.body[0][0])+Math.abs(p[1]-g.body[0][1])<4);occ.add(p+'');return {p,v}})}
function snDir(d,on,ev){if(ev)ev.preventDefault();if(!on||!SN||!SN.on)return;if(d!==ROPP[SN.dir])SN.nd=d}
function snHit(msg){const g=SN;g.hp--;g.e++;oops();vib(120);toast(msg);rHud(g);if(g.hp<=0)return rEnd(g,0,'الدودة','snake');const c=7;g.body=[[c,c],[c-1,c],[c-2,c]];g.dir=g.nd='r';snFood()}
function snLoop(t,g){if(g!==SN||!g.on||!$('#sncv'))return;const dt=Math.min(100,t-(g.tt||t));g.tt=t;g.acc+=dt;
if(g.acc>=g.step){g.acc=0;g.dir=g.nd;const h=g.body[0],n=[h[0]+RDIR[g.dir][0],h[1]+RDIR[g.dir][1]];
 if(n[0]<0||n[1]<0||n[0]>=g.N||n[1]>=g.N)snHit('💥 اصطدمت بالجدار!');else if(g.body.some((p,i)=>i<g.body.length-1&&p[0]==n[0]&&p[1]==n[1]))snHit('💥 عضضت نفسك!');
 else{g.body.unshift(n);const fi=g.food.findIndex(f=>f.p[0]==n[0]&&f.p[1]==n[1]);
  if(fi>=0){const f=g.food[fi];if(f.v==g.ans){rec(g.a,g.b,true);g.ok++;g.grow+=2;tone(880,.08,'triangle',.15);tone(1320,.1,'triangle',.12,.08);if(g.ok>=g.goal){snDraw();return rEnd(g,1,'الدودة','snake')}snFood()}
   else{rec(g.a,g.b,false);g.food.splice(fi,1);toast(`❌ ${g.a} × ${g.b} = ${g.ans}`);g.hp--;g.e++;oops();vib(120);if(g.hp<=0){snDraw();rHud(g);return rEnd(g,0,'الدودة','snake')}}rHud(g)}
  if(g.grow>0)g.grow--;else g.body.pop()}}
snDraw();requestAnimationFrame(tt=>snLoop(tt,g))}
function snDraw(){const cv=$('#sncv');if(!cv)return;const x=cv.getContext('2d'),g=SN,N=g.N,s=cv.width/N;x.fillStyle='#1d3b2a';x.fillRect(0,0,cv.width,cv.height);
for(let i=0;i<N;i++)for(let j=0;j<N;j++)if((i+j)%2){x.fillStyle='#21452f';x.fillRect(i*s,j*s,s,s)}
(g.food||[]).forEach(f=>{const [i,j]=f.p;x.fillStyle='#ffd23f';x.beginPath();x.arc(i*s+s/2,j*s+s/2,s*.62,0,7);x.fill();x.fillStyle='#1b2a5c';x.font=`900 ${s*(f.v>99?.5:.62)}px sans-serif`;x.textAlign='center';x.textBaseline='middle';x.fillText(f.v,i*s+s/2,j*s+s/2+1)});
(g.body||[]).forEach((p,k)=>{x.fillStyle=k?(k%2?'#7ed957':'#5fc23d'):'#ff8a1f';x.beginPath();x.roundRect?x.roundRect(p[0]*s+2,p[1]*s+2,s-4,s-4,s*.35):x.rect(p[0]*s+2,p[1]*s+2,s-4,s-4);x.fill()});
if(g.body){const h=g.body[0],d=RDIR[g.dir];const ex=h[0]*s+s/2+d[0]*s*.15,ey=h[1]*s+s/2+d[1]*s*.15,px=d[1]*s*.18,py=d[0]*s*.18;[[1],[-1]].forEach(([q])=>{x.fillStyle='#fff';x.beginPath();x.arc(ex+px*q,ey+py*q,s*.13,0,7);x.fill();x.fillStyle='#000';x.beginPath();x.arc(ex+px*q+d[0]*2,ey+py*q+d[1]*2,s*.06,0,7);x.fill()})}}

// ----- الدبابة (على طريقة معارك الدبابات الكلاسيكية) -----
// لوح 26×26 خلية (16px)، الدبابة 2×2. 0 فارغ 1 طوب 2 فولاذ 3 ماء 4 عشب
let TK=null;const TC=16,TB=416;
const TKMAPS=[
["............."
,".B.B.B.B.B.B."
,".B.B.B.B.B.B."
,".B.B.BSB.B.B."
,".B.B.B.B.B.B."
,".B.B.....B.B."
,".....B.B....."
,"S.BB.....BB.S"
,".....B.B....."
,".B.B.BBB.B.B."
,".B.B.B.B.B.B."
,".B.B.....B.B."
,".B.B.....B.B."],
["..S...S...S.."
,".BB.GGGGG.BB."
,".BB.......BB."
,"....WW.WW...."
,"GG.........GG"
,"GB.SS.B.SS.BG"
,"GB....B....BG"
,"...BBBBBBB..."
,".WW.......WW."
,".B..B.B.B..B."
,".B.GGGGGGG.B."
,".B.........B."
,"............."],
["....S...S...."
,".BB.B.G.B.BB."
,".BB.B.G.B.BB."
,".....SSS....."
,"WW.B.....B.WW"
,"...B.GGG.B..."
,".S.B.GBG.B.S."
,"...B.GGG.B..."
,"BB.........BB"
,"..BB.WWW.BB.."
,".B.........B."
,".B.BB...BB.B."
,"............."]];
const TKT={b:{sp:42,bs:230,hp:1,pt:100,c:'#c9ccd6'},f:{sp:84,bs:240,hp:1,pt:200,c:'#d8dbe4'},p:{sp:46,bs:380,hp:1,pt:300,c:'#bfc3cf'},a:{sp:42,bs:250,hp:4,pt:400,c:'#9fdc8a'}};
const TKBON=[['⭐','نجمة: قذائف أقوى'],['⛑️','خوذة: درع مؤقت'],['💣','قنبلة: تدمّر كل الأعداء'],['🧱','مجرفة: فولاذ حول النسر'],['🪖','دبابة: حياة إضافية'],['⏱️','ساعة: تجميد الأعداء']];
function tank(){clr();TK={on:0,stage:1,lives:3,score:0,ok:0,e:0,pow:0,hold:null};
shell('الدبابة 🪖',`<div class=rwrap style="width:min(100%,calc((100svh - 330px)*1.15))"><canvas id=tkcv width=480 height=416></canvas></div>${rPad('tk',1)}
<div id=rpan class=card><h2>🪖 معركة الدبابات</h2><p>احمِ <b>النسر 🦅</b> في أسفل اللوح ودمّر 20 دبابة عدو في كل مرحلة. الطوب يتكسّر، والفولاذ لا، والماء لا يُعبر، والعشب يخفيك. الدبابات الحمراء الوامضة تُسقط <b>جوائز</b> — التقطها وأجب عن المسألة لتحصل عليها!</p><button class=big onclick=tkGo()>🪖 ابدأ المعركة</button></div>`);
rKeys('tk',1);tkLoad();tkDraw(0)}
function tkLoad(){const g=TK,L=TKMAPS[(g.stage-1)%TKMAPS.length],m=[...Array(26)].map(()=>Array(26).fill(0)),code={B:1,S:2,W:3,G:4};
for(let r=0;r<13;r++)for(let c=0;c<13;c++){const v=code[L[r][c]]||0;for(let a=0;a<2;a++)for(let b=0;b<2;b++)m[r*2+a][c*2+b]=v}
for(let y=22;y<26;y++)for(let x=10;x<16;x++)m[y][x]=0;g.m=m;tkBaseWall(1);for(const [x,y] of [[0,0],[12,0],[24,0],[8,24]])for(let a=0;a<2;a++)for(let b=0;b<2;b++)m[y+a][x+b]=0;
g.base={x:192,y:384,dead:0};g.en=[];g.bul=[];g.fx=[];g.bon=null;g.left=20;g.queue=tkQueue(g.stage);g.spT=1;g.spI=0;g.frz=0;g.shov=0;g.clear=0;g.p=null;tkSpawnP()}
function tkBaseWall(v){const m=TK.m;for(const [x,y] of [[11,23],[12,23],[13,23],[14,23],[11,24],[11,25],[14,24],[14,25]])m[y][x]=v}
function tkQueue(s){const q=[];for(let i=0;i<20;i++){const r=R(10);q.push(s<2?(r<7?'b':r<9?'f':'p'):r<4?'b':r<6?'f':r<8?'p':'a')}return q}
function tkSpawnP(){TK.p={x:128,y:384,d:'u',sp:96,cd:0,sh:3,me:1,hp:1,mv:0}}
function tkGo(){const g=TK;g.on=1;$('#rpan').innerHTML=`<p class=sm style="margin:0">⬆️⬇️⬅️➡️ للحركة • 🔥 للإطلاق • احمِ النسر 🦅</p>`;g.tt=0;requestAnimationFrame(t=>tkLoop(t,g))}
function tkDir(d,on,ev){if(ev)ev.preventDefault();if(!TK)return;if(on)TK.hold=d;else if(TK.hold==d)TK.hold=null}
function tkFire(ev){if(ev)ev.preventDefault();const g=TK;if(!g||!g.on||g.pause||!g.p||g.p.spawn)return;const mine=g.bul.filter(b=>b.me).length;if(mine>=(g.pow>=2?2:1)||g.p.cd>0)return;g.p.cd=.12;tkShoot(g.p,g.pow>=1?420:300);tone(300,.05,'square',.08);tone(160,.08,'sawtooth',.06,.03)}
function tkShoot(t,sp){const d=RDIR[t.d];TK.bul.push({x:t.x+16+d[0]*14,y:t.y+16+d[1]*14,d:t.d,sp,me:!!t.me,o:t,pw:t.me?TK.pow:0})}
const tkSolid=v=>v==1||v==2||v==3;
function tkBlocked(t,x,y){if(x<0||y<0||x>TB-32||y>TB-32)return true;const m=TK.m;for(let cy=Math.floor(y/TC);cy<=Math.floor((y+31)/TC);cy++)for(let cx=Math.floor(x/TC);cx<=Math.floor((x+31)/TC);cx++)if(tkSolid(m[cy][cx]))return true;
if(x<TK.base.x+32&&x+32>TK.base.x&&y<TK.base.y+32&&y+32>TK.base.y)return true;
for(const o of [TK.p,...TK.en]){if(!o||o===t||o.spawn)continue;const ov=(ax,ay)=>ax<o.x+32&&ax+32>o.x&&ay<o.y+32&&ay+32>o.y;if(ov(x,y)&&!ov(t.x,t.y))return true}return false}
function tkMove(t,d,dt){if(t.d!=d){if(RDIR[d][0])t.y=Math.round(t.y/TC)*TC;else t.x=Math.round(t.x/TC)*TC;t.d=d}let n=t.sp*dt,moved=false;const dx=RDIR[d][0],dy=RDIR[d][1];
while(n>0){const s=Math.min(1,n);if(tkBlocked(t,t.x+dx*s,t.y+dy*s))break;t.x+=dx*s;t.y+=dy*s;n-=s;moved=true}t.mv+=moved?dt:0;return moved}
function tkBoom(x,y,big){TK.fx.push({x,y,t:0,big:!!big});tone(big?90:180,big?.35:.12,'sawtooth',big?.15:.08)}
function tkHitCells(b){const m=TK.m,d=RDIR[b.d],pts=d[0]?[[b.x,b.y-6],[b.x,b.y+6]]:[[b.x-6,b.y],[b.x+6,b.y]];let hit=false;
for(const [px,py] of pts){const cx=Math.floor(px/TC),cy=Math.floor(py/TC);if(cx<0||cy<0||cx>25||cy>25)continue;const v=m[cy][cx];if(v==1){m[cy][cx]=0;hit=true}else if(v==2){hit=true;if(b.pw>=3)m[cy][cx]=0}}return hit}
function tkLoop(t,g){if(g!==TK||!g.on||!$('#tkcv'))return;const dt=Math.min(.05,(t-(g.tt||t))/1000);g.tt=t;g.T=(g.T||0)+dt;if(!g.pause)tkStep(g,dt);tkDraw(g.T);if(g.on)requestAnimationFrame(tt=>tkLoop(tt,g))}
function tkStep(g,dt){const p=g.p;
if(g.clear){g.clear-=dt;if(g.clear<=0){g.stage++;tkLoad();kPop(`🚩 <b>المرحلة ${g.stage}</b>`,'turn',1800)}return}
if(p){if(p.spawn){p.spawn-=dt;if(p.spawn<=0)p.spawn=0}else{p.cd-=dt;if(p.sh>0)p.sh-=dt;if(g.hold)tkMove(p,g.hold,dt)}}
// spawn enemies
g.spT-=dt;if(g.spT<=0&&g.queue.length&&g.en.length<4){const sx=[0,192,384][g.spI%3];g.spI++;const tp=g.queue.shift(),T=TKT[tp],idx=20-g.queue.length;g.en.push({x:sx,y:0,d:'d',tp,sp:T.sp*(1+g.stage*.05),hp:T.hp,spawn:.9,cd:1+Math.random()*1.5,turn:1+Math.random()*2,bonus:[4,11,18].includes(idx),mv:0});g.spT=Math.max(1.2,2.6-g.stage*.2)}
if(g.frz>0)g.frz-=dt;if(g.shov>0){g.shov-=dt;if(g.shov<=0)tkBaseWall(1)}
g.en.forEach(e=>{if(e.spawn){e.spawn-=dt;if(e.spawn<0)e.spawn=0;return}if(g.frz>0)return;e.turn-=dt;const ok=tkMove(e,e.d,dt);
 if(!ok||e.turn<=0){e.turn=.6+Math.random()*2.2;const r=Math.random();const toB=e.x<g.base.x-8?'r':e.x>g.base.x+8?'l':'d';e.d=r<.35?'d':r<.55?toB:r<.75?'l':r<.92?'r':'u'}
 e.cd-=dt;if(e.cd<=0&&!g.bul.some(b=>b.o===e)){e.cd=.6+Math.random()*(2.2-Math.min(1,g.stage*.15));tkShoot(e,TKT[e.tp].bs)}});
// bullets
for(const b of g.bul){if(b.dead)continue;let n=b.sp*dt;const d=RDIR[b.d];while(n>0&&!b.dead){const s=Math.min(4,n);n-=s;b.x+=d[0]*s;b.y+=d[1]*s;
 if(b.x<0||b.y<0||b.x>=TB||b.y>=TB){b.dead=1;tone(500,.03,'square',.04);break}
 if(tkHitCells(b)){b.dead=1;tkBoom(b.x,b.y);break}
 if(!g.base.dead&&b.x>g.base.x&&b.x<g.base.x+32&&b.y>g.base.y&&b.y<g.base.y+32){b.dead=1;g.base.dead=1;tkBoom(g.base.x+16,g.base.y+16,1);return tkOver('💥 دُمّر النسر!')}
 for(const o of g.bul)if(o!==b&&!o.dead&&o.me!==b.me&&Math.abs(o.x-b.x)<7&&Math.abs(o.y-b.y)<7){o.dead=b.dead=1}if(b.dead)break;
 if(b.me){const e=g.en.find(e=>!e.spawn&&b.x>e.x&&b.x<e.x+32&&b.y>e.y&&b.y<e.y+32);if(e){b.dead=1;if(e.bonus){e.bonus=0;tkBonus()}e.hp--;if(e.hp<=0){g.en.splice(g.en.indexOf(e),1);g.left--;g.score+=TKT[e.tp].pt;tkBoom(e.x+16,e.y+16,1);vib(40);if(g.left<=0)tkClear()}else tone(700,.06,'square',.08)}}
 else if(p&&!p.spawn&&b.x>p.x&&b.x<p.x+32&&b.y>p.y&&b.y<p.y+32){b.dead=1;if(p.sh>0)break;tkBoom(p.x+16,p.y+16,1);vib(200);g.lives--;g.pow=0;if(g.lives<0)return tkOver('💥 دُمّرت كل دباباتك!');tkSpawnP();g.p.spawn=.9}}}
g.bul=g.bul.filter(b=>!b.dead);g.fx.forEach(f=>f.t+=dt);g.fx=g.fx.filter(f=>f.t<.4);
if(g.bon){g.bon.t-=dt;if(g.bon.t<=0)g.bon=null;else if(p&&!p.spawn&&Math.abs(p.x-g.bon.x)<26&&Math.abs(p.y-g.bon.y)<26)tkBonusQ()}}
function tkBonus(){let x,y,n=0;do{x=R(12)*32;y=R(11)*32+32;n++}while(n<40&&TK.m[y/TC][x/TC]==2);TK.bon={x,y,k:R(TKBON.length),t:12};tone(990,.1,'triangle',.12);tone(1320,.12,'triangle',.12,.1)}
function tkBonusQ(){const g=TK,B=g.bon;g.bon=null;g.pause=1;g.hold=null;const f=pick(g.last);g.last=key(f[0],f[1]);g.qa=f;kSfx('turn');
$('#rpan').innerHTML=`<p style="margin:0 0 4px">${TKBON[B.k][0]} <b>${TKBON[B.k][1]}</b> — أجب لتحصل عليها!</p>${qHTML(f[0],f[1])}<div class=opts>${opts(f[0],f[1]).map(v=>`<button class=opt onclick="tkBonusA(this,${v},${B.k})">${v}</button>`).join('')}</div>`;$('#rpan').scrollIntoView({block:'nearest',behavior:'smooth'})}
function tkBonusA(el,v,k){const g=TK,[a,b]=g.qa,ok=v==a*b;rec(a,b,ok);document.querySelectorAll('#rpan .opt').forEach(o=>{o.disabled=true;if(+o.textContent==a*b)o.classList.add('ok')});el.classList.add(ok?'ok':'no');
if(ok){g.ok++;g.score+=500;good();if(k==0)g.pow=Math.min(3,g.pow+1);else if(k==1)g.p.sh=10;else if(k==2){g.en.forEach(e=>{if(!e.spawn){tkBoom(e.x+16,e.y+16,1);g.left--;g.score+=TKT[e.tp].pt}});g.en=g.en.filter(e=>e.spawn);if(g.left<=0)tkClear()}else if(k==3){tkBaseWall(2);g.shov=15}else if(k==4)g.lives++;else g.frz=8}else{g.e++;oops()}
later(()=>{g.pause=0;g.tt=0;$('#rpan').innerHTML=`<p class=sm style="margin:0">${ok?'✅ حصلت على '+TKBON[k][0]+' '+TKBON[k][1]:'❌ '+a+' × '+b+' = '+a*b+' — ضاعت الجائزة'}</p>`;tkScroll()},ok?600:1300)}
function tkScroll(){const c=$('#tkcv');c&&c.scrollIntoView({block:'nearest',behavior:'smooth'})}
function tkClear(){const g=TK;g.clear=2.5;g.bul=[];kSfx('win');clap(10);S.tkb=Math.max(S.tkb||0,g.stage);save()}
function tkOver(msg){const g=TK;g.on=0;kSfx('bad');tkDraw(g.T||0);const st=g.stage-1,n=st>=3?3:st;chRes(n);if(n)award(n);
$('#rpan').innerHTML=`<h2>${msg}</h2><p>🚩 وصلت إلى المرحلة <b>${g.stage}</b> • 🏆 النقاط <b>${g.score.toLocaleString('en')}</b></p><p class=sm>🧮 جوائز بالحساب: ✅ ${g.ok} • ❌ ${g.e} • أفضل مرحلة: ${Math.max(S.tkb||0,st)}</p><button class=big onclick=tank()>🔁 العب مرة أخرى</button>`}
// ----- الرسم -----
function tkTankDraw(x,t,col,dark,T,flash){const a={u:0,r:Math.PI/2,d:Math.PI,l:-Math.PI/2}[t.d];x.save();x.translate(t.x+16,t.y+16);x.rotate(a);
const tr=Math.floor((t.mv||0)*12)%4;x.fillStyle=dark;x.fillRect(-15,-15,8,30);x.fillRect(7,-15,8,30);x.fillStyle='#0006';for(let i=-15+tr;i<15;i+=4){x.fillRect(-15,i,8,1.5);x.fillRect(7,i,8,1.5)}
x.fillStyle=flash?'#e8453c':col;x.fillRect(-8,-11,16,24);x.fillStyle=dark;x.fillRect(-8,9,16,3);x.beginPath();x.arc(0,2,6.5,0,7);x.fillStyle=flash?'#ff7a6e':col;x.fill();x.strokeStyle=dark;x.lineWidth=1.5;x.stroke();x.fillStyle=flash?'#ff7a6e':col;x.fillRect(-2,-17,4,15);x.strokeRect(-2,-17,4,15);x.restore()}
function tkDraw(T){const cv=$('#tkcv');if(!cv)return;const x=cv.getContext('2d'),g=TK,m=g.m;x.fillStyle='#6b6b6b';x.fillRect(0,0,480,416);x.fillStyle='#000';x.fillRect(0,0,TB,TB);
for(let cy=0;cy<26;cy++)for(let cx=0;cx<26;cx++){const v=m[cy][cx],px=cx*TC,py=cy*TC;
 if(v==1){x.fillStyle='#a5462c';x.fillRect(px,py,TC,TC);x.fillStyle='#d9744e';const o=(cy%2)*8;x.fillRect(px,py+1,TC,6);x.fillRect(px,py+9,TC,6);x.fillStyle='#5c1f10';x.fillRect(px+((o+4)%TC),py,1.5,8);x.fillRect(px+((o+12)%TC),py+8,1.5,8);x.fillRect(px,py+7,TC,1.5);x.fillRect(px,py+15,TC,1)}
 else if(v==2){x.fillStyle='#8f96a3';x.fillRect(px,py,TC,TC);x.fillStyle='#e8ebf0';x.fillRect(px+3,py+3,10,10);x.fillStyle='#bfc4cd';x.fillRect(px+5,py+5,6,6)}
 else if(v==3){x.fillStyle='#1f4fd1';x.fillRect(px,py,TC,TC);x.fillStyle='#7fb0ff';const w=Math.floor(T*3+cx+cy)%2;x.fillRect(px+(w?2:8),py+4,5,1.5);x.fillRect(px+(w?9:3),py+11,5,1.5)}}
// base
x.font='28px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(g.base.dead?'🏳️':'🦅',g.base.x+16,g.base.y+17);
// bonus
if(g.bon&&(g.bon.t>3||Math.floor(T*6)%2)){x.fillStyle='#fff';x.fillRect(g.bon.x+2,g.bon.y+2,28,28);x.strokeStyle='#e8453c';x.lineWidth=2;x.strokeRect(g.bon.x+2,g.bon.y+2,28,28);x.font='20px sans-serif';x.fillText(TKBON[g.bon.k][0],g.bon.x+16,g.bon.y+17)}
// tanks
const sparkle=o=>{const k=Math.floor(T*12)%4;x.fillStyle='#fff';x.save();x.translate(o.x+16,o.y+16);x.rotate(k*Math.PI/4);const r=6+k*3;x.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4,rr=i%2?r/3:r;x.lineTo(Math.cos(a)*rr,Math.sin(a)*rr)}x.fill();x.restore()};
g.en.forEach(e=>{if(e.spawn)return sparkle(e);const T2=TKT[e.tp];let c=T2.c;if(e.tp=='a')c=['#e8e8e8','#f0d060','#9fdc8a','#7cc6ff'][Math.max(0,e.hp-1)];tkTankDraw(x,e,c,'#4a4f5c',T,e.bonus&&Math.floor(T*5)%2)});
const p=g.p;if(p){if(p.spawn)sparkle(p);else{tkTankDraw(x,p,'#f2c230','#7a5a10',T);if(p.sh>0){x.strokeStyle=Math.floor(T*10)%2?'#fff':'#7fd3ff';x.lineWidth=2;x.setLineDash([4,3]);x.strokeRect(p.x-2,p.y-2,36,36);x.setLineDash([])}}}
g.bul.forEach(b=>{x.fillStyle='#e9ecf2';x.fillRect(b.x-2.5,b.y-2.5,5,5)});
// grass on top
for(let cy=0;cy<26;cy++)for(let cx=0;cx<26;cx++)if(m[cy][cx]==4){const px=cx*TC,py=cy*TC;x.fillStyle='#2f8a1e';x.fillRect(px,py,TC,TC);x.fillStyle='#7fd34a';for(let i=0;i<4;i++)x.fillRect(px+((i*5+cy*3)%13),py+((i*7+cx*5)%13),4,4);x.fillStyle='#1d5e12';x.fillRect(px+6,py+6,3,3)}
g.fx.forEach(f=>{const r=(f.big?10:5)+f.t/.4*(f.big?18:8);x.globalAlpha=1-f.t/.4;x.fillStyle=f.big?'#fff3a0':'#fff';x.beginPath();x.arc(f.x,f.y,r,0,7);x.fill();x.fillStyle='#ff7a1a';x.beginPath();x.arc(f.x,f.y,r*.65,0,7);x.fill();x.fillStyle='#d42a1a';x.beginPath();x.arc(f.x,f.y,r*.35,0,7);x.fill();x.globalAlpha=1});
if(g.frz>0){x.fillStyle='#7fd3ff22';x.fillRect(0,0,TB,TB)}
// side panel
x.fillStyle='#000';for(let i=0;i<Math.max(0,g.queue.length);i++){const px=430+(i%2)*18,py=14+Math.floor(i/2)*18;x.fillRect(px,py,14,14);x.fillStyle='#6b6b6b';x.fillRect(px+4,py+2,6,10);x.fillStyle='#000'}
x.fillStyle='#000';x.font='bold 18px monospace';x.textAlign='left';x.fillText('IP',432,250);x.font='16px sans-serif';x.fillText('🪖',428,274);x.font='bold 18px monospace';x.fillText(Math.max(0,g.lives),454,275);
x.font='26px sans-serif';x.fillText('🚩',428,330);x.font='bold 20px monospace';x.fillText(g.stage,450,365);
x.font='bold 11px sans-serif';x.fillText((g.score||0)+'',424,395);
if(g.clear){x.fillStyle='#000a';x.fillRect(0,170,TB,76);x.fillStyle='#ffd23f';x.font='bold 30px sans-serif';x.textAlign='center';x.fillText('🚩 أحسنت! المرحلة '+g.stage+' انتهت',TB/2,208)}
if(!g.on&&g.base&&(g.base.dead||g.lives<0)){x.fillStyle='#000a';x.fillRect(0,170,TB,76);x.fillStyle='#e8453c';x.font='bold 34px sans-serif';x.textAlign='center';x.fillText('انتهت اللعبة',TB/2,208)}}
