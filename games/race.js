// ===== نجوم الضرب — games/race.js: لعبة سباق السيارات =====
// ===== سباق السيارات =====
// قيادة يدوية: 🦶 البنزين يبقى مضغوطًا حتى 🛑 الفرامل، ◀ ▶ للتحرك بين المسارات، 🚀 توربو.
// وضعان: 🚧 طريق بعوائق (3 إجابات تزيل العائق) أو ⛽ طريق مفتوح (البنزين من الإجابات فقط).
const RO=[['🪨','صخرة كبيرة في الطريق','🐘','الفيل دفع الصخرة'],['🌳','شجرة سقطت على الطريق','🦫','القندس قطع الشجرة'],['🚧','الطريق مغلق بحاجز','👷','العامل فتح الحاجز'],['🐄','بقرة تقف في الطريق','🧑‍🌾','المزارع أبعد البقرة'],['📦','صناديق وقعت على الطريق','🚚','الشاحنة حملت الصناديق'],['🪵','جذع ثقيل في الطريق','🦍','الغوريلا رفع الجذع'],['⛄','رجل ثلج في الطريق','☀️','الشمس أذابت الثلج'],['🐑','قطيع خراف يعبر','🐕','الكلب جمع الخراف']];
const RK=3,FUEL1=15;let RC;
// ----- 100 سيارة حديثة بمظهر ثلاثي الأبعاد: 10 أشكال × 10 زخارف، بأي لون -----
const CARN=['سيدان كهربائية','كوبيه رياضية','سوبر كار','دفع رباعي','هاتشباك','بيك أب','عائلية','فورمولا 1','عضلية','مستقبلية'],DECN=['سادة','خطّا سباق','خط عريض','رقم','لهب','شطرنج','نجوم','برق','شرطة','جناح'];
const CARC=['#e8453c','#ff8a1f','#ffc531','#8bd450','#18a959','#18b6c9','#2e8bff','#3949ab','#8a63ff','#e8579a','#8d5a3b','#9aa3b5','#f4f6fa','#2b2f3a'];
// wf/wm/wr عرض المقدمة والوسط والمؤخرة، yf/yr طرفا الجسم، c=[بداية الزجاج الأمامي، السقف، نهاية السقف، نهاية الزجاج الخلفي]، g=[عرض الزجاج أمام/وسط/خلف]
const CSH=[{wf:40,wm:44,wr:42,yf:6,yr:104,c:[34,46,74,84],g:[14,18,14]},{wf:38,wm:46,wr:44,yf:4,yr:104,c:[40,52,70,80],g:[12,16,12]},{wf:32,wm:50,wr:48,yf:2,yr:104,c:[42,54,66,74],g:[10,14,10],intake:1},
{wf:44,wm:46,wr:46,yf:8,yr:104,c:[28,38,86,94],g:[17,19,17],rails:1},{wf:40,wm:44,wr:44,yf:12,yr:96,c:[32,44,78,88],g:[14,18,16]},{wf:44,wm:46,wr:46,yf:6,yr:106,c:[26,36,50,56],g:[17,19,17],bed:1},
{wf:42,wm:46,wr:46,yf:6,yr:106,c:[18,28,90,98],g:[16,19,18]},null,{wf:42,wm:46,wr:46,yf:4,yr:106,c:[46,56,74,82],g:[13,16,13],scoop:1},{wf:30,wm:50,wr:44,yf:2,yr:104,c:[30,40,72,80],g:[12,17,12],bubble:1}];
let CID=0;
function bodyP(o){const{wf,wm,wr,yf,yr}=o,F=wf/2,M=wm/2,Rr=wr/2;return `M30 ${yf}C${30+F+2} ${yf} ${30+F} ${yf+4} ${30+F} ${yf+12}C${30+M} ${yf+30} ${30+M} ${yr-30} ${30+Rr} ${yr-9}C${30+Rr} ${yr-2} ${30+Rr-4} ${yr} 30 ${yr}C${30-Rr+4} ${yr} ${30-Rr} ${yr-2} ${30-Rr} ${yr-9}C${30-M} ${yr-30} ${30-M} ${yf+30} ${30-F} ${yf+12}C${30-F} ${yf+4} ${30-F-2} ${yf} 30 ${yf}Z`}
function carSVG(i,c,h){const s=i/10|0,dc=i%10,u='k'+(++CID),n=parseInt(c.slice(1),16),lum=(.3*(n>>16)+.59*(n>>8&255)+.11*(n&255))/255,A=lum>.62?'#1b2a5c':'#ffffff';
const defs=`<defs><linearGradient id="${u}s" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".5"/><stop offset=".2" stop-color="#000" stop-opacity=".05"/><stop offset=".42" stop-color="#fff" stop-opacity=".38"/><stop offset=".58" stop-color="#fff" stop-opacity=".15"/><stop offset=".82" stop-color="#000" stop-opacity=".08"/><stop offset="1" stop-color="#000" stop-opacity=".5"/></linearGradient>
<linearGradient id="${u}v" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".25"/><stop offset=".35" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".25"/></linearGradient>
<linearGradient id="${u}g" x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stop-color="#0b1a33"/><stop offset=".55" stop-color="#2d5c8f"/><stop offset="1" stop-color="#8ec9ff"/></linearGradient>
<radialGradient id="${u}t" cx=".5" cy=".5" r=".6"><stop offset=".55" stop-color="#3a3d46"/><stop offset="1" stop-color="#121318"/></radialGradient>
<filter id="${u}b"><feGaussianBlur stdDeviation="1.6"/></filter></defs>`;
const tyre=(x,y,w=7,ht=17)=>`<rect x="${x}" y="${y}" width="${w}" height="${ht}" rx="3" fill="url(#${u}t)"/><rect x="${x+1.5}" y="${y+2}" width="${w-3}" height="1.2" fill="#555"/><rect x="${x+1.5}" y="${y+ht-3.2}" width="${w-3}" height="1.2" fill="#555"/>`;
let out='',cy=60,fy=10,yr=100;
if(s==7){// فورمولا 1 حديثة مع الهالة
 fy=6;yr=100;cy=62;const bp=`M30 4C33 4 34 8 34 14L35 36C42 40 43 46 43 56L42 84C42 92 38 96 30 96C22 96 18 92 18 84L17 56C17 46 18 40 25 36L26 14C26 8 27 4 30 4Z`;
 out=`<ellipse cx="30" cy="54" rx="22" ry="46" fill="#000" opacity=".25" filter="url(#${u}b)"/>`+tyre(3,16,11,20)+tyre(46,16,11,20)+tyre(2,72,13,24)+tyre(45,72,13,24)+
 `<rect x="6" y="6" width="48" height="7" rx="2" fill="${c}"/><rect x="6" y="6" width="48" height="7" rx="2" fill="url(#${u}v)"/><rect x="5" y="94" width="50" height="9" rx="2" fill="#23262e"/><rect x="7" y="95" width="46" height="3" rx="1" fill="${c}"/>`+
 `<clipPath id="${u}c"><path d="${bp}"/></clipPath><path d="${bp}" fill="${c}"/><g clip-path="url(#${u}c)">@D@</g><path d="${bp}" fill="url(#${u}s)"/><path d="${bp}" fill="url(#${u}v)"/>`+
 `<path d="M23 44Q30 36 37 44" fill="none" stroke="#1b1d24" stroke-width="2.6" stroke-linecap="round"/><ellipse cx="30" cy="54" rx="6" ry="9" fill="#14161c"/><circle cx="30" cy="52" r="4.2" fill="#ffc531"/><circle cx="31.2" cy="50.8" r="1.4" fill="#fff" opacity=".7"/>`}
else{const o=CSH[s],bp=bodyP(o),[y0,y1,y2,y3]=o.c,[a,b,e]=o.g,M=o.wm/2;fy=o.yf;yr=o.yr;cy=(y1+y2)/2;
 const glass=`M${30-a} ${y0}Q30 ${y0-3} ${30+a} ${y0}L${30+b} ${y1}L${30+b} ${y2}L${30+e} ${y3}Q30 ${y3+2} ${30-e} ${y3}L${30-b} ${y2}L${30-b} ${y1}Z`;
 const wy1=o.yf+16,wy2=o.yr-30;
 out=`<ellipse cx="30" cy="${(o.yf+o.yr)/2+2}" rx="${M+3}" ry="${(o.yr-o.yf)/2+2}" fill="#000" opacity=".28" filter="url(#${u}b)"/>`+tyre(30-M-3,wy1)+tyre(30+M-4,wy1)+tyre(30-M-3,wy2)+tyre(30+M-4,wy2)+
 `<clipPath id="${u}c"><path d="${bp}"/></clipPath><path d="${bp}" fill="${c}"/>`+(o.bed?`<rect x="${30-M+4}" y="${y3+6}" width="${o.wm-8}" height="${o.yr-y3-14}" rx="3" fill="#000" opacity=".35"/><rect x="${30-M+6}" y="${y3+8}" width="${o.wm-12}" height="${o.yr-y3-18}" rx="2" fill="#000" opacity=".2"/>`:'')+
 `<g clip-path="url(#${u}c)">@D@</g><path d="${bp}" fill="url(#${u}s)"/><path d="${bp}" fill="url(#${u}v)"/>`+
 (o.bubble?`<ellipse cx="30" cy="${(y0+y3)/2}" rx="${b}" ry="${(y3-y0)/2}" fill="url(#${u}g)"/><ellipse cx="${30-b/3}" cy="${y0+10}" rx="3" ry="8" fill="#fff" opacity=".45"/>`
 :`<path d="${glass}" fill="url(#${u}g)"/><path d="M${30-b+1} ${y1+1}L${30+b-1} ${y1+1}L${30+b-1} ${y2-1}L${30-b+1} ${y2-1}Z" fill="${c}"/><path d="M${30-b+1} ${y1+1}L${30+b-1} ${y1+1}L${30+b-1} ${y2-1}L${30-b+1} ${y2-1}Z" fill="url(#${u}s)" opacity=".7"/><path d="M${30-a+3} ${y0+1}L${30-a+8} ${y0}L${30-b+6} ${y1-1}L${30-b+2} ${y1-1}Z" fill="#fff" opacity=".4"/>`)+
 `<ellipse cx="${30-M-1}" cy="${y0+3}" rx="2.6" ry="1.6" fill="${c}"/><ellipse cx="${30+M+1}" cy="${y0+3}" rx="2.6" ry="1.6" fill="${c}"/>`+
 (o.rails?`<rect x="${30-b+2}" y="${y1+3}" width="2" height="${y2-y1-6}" rx="1" fill="#2b2f3a" opacity=".6"/><rect x="${30+b-4}" y="${y1+3}" width="2" height="${y2-y1-6}" rx="1" fill="#2b2f3a" opacity=".6"/>`:'')+
 (o.scoop?`<rect x="25" y="${fy+14}" width="10" height="12" rx="2" fill="#000" opacity=".45"/>`:'')+(o.intake?`<path d="M${30-M+2} 60l5 -4v14z" fill="#000" opacity=".45"/><path d="M${30+M-2} 60l-5 -4v14z" fill="#000" opacity=".45"/>`:'')+
 `<rect x="${30-o.wf/2+3}" y="${fy+4}" width="9" height="2.6" rx="1.3" fill="#eaf6ff"/><rect x="${30+o.wf/2-12}" y="${fy+4}" width="9" height="2.6" rx="1.3" fill="#eaf6ff"/>`+(o.bubble?`<rect x="${30-o.wf/2+3}" y="${fy+4}" width="${o.wf-6}" height="2" rx="1" fill="#7ff3ff"/>`:'')+
 `<rect x="${30-o.wr/2+4}" y="${yr-5}" width="${o.wr-8}" height="2.6" rx="1.3" fill="#ff3046"/>`}
let d='';const T='#23262e';
if(dc==1)d=`<rect x="23" y="0" width="4" height="110" fill="${A}" opacity=".9"/><rect x="33" y="0" width="4" height="110" fill="${A}" opacity=".9"/>`;
else if(dc==2)d=`<rect x="26" y="0" width="8" height="110" fill="${A}" opacity=".9"/>`;
else if(dc==3)d=`<circle cx="30" cy="${cy}" r="7.5" fill="${A}"/><text x="30" y="${cy+4}" font-size="10.5" font-weight="800" text-anchor="middle" fill="${c}" font-family="sans-serif">${s+1}</text>`;
else if(dc==4)d=`<path d="M14 ${fy+24}q3-12 7-2q2-12 7-3q3-12 7 1q3-11 7 4z" fill="#ff8a1f"/><path d="M19 ${fy+24}q3-8 5 0q3-9 6-1q3-8 6 1z" fill="#ffd34d"/>`;
else if(dc==5){for(let k=0;k<12;k++)d+=`<rect x="${6+k*4}" y="${cy-4+(k%2?4:0)}" width="4" height="4" fill="${A}"/><rect x="${6+k*4}" y="${cy-(k%2?4:0)}" width="4" height="4" fill="${T}"/>`}
else if(dc==6)d=[21,30,39].map(x=>`<text x="${x}" y="${cy+4}" font-size="10" text-anchor="middle" fill="${A}">★</text>`).join('');
else if(dc==7)d=`<path d="M34 ${fy+8}L24 ${fy+24}L31 ${fy+24}L26 ${fy+38}L38 ${fy+18}L31 ${fy+18}Z" fill="#ffd34d" stroke="${T}" stroke-width=".8"/>`;
else if(dc==8)d=`<rect x="0" y="${cy-14}" width="60" height="9" fill="${A}" opacity=".9"/>`;
out=out.replace('@D@',d);
if(dc==8)out+=`<rect x="18" y="${cy-3}" width="12" height="6" rx="2" fill="#ff2d3d"/><rect x="30" y="${cy-3}" width="12" height="6" rx="2" fill="#2e8bff"/><rect x="18" y="${cy-3}" width="24" height="2" rx="1" fill="#fff" opacity=".45"/>`;
if(dc==9)out+=`<rect x="5" y="${yr-6}" width="50" height="6" rx="2" fill="${T}"/><rect x="7" y="${yr-5}" width="46" height="2" rx="1" fill="${A}"/><rect x="14" y="${yr-10}" width="3" height="5" fill="${T}"/><rect x="43" y="${yr-10}" width="3" height="5" fill="${T}"/>`;
return `<svg viewBox="0 0 60 110" width="${(h*60/110).toFixed(1)}" height="${h}" aria-hidden="true">${defs}${out}</svg>`}
// ----- سيارات من صور حقيقية: cars/<id>-side.webp (جانبية للسباق العرضي)، -rear (خلفية للطولي)، -front (للكراج) -----
const PCARS=[{id:'p0',n:'جيب الطرق الوعرة',v:['front','side'],top:30},{id:'p1',n:'بيك أب ضخم',v:['front','rear'],top:50,plate:{front:[50,74],rear:[50,73]}}];
const PC=id=>PCARS.find(p=>p.id==id)||PCARS[0];// top: رقم السيارة المرسومة التي تمثّلها من الأعلى في السباق الطولي (حتى تتوفر صورة من الخلف تمامًا)
const isP=s=>typeof s=='string';
function hexHsl(c){const n=parseInt(c.slice(1),16),r=(n>>16)/255,g=(n>>8&255)/255,b=(n&255)/255,mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2,d=mx-mn;let h=0,sa=0;
if(d){sa=d/(1-Math.abs(2*l-1));h=mx==r?((g-b)/d)%6:mx==g?(b-r)/d+2:(r-g)/d+4;h*=60;if(h<0)h+=360}return[h,sa,l]}
// الصور الأصلية حمراء، فنلوّنها بتدوير درجة اللون؛ والألوان الرمادية بإزالة التشبّع
function pfilter(c){let[h,sa,l]=hexHsl(c);if(h>30&&h<75)h+=12;if(sa<.25||l>.9||l<.22)return `saturate(0) brightness(${Math.max(.35,Math.min(1.7,.25+l*1.45)).toFixed(2)})`;
return `hue-rotate(${Math.round(h-2)}deg) saturate(${Math.max(.6,sa/.8).toFixed(2)}) brightness(${Math.max(.6,Math.min(1.4,l/.57)).toFixed(2)})`}
// صورة السيارة، ومع المنظر الأمامي أو الخلفي لوحة عليها اسم صاحب الحساب
function carPic(cs,view,h){if(!isP(cs.s))return carSVG(cs.s,cs.c,h);const p=PC(cs.s);if(!p.v.includes(view))view=p.v[0];const pl=p.plate&&p.plate[view];
return `<span class=pw><img class=pimg src="cars/${p.id}-${view}.webp" style="height:${h}px;filter:${pfilter(cs.c)}" alt="" draggable=false>${pl?`<span class=plate style="left:${pl[0]}%;top:${pl[1]}%;font-size:${Math.max(9,h*.08).toFixed(1)}px">${NM()}</span>`:''}</span>`}
const carName=cs=>isP(cs.s)?(PCARS.find(p=>p.id==cs.s)||{n:''}).n:`${CARN[cs.s/10|0]} • ${DECN[cs.s%10]}`;
const myCar=()=>S.car||{s:0,c:CARC[0]};
function garage(){clr();const cs=myCar();shell('الكراج 🚗',`<div class="card gar"><div class=gprev>${carPic(cs,'front',140)}</div><h2>${carName(cs)}</h2><p class=sm style="margin:0 0 6px">🎨 اختر اللون:</p><div class=gcol>${CARC.map(c=>`<button class="sw${c==cs.c?' on':''}" style="background:${c}" aria-label="لون" onclick="gset(null,'${c}')"></button>`).join('')}</div></div>
<p class=sm style="text-align:center">🚙 سيارات حقيقية (${PCARS.length}):</p><div class="ggrid gph">${PCARS.map(p=>`<button class="gc${cs.s==p.id?' on':''}" onclick="gset('${p.id}')" aria-label="${p.n}">${carPic({s:p.id,c:cs.c},'front',70)}<small>${p.n}</small></button>`).join('')}</div>
<p class=sm style="text-align:center">🎨 سيارات مرسومة (100):</p><div class=ggrid>${Array.from({length:100},(_,i)=>`<button class="gc${i===cs.s?' on':''}" onclick="gset(${i})" aria-label="${CARN[i/10|0]} ${DECN[i%10]}">${carSVG(i,cs.c,58)}</button>`).join('')}</div><button class=big onclick="history.back()">🏁 إلى السباق</button>`)}
function gset(i,c){const cs=myCar();if(i!=null)cs.s=i;if(c)cs.c=c;S.car=cs;save();tone(700,.08,'triangle',.12);const y=scrollY;garage();scrollTo(0,y)}
// ----- السباق: 10 مراحل، كل مرحلة أصعب بنحو 13% (حفر، زحمة سيارات، بقع زيت، منافس أسرع، طريق أطول) -----
const GEARS=[110,160,210,260,310],GFUEL=[.8,.9,1,1.12,1.25],TREE=`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 100'%3E%3Cellipse cx='20' cy='46' rx='13' ry='3' fill='%23000' opacity='.18'/%3E%3Crect x='18' y='30' width='4' height='15' fill='%238d5a3b'/%3E%3Ccircle cx='20' cy='20' r='13' fill='%23279a3f'/%3E%3Ccircle cx='12' cy='26' r='9' fill='%2334ad4c'/%3E%3Ccircle cx='28' cy='26' r='9' fill='%2334ad4c'/%3E%3Ccircle cx='20' cy='13' r='9' fill='%2348c25c'/%3E%3Ccircle cx='15' cy='11' r='3' fill='%23fff' opacity='.3'/%3E%3Cellipse cx='20' cy='96' rx='10' ry='3' fill='%23000' opacity='.18'/%3E%3Crect x='18' y='84' width='4' height='12' fill='%237a4a2e'/%3E%3Cpath d='M20 52L33 72H26L35 86H5L14 72H7Z' fill='%231f8a3a'/%3E%3Cpath d='M20 52L27 63H20Z' fill='%23fff' opacity='.2'/%3E%3C/svg%3E")`;
const RLV=()=>Math.min(S.rl||1,Math.max(1,S.rlv||1));
function race(){clr();let ri;do{ri=R(26)}while(ri==(S.ch|0));
RC={ri,rcar:{s:R(100),c:CARC[R(CARC.length)]},ph:'intro',on:1,t:0};rcfg();rbuild();rintro();const r=RC;requestAnimationFrame(t=>rloop(t,r))}
function rcfg(){const r=RC,L=RLV(),k=L-1,f=Math.pow(1.13,k),obs=(S.rm||'o')=='o',n=obs?7:0,len=1+.05*k;
Object.assign(r,{L,f,obs,d:0,rd:300,rb:0,v:0,fuel:30,tb:1,tt:0,g:1,c:0,fc:0,e:0,oi:0,last:'',msg:'',G:0,B:0,x:2,S:0,coins:0,vr:150*(1+.035*k)});
r.ob=sh(RO).slice(0,n);r.OW=r.ob.map((_,i)=>Math.round((900+i*1600)*len));r.RN=n;r.FIN=Math.round((obs?12100:13000)*len);
r.fpx=100/(.35*r.FIN);// خزان ممتلئ يكفي 35% من الطريق تقريبًا، فيضطر المتسابق للتعبئة مرتين على الأقل
r.items=[];const near=w=>r.OW.some(o=>Math.abs(o-w)<240);
for(let w=420;w<r.FIN-200;w+=170){if(near(w))continue;const q=Math.random(),l=1+R(3);if(q<.4)r.items.push({w,l,k:'c'});else if(q<.4+Math.min(.3,.1*f))r.items.push({w,l,k:'h'});else if(q<.4+Math.min(.42,.16*f))r.items.push({w,l,k:'p'})}
r.tr=[];const nt=Math.round(r.FIN/1000*.5*f);for(let i=0;i<nt;i++)r.tr.push({w:700+Math.random()*(r.FIN-1200),l:1+R(3),v:70+Math.random()*50+6*k,car:{s:R(100),c:CARC[R(CARC.length)]}})}
function rintro(){const r=RC,b=(js,l,on)=>`<button class="${on?'on':''}" onclick="${js}">${l}</button>`,cs=myCar(),m=S.rm||'o',o=S.ro||'p',U=S.rl||1,st=S.rls||{};
$('#pan').innerHTML=`<div class="card rin"><b>سباق ضد ${CH[r.ri].n}! 🏁</b><div class=lvls>${Array.from({length:10},(_,i)=>{const L=i+1,lk=L>U;return `<button class="${L==r.L?'on':''}${lk?' lk':''}" ${lk?'disabled':''} onclick="S.rlv=${L};save();rcfg();rbuild();rintro()">${lk?'🔒':L}<small>${'⭐'.repeat(st[L]||0)||'&nbsp;'}</small></button>`}).join('')}</div>
<p class=sm style="margin:0">المرحلة ${r.L}: ${r.L==1?'طريق هادئ للتعلّم':'حفر وزحمة وبقع زيت أكثر، ومنافس أسرع'}</p><div class=seg>${b("S.rm='o';save();rcfg();rbuild();rintro()",'🚧 طريق بعوائق',m=='o')+b("S.rm='f';save();rcfg();rbuild();rintro()",'⛽ طريق مفتوح',m=='f')}</div><div class=seg>${b("S.ro='p';save();rbuild();rintro()",'📱 طولي',o=='p')+b("S.ro='l';save();rbuild();rintro()",'🖥️ عرضي',o=='l')}</div><div class=rcar><span>${carPic(cs,'front',60)}</span><button class=buy onclick="garage()">🎨 اختر سيارتك</button></div><button class=big onclick="rstart()">🏁 ابدأ المرحلة ${r.L}</button><p class=sm style="margin:6px 0 0">🦶 البنزين يبقى يعمل حتى 🛑 الفرامل • ➕➖ الفتيس للسرعة • ◀ ▶ لتتجنّب السيارات والحفر وتجمع 🪙 • ستحتاج للتعبئة ⛽ مرتين على الأقل!</p></div>`}
function rfs(o){try{document.documentElement.requestFullscreen().then(()=>screen.orientation.lock(o=='p'?'portrait':'landscape')).catch(()=>{})}catch(e){}}
function rstart(){const r=RC;if(!r||r.ph!='intro')return;rfs(S.ro||'p');rbuild();r.ph='count';
['3','2','1','انطلق! 🚦'].forEach((s,i)=>later(()=>{$('#pan').innerHTML=`<div class=card><div class="res cd">${s}</div></div>`;tone(i<3?440:880,.25,'square',.12)},i*800));
later(()=>{if(RC!==r)return;r.ph='drive';$('#pan').innerHTML='';say('انطلق')},3300)}
function rrot(){S.ro=(S.ro||'p')=='p'?'l':'p';save();rfs(S.ro);rbuild();const r=RC;if(r.ph=='ask'||r.ph=='fuel')rq();else if(r.ph=='intro')rintro()}
const LXP=[23,41,59,77],LYL=[52.5,37.5,22.5,7.5],IT={c:'🪙',h:'🕳️',p:'🛢️'};
function rbuild(){const r=RC,pt=(S.ro||'p')=='p';r.pt=pt;let w='';const L=l=>pt?`left:${LXP[l]}%`:`bottom:${LYL[l]}%`;r.S=0;
r.items.forEach((it,i)=>{if(!it.t)w+=`<div class="wo it it${it.k}" id=it${i} style="${L(it.l)}" data-w=${it.w}>${IT[it.k]}</div>`});
r.tr.forEach((t,i)=>w+=`<div class="wo car trf" id=tf${i} data-w=${t.w}><span class=cb>${carSVG(t.car.s,t.car.c,66)}</span></div>`);
r.ob.forEach((o,i)=>w+=`<div class="wo ro${i<r.oi?' gone':''}" id=ro${i} data-w=${r.OW[i]}>${o[0]}${o[0]}${o[0]}</div><div class="wo rhp" id=rh${i} style="${L(0)}" data-w=${r.OW[i]}>${o[2]}</div>`);
w+=`<div class="wo fl" data-w=${r.FIN}></div>`;const mc=myCar(),drv=a=>`<span class=dv>${a}</span>`;
app.innerHTML=`<div id=jv class="race ${pt?'pt':'ls'}">${pt?'<div class="ts tsl"></div><div class="ts tsr"></div>':'<div class=hl id=hlB></div><div class="ts tst"></div>'}<div class=road><div class=ln></div></div><div id=rw>${w}<div class="wo car" id=rcar style="${L(0)}"><span class=cb>${carSVG(r.rcar.s,r.rcar.c,72)}<span class=nf>🔥</span></span>${drv(AV(r.ri,CH[r.ri].c,NQ))}</div>${(()=>{const P=isP(mc.s)?PC(mc.s):null,vw=pt?'rear':'side',ph=P&&P.v.includes(vw),tp=P?P.top:mc.s;return `<div class="wo car${ph?' ph':''}" id=pcar><span class=cb>${ph?carPic(mc,vw,pt?92:60):carSVG(tp,mc.c,76)}<span class=nf>🔥</span></span>${ph?'':drv(AV())}</div>`})()}</div><div id=jh></div><div id=pan></div>
<div class=pedals><div class=gear><button class=gb id=gdn aria-label="فتيس أقل">➖</button><span><b id=gno>1</b><small id=spd>0 كم/س</small></span><button class=gb id=gup aria-label="فتيس أعلى">➕</button></div><button class="pd brk" id=pbk aria-label="فرامل">🛑<small>فرامل</small></button><button class="pd gas" id=pgs aria-label="بنزين">🦶<small>بنزين</small></button></div>
<div class=lpad><button class="pd tbo" id=ptb onclick="rturbo()" aria-label="توربو">🚀<small>توربو</small><b id=tbn></b></button><div class=steer><button class="pd st1" id=psl aria-label="يسار">${pt?'◀':'▲'}</button><button class="pd st1" id=psr aria-label="يمين">${pt?'▶':'▼'}</button></div></div></div>`;
document.querySelectorAll('.ts').forEach(e=>e.style.backgroundImage=TREE);
r.els=[...document.querySelectorAll('#rw [data-w]')];r.tfe=r.tr.map((_,i)=>$('#tf'+i));rpedals();rjh()}
function rgear(k){const r=RC;if(!r||r.ph=='end')return;const g=Math.max(1,Math.min(5,r.g+k));if(g==r.g)return;r.g=g;tone(k>0?520+g*60:400,.12,'square',.1);const e=$('#gno');if(e)e.textContent=g}
function rpedals(){const g=$('#pgs'),b=$('#pbk'),r=RC;if(!g)return;
g.addEventListener('pointerdown',e=>{e.preventDefault();if(r.ph=='fuel'){if(r.fuel>=5)rgo();else toast('⛽ الخزان فارغ! أجب عن سؤال أولًا')}if(r.ph!='drive')return;if(r.fuel<=0)return toast('⛽ نفد البنزين!');r.G=1;r.B=0;rgas()});
b.addEventListener('pointerdown',e=>{e.preventDefault();r.B=1;r.G=0;b.classList.add('on');rgas();try{b.setPointerCapture(e.pointerId)}catch(x){}});
['pointerup','pointercancel','lostpointercapture'].forEach(n=>b.addEventListener(n,()=>{r.B=0;b.classList.remove('on')}));
[['#psl',-1],['#psr',1]].forEach(([q,k])=>{const e=$(q),on=v=>ev=>{ev.preventDefault();r.S=v;e.classList.toggle('on',!!v);if(v)try{e.setPointerCapture(ev.pointerId)}catch(x){}};e.addEventListener('pointerdown',on(k));['pointerup','pointercancel','lostpointercapture'].forEach(n=>e.addEventListener(n,on(0)));e.addEventListener('contextmenu',ev=>ev.preventDefault())});
$('#gup').addEventListener('pointerdown',e=>{e.preventDefault();rgear(1)});$('#gdn').addEventListener('pointerdown',e=>{e.preventDefault();rgear(-1)});
[g,b].forEach(x=>x.addEventListener('contextmenu',e=>e.preventDefault()));$('#gno').textContent=r.g;rgas()}
function rgas(){const g=$('#pgs');if(g)g.classList.toggle('on',!!(RC&&RC.G))}
addEventListener('keydown',e=>{const r=RC;if(!r||!r.on||!$('.race'))return;const k=e.key;
if(k=='ArrowUp'){if(r.ph=='fuel'&&r.fuel>=5)rgo();if(r.ph=='drive'&&r.fuel>0){r.G=1;r.B=0;rgas()}}else if(k=='ArrowDown'){r.B=1;r.G=0;rgas()}
else if(k=='ArrowLeft')r.S=-1;else if(k=='ArrowRight')r.S=1;else if(k=='+'||k=='='||k=='PageUp')rgear(1);else if(k=='-'||k=='PageDown')rgear(-1);else if(k==' '||k=='t'){e.preventDefault();rturbo()}});
addEventListener('keyup',e=>{if(!RC)return;if(e.key=='ArrowDown')RC.B=0;if(e.key=='ArrowLeft'||e.key=='ArrowRight')RC.S=0});
function rjh(){const r=RC;$('#jh').innerHTML=`<button class=ic onclick=exitR()>🏠</button><span class=st>🏁 م${r.L}</span>${r.obs?`<span class=st>🚧 ${r.oi}/${r.RN}</span>`:''}<button class="st fuelb" onclick=rpit() aria-label="محطة البنزين">⛽ <span class=fgw id=fgw><i id=fg></i></span></button><span class=st id=rcn>🪙 ${r.coins}</span><button class=ic onclick=rrot() aria-label="تغيير الاتجاه">${r.pt?'🖥️':'📱'}</button><span class=trk><b>🏁</b><i id=tr2>🚙</i><i id=tp>🏎️</i></span>`;rtbn()}
function rtbn(){const r=RC,b=$('#tbn'),p=$('#ptb');if(b)b.textContent=r.tb;if(p)p.disabled=!r.tb}
function rturbo(){const r=RC;if(!r||r.ph!='drive'||!r.tb||r.fuel<=0||r.tt>0)return;r.tb--;r.tt=2.5;r.G=1;r.B=0;rgas();rtbn();tone(300,.5,'sawtooth',.1);tone(600,.5,'sawtooth',.08,.15)}
function rpit(){const r=RC;if(!r||r.ph!='drive')return;r.v=0;r.tt=0;r.G=0;rgas();r.ph='fuel';r.msg='';rq()}
const gauge=()=>`<div class=gauge><i style="width:${RC.fuel}%"></i></div>`;
function rbump(){const p=$('#pcar');tone(140,.25,'sawtooth',.12);if(p){p.classList.add('bump');later(()=>p.classList.remove('bump'),400)}}
let RTOAST=0;const rtoast=m=>{if(Date.now()-RTOAST>2500){RTOAST=Date.now();toast(m)}};
function rloop(t,r){if(r!==RC||!r.on||!$('.race'))return;const dt=Math.min(.05,(t-(r.t||t))/1000);r.t=t;const dr=r.ph=='drive';
if(dr){const tb=r.tt>0&&r.fuel>0;if(r.tt>0)r.tt-=dt;const gas=(r.G||tb)&&r.fuel>0&&!r.B,vm=GEARS[r.g-1]+(tb?180:0);
 if(r.B)r.v=Math.max(0,r.v-850*dt);else if(gas)r.v=Math.min(vm,r.v+(tb?700:200+45*r.g)*dt);else r.v=Math.max(0,r.v-150*dt);
 if(r.v>vm)r.v=Math.max(vm,r.v-350*dt);const ds=r.v*dt;if(gas)r.fuel=Math.max(0,r.fuel-ds*r.fpx*GFUEL[r.g-1]*(tb?1.5:1));if(r.fuel<=0&&r.G){r.G=0;rgas()}
 r.d+=ds;r.rd+=r.vr*dt;r.x=Math.max(.75,Math.min(3.25,r.x+r.S*1.9*dt));
 r.items.forEach((it,i)=>{if(it.t||Math.abs(it.w-r.d)>34||Math.abs(it.l-r.x)>.55)return;it.t=1;const e=$('#it'+i);if(e)e.classList.add('got');
  if(it.k=='c'){r.coins++;S.gd=GD()+5;gLog(5,'🏎️ سباق السيارات');save();tone(1046,.08,'triangle',.18);tone(1318,.12,'triangle',.15,.06);const c=$('#rcn');if(c)c.textContent='🪙 '+r.coins}
  else if(r.v>60){r.v*=it.k=='h'?.4:.35;rbump();rtoast(it.k=='h'?'🕳️ حفرة! تجنّبها بـ ◀ ▶':'🛢️ بقعة زيت! تجنّبها بـ ◀ ▶');if(it.k=='p')r.x=Math.max(.75,Math.min(3.25,r.x+(Math.random()<.5?-.4:.4)))}});
 r.tr.forEach(c=>{c.w+=c.v*dt;if(r.obs){const o=r.OW[r.oi];if(o&&c.w>o-170&&c.w<o+60)c.w=o+60}
  if(Math.abs(c.l-r.x)<.62&&c.w-r.d<64&&c.w-r.d>-30){if(r.v>c.v+20)rbump();r.v=Math.min(r.v,c.v*.6);r.d=Math.min(r.d,c.w-64);rtoast('🚗 زحمة! تجاوز السيارة بـ ◀ ▶')}});
 if(r.obs&&r.oi<r.RN&&r.d>=r.OW[r.oi]-150){r.d=r.OW[r.oi]-150;if(r.v>150)rbump();r.v=0;r.tt=0;r.G=r.B=0;rgas();r.ph='ask';r.c=0;r.msg='';rjh();rq()}
 else if(r.fuel<=0&&r.v<4){r.ph='fuel';r.G=0;rgas();r.msg='⛽ نفد البنزين! أجب لتملأ الخزان';say('نفد البنزين');rq()}}
if(r.rb>0){const m=Math.min(r.rb,260*dt);r.rb-=m;r.rd+=m;if(r.ph!='drive')r.rd=Math.min(r.rd,r.FIN-200)}
r.tr.forEach((c,i)=>{const e=r.tfe[i];if(e){e.dataset.w=c.w;e.style[r.pt?'left':'bottom']=(r.pt?23+18*c.l:52.5-15*c.l)+'%'}});
const J0=$('.race');J0.classList.toggle('drv',dr);const pc=$('#pcar'),rc=$('#rcar'),mv=r.v>5;
if(r.pt){const CY=J0.clientHeight*.56,tw=J0.clientWidth*.14*2.5;r.els.forEach(e=>e.style.top=(CY-(e.dataset.w-r.d))+'px');pc.style.top=CY+'px';pc.style.left=(23+18*r.x)+'%';rc.style.top=(CY-(r.rd-r.d))+'px';$('.race .ln').style.backgroundPosition='0 '+(r.d%92)+'px';document.querySelectorAll('.ts').forEach(e=>e.style.backgroundPositionY=(r.d%tw)+'px')}
else{const CX=J0.clientWidth*.72;r.els.forEach(e=>e.style.left=(CX-(e.dataset.w-r.d))+'px');pc.style.left=CX+'px';pc.style.bottom=(52.5-15*r.x)+'%';rc.style.left=(CX-(r.rd-r.d))+'px';$('.race .ln').style.backgroundPosition=(r.d%92)+'px 0';$('.tst').style.backgroundPositionX=(r.d%56)+'px';$('#hlB').style.backgroundPositionX=(r.d*.12)+'px'}
pc.classList.toggle('go',mv);pc.classList.toggle('nitro',r.tt>0&&dr);rc.classList.toggle('go',dr||r.rb>0);rc.classList.toggle('nitro',r.rb>0);
const fg=$('#fg');if(fg){fg.style.width=r.fuel+'%';$('#fgw').classList.toggle('low',r.fuel<20)}const sp=$('#spd');if(sp)sp.textContent=Math.round(r.v*.4)+' كم/س';
const tp=$('#tp'),t2=$('#tr2');if(tp){tp.style.right=Math.min(100,r.d/r.FIN*100)+'%';t2.style.right=Math.min(100,r.rd/r.FIN*100)+'%'}
if(dr&&(r.d>=r.FIN||r.rd>=r.FIN))return rend();
requestAnimationFrame(t=>rloop(t,r))}
// سؤال عند العائق (3 إجابات تستدعي المساعد، وتعطي بنزينًا قليلًا) أو في محطة البنزين (كل إجابة تملأ الخزان)
function rq(){const r=RC;if(r.ph!='ask'&&r.ph!='fuel')return;const f=pick(r.last),a=f[0],b=f[1];r.last=key(a,b);r.a=a;r.b=b;let head;
if(r.ph=='ask'){const o=r.ob[r.oi];head=`<div class=dots>${o[0]} ${'⭐'.repeat(r.c)+'☆'.repeat(RK-r.c)} <small>${r.msg||o[1]+'! أجب '+RK+' إجابات صحيحة لنطلب المساعدة'}</small></div>`;if(!r.c&&!r.msg)say(o[1])}
else head=`<div class=dots>⛽ <small>${r.msg||'محطة البنزين: أجب بسرعة لتملأ أكثر! ⚡ نصف ثانية = 25 لترًا'}</small></div>${gauge()}<p class=sm style="margin:0">${r.fuel>=5?'👉 اضغط 🦶 البنزين متى أردت أن تنطلق':'أجب لتملأ الخزان'}</p>`;
$('#pan').innerHTML=`<div class=card>${head}<div class=q>${a} × ${b} = <bdi>؟</bdi></div><div class=opts>${opts(a,b).map(v=>`<button class=opt onclick=ra(this,${v})>${v}</button>`).join('')}</div></div>`;say(`${a} ضرب ${b}`)}
function ra(el,v){const r=RC;if(!r||(r.ph!='ask'&&r.ph!='fuel'))return;const ok=v==r.a*r.b;document.querySelectorAll('.opt').forEach(o=>o.disabled=true);rec(r.a,r.b,ok);
if(ok){const add=r.ph=='ask'?4:fuelFor(LASTG.g);r.fuel=Math.min(100,r.fuel+add);let tb='';if(r.ph=='ask')r.c++;else if(++r.fc%3==0){r.tb++;rtbn();tb=' 🚀+1'}good();clap(3);const p=mid(el);burst(p[0],p[1]);el.classList.add('ok');r.msg=G[R(G.length)]+` +⛽${add}`+tb;later(r.ph=='ask'&&r.c>=RK?rhelp:rq,800)}
else{r.e++;r.rb+=90;oops();el.classList.add('no');document.querySelectorAll('.opt').forEach(o=>{if(+o.textContent==r.a*r.b)o.classList.add('ok')});r.msg=`${CH[r.ri].n} تقدّم قليلًا، ركّز وستسبقه! 💪`;later(rq,1500)}}
function rhelp(){const r=RC;if(r.ph!='ask')return;r.ph='help';r.msg='';r.tb++;rtbn();const i=r.oi,o=r.ob[i];
$('#pan').innerHTML=`<div class=card><div class=res>${o[2]}</div><h2>${o[3]}!</h2><p class=sm style="margin:0">🚀 ربحت توربو! اضغط 🦶 البنزين لتكمل</p></div>`;say(o[3]);clap(10);$('#rh'+i).classList.add('show');
later(()=>{$('#ro'+i).classList.add('gone');good()},1300);later(()=>{$('#rh'+i).classList.remove('show');r.oi++;r.c=0;r.ph='drive';$('#pan').innerHTML='';rjh()},2600)}
function rgo(){const r=RC;if(r.ph!='fuel'||r.fuel<5)return;r.ph='drive';r.msg='';$('#pan').innerHTML='';r.G=1;r.B=0;rgas();tone(220,.4,'sawtooth',.08);tone(330,.4,'sawtooth',.08,.15);rjh()}
function rend(){const r=RC;r.ph='end';r.on=0;const win=r.d>=r.rd,n=win?(r.e<=2?3:r.e<=5?2:1):1;award(n);let un='';
if(win){S.rls=S.rls||{};S.rls[r.L]=Math.max(S.rls[r.L]||0,n);if(r.L>=(S.rl||1)&&r.L<10){S.rl=r.L+1;un=`<p style="margin:4px 0;font-weight:800">🔓 فُتحت المرحلة ${r.L+1}!</p>`}save();good();clap(20);say('أحسنت يا بطل، فزت بالسباق');for(let i=0;i<6;i++)later(()=>burst(R(innerWidth),R(300)+60),i*300)}else{oops();say('المركز الثاني، كنت قريبًا جدًا')}
const nx=win&&r.L<10&&(S.rl||1)>r.L;
$('#pan').innerHTML=`<div class=card><div class=res>${win?'🏆'+'⭐'.repeat(n):'🥈⭐'}</div><h2>${win?(r.L==10?'بطل المراحل العشر! 👑':'فاز '+NM()+' بالمرحلة '+r.L+'! 🎉'):'المركز الثاني! كنت قريبًا جدًا 💪'}</h2>${un}<p style=margin:0>الأخطاء: ${r.e} • 🪙 جمعت ${r.coins} عملة</p>${U}${nx?`<button class=big onclick="S.rlv=${r.L+1};save();race()">➡️ المرحلة ${r.L+1}</button>`:''}<button class=big ${nx?'style=background:#5b6b8c':''} onclick=race()>🔁 ${win?'العب مرة أخرى':'حاول مرة أخرى'}</button><button class=big style=background:#18a999 onclick=exitR()>🏠 الرئيسية</button></div>`}
function exitR(){if(RC)RC.on=0;clr();try{if(document.fullscreenElement)document.exitFullscreen();screen.orientation.unlock()}catch(e){}home()}
