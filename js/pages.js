// ===== نجوم الضرب — js/pages.js: الشخصيات، الإعدادات، المتجر =====
// ===== الشخصيات =====
const O='stroke="#1b2a5c" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"',K='#1b2a5c',PK='#ffb3c7';
const E=(x,y,a,b,f)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${O}/>`;
const Pa=(d,f)=>`<path d="${d}" fill="${f}" ${O}/>`;
const Ln=(d,w)=>`<path d="${d}" fill="none" stroke="${K}" stroke-width="${w||2.2}" stroke-linecap="round"/>`;
const Ci=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
const Cl=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${O}/>`;
const eye=x=>Ci(x,43,3.6,K)+Ci(x+1.2,41.8,1.2,'#fff');
const EYES=eye(40)+eye(60),CHK='<g fill="#ff8fa3" opacity=".55"><circle cx="33" cy="51" r="4"/><circle cx="67" cy="51" r="4"/></g>',SM=Ln('M44 52q6 5 12 0');
const esc=s=>String(s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const AN={
rab:c=>({b:E(36,14,8,20,c)+E(64,14,8,20,c)+E(36,16,4,13,PK)+E(64,16,4,13,PK),f:Ci(50,48,3,'#ff7f9c'),m:Ln('M50 50v2M50 52q-4 3-7 1M50 52q4 3 7 1')+`<rect x="47" y="54" width="6" height="5" rx="1.5" fill="#fff" stroke="${K}" stroke-width="1.5"/>`}),
cat:c=>({b:Pa('M26 32L26 6L46 22Z',c)+Pa('M74 32L74 6L54 22Z',c),f:Pa('M47 47h6l-3 3z','#ff7f9c')+Ln('M30 48l-14-3M30 53l-14 2M70 48l14-3M70 53l14 2',1.8)}),
duck:c=>({b:Pa('M46 20q-4-12 6-10q-3 4 0 10Z',c),f:E(50,50,10,6,'#ff9f1c'),m:''}),
bear:c=>({b:E(29,22,9,9,c)+E(71,22,9,9,c)+E(29,22,4,4,'#ffffff80')+E(71,22,4,4,'#ffffff80'),f:'<ellipse cx="50" cy="51" rx="11" ry="8" fill="#fff" opacity=".6"/>'+E(50,48,4,3,K)}),
dog:c=>({b:E(25,42,8,17,'#6b4226')+E(75,42,8,17,'#6b4226'),f:'<ellipse cx="50" cy="52" rx="12" ry="9" fill="#fff" opacity=".7"/>'+E(50,48,4.5,3,K)+Pa('M47 56v5q3 3 6 0v-5','#ff6b81'),m:''}),
panda:c=>({b:E(29,22,9,9,'#2b2b35')+E(71,22,9,9,'#2b2b35'),f:'<ellipse cx="40" cy="43" rx="7" ry="9" fill="#2b2b35" transform="rotate(20 40 43)"/><ellipse cx="60" cy="43" rx="7" ry="9" fill="#2b2b35" transform="rotate(-20 60 43)"/><circle cx="40" cy="43" r="4.8" fill="#fff"/><circle cx="60" cy="43" r="4.8" fill="#fff"/>'+E(50,49,3.5,2.5,'#2b2b35')}),
pig:c=>({b:Pa('M28 28L22 10L42 22Z',c)+Pa('M72 28L78 10L58 22Z',c),f:E(50,51,9,7,PK)+Ci(46.5,51,1.6,K)+Ci(53.5,51,1.6,K),m:''}),
mouse:c=>({b:E(27,24,12,12,c)+E(73,24,12,12,c)+E(27,24,7,7,PK)+E(73,24,7,7,PK),f:Ci(50,48,3,'#ff7f9c')+Ln('M30 49l-12-3M30 53l-12 2M70 49l12-3M70 53l12 2',1.6)}),
frog:c=>({b:E(34,21,10,10,c)+E(66,21,10,10,c),f:'<circle cx="34" cy="21" r="5.5" fill="#fff"/><circle cx="66" cy="21" r="5.5" fill="#fff"/><circle cx="35" cy="21" r="2.8" fill="#1b2a5c"/><circle cx="65" cy="21" r="2.8" fill="#1b2a5c"/>',e:'',m:Ln('M36 52q14 10 28 0',2.6)}),
lion:c=>({b:Cl(50,44,35,'#d9822b')+E(31,19,7,7,c)+E(69,19,7,7,c),f:'<ellipse cx="50" cy="51" rx="11" ry="8" fill="#fff" opacity=".6"/>'+Pa('M46 46h8l-4 5z','#8a4b2a')}),
monkey:c=>({b:E(22,46,8,8,c)+E(78,46,8,8,c)+Ci(22,46,4,'#ffe0bd')+Ci(78,46,4,'#ffe0bd'),f:'<ellipse cx="50" cy="51" rx="17" ry="14" fill="#ffe0bd"/>'+Ci(47,49,1.4,K)+Ci(53,49,1.4,K)}),
pen:c=>({b:E(25,76,6,13,c)+E(75,76,6,13,c),f:'<ellipse cx="50" cy="52" rx="17" ry="15" fill="#fff"/><ellipse cx="50" cy="84" rx="13" ry="12" fill="#fff"/>'+Pa('M45 49h10l-5 7z','#ff9f1c'),m:''}),
owl:c=>({b:Pa('M26 30L24 6L44 20Z',c)+Pa('M74 30L76 6L56 20Z',c),f:'<circle cx="39" cy="43" r="9" fill="#fff"/><circle cx="61" cy="43" r="9" fill="#fff"/>'+eye(39)+eye(61)+Pa('M46 50h8l-4 7z','#ff9f1c'),e:'',m:''}),
fox:c=>({b:Pa('M26 32L24 6L46 22Z',c)+Pa('M74 32L76 6L54 22Z',c),f:'<path d="M24 50Q50 78 76 50Q62 44 50 52Q38 44 24 50Z" fill="#fff"/>'+Ci(50,49,3,K)}),
ele:c=>({b:E(19,44,14,17,c)+E(81,44,14,17,c)+E(19,44,8,11,PK)+E(81,44,8,11,PK),f:`<path d="M50 48q-4 16 6 20" fill="none" stroke="${K}" stroke-width="11" stroke-linecap="round"/><path d="M50 48q-4 16 6 20" fill="none" stroke="${c}" stroke-width="7.5" stroke-linecap="round"/>`,m:''}),
chick:c=>({b:E(24,78,7,11,c)+E(76,78,7,11,c),f:Pa('M46 50h8l-4 6z','#ff9f1c')+Ln('M46 18q-3-8-6-6M50 18v-9M54 18q3-8 6-6',2),m:''}),
sheep:c=>({h:'#f4d9b8',b:[[26,32],[22,48],[78,48],[74,32],[34,20],[66,20]].map(p=>Cl(p[0],p[1],11,c)).join(''),f:Cl(38,22,10,c)+Cl(50,18,10,c)+Cl(62,22,10,c)}),
tiger:c=>({b:E(29,22,9,9,c)+E(71,22,9,9,c),f:'<ellipse cx="50" cy="51" rx="12" ry="8" fill="#fff" opacity=".6"/>'+Pa('M47 46h6l-3 4z','#ff7f9c')+Ln('M50 19v9M38 22l3 7M62 22l-3 7M26 42h7M74 42h-7',2.6)}),
koala:c=>({b:E(23,28,13,13,c)+E(77,28,13,13,c)+E(23,28,7,7,'#ffffff90')+E(77,28,7,7,'#ffffff90'),f:'<ellipse cx="50" cy="48" rx="6" ry="8" fill="#3b3b4f"/>',m:''}),
rob:c=>({b:Ln('M50 22v-10',3)+Ci(50,9,4.5,'#ff5c5c')+E(20,46,4,9,'#8e98ad')+E(80,46,4,9,'#8e98ad'),hd:`<rect x="22" y="20" width="56" height="50" rx="12" fill="${c}" ${O}/>`,e:`<rect x="30" y="34" width="14" height="14" rx="4" fill="#bfe6ff" ${O}/><rect x="56" y="34" width="14" height="14" rx="4" fill="#bfe6ff" ${O}/>`+Ci(38,41,3.5,K)+Ci(62,41,3.5,K),m:`<rect x="38" y="56" width="24" height="8" rx="3" fill="#fff" ${O}/>`+Ln('M44 56v8M50 56v8M56 56v8',1.5),nc:1}),
ali:c=>({b:Ln('M38 22Q32 8 26 8',2.5)+Ln('M62 22Q68 8 74 8',2.5)+Ci(26,8,4,'#ffd23f')+Ci(74,8,4,'#ffd23f'),e:'<g fill="#1b2a5c"><ellipse cx="38" cy="43" rx="7" ry="10" transform="rotate(15 38 43)"/><ellipse cx="62" cy="43" rx="7" ry="10" transform="rotate(-15 62 43)"/></g>'+Ci(36,39,2,'#fff')+Ci(60,39,2,'#fff'),m:Ln('M46 55q4 3 8 0')}),
din:c=>({b:Pa('M68 82Q98 84 94 60Q92 76 68 72Z',c)+Pa('M34 22L38 8L44 20L50 5L56 20L62 8L66 22Z','#ff9f1c'),f:'<ellipse cx="50" cy="52" rx="14" ry="9" fill="#fff" opacity=".35"/>'+Ci(45,50,1.6,K)+Ci(55,50,1.6,K),m:Ln('M40 57q10 6 20 0')+Pa('M43 59l2 4 2-3','#fff')+Pa('M54 60l2 3 2-4','#fff')}),
p:(c,d)=>{const h=d.hc,fr=Pa('M24 42Q22 12 50 14Q78 12 76 42Q58 22 50 32Q42 22 24 42Z',h),sh=Pa('M24 42Q20 12 50 14Q80 12 76 42Q72 28 50 28Q28 28 24 42Z',h);
 const H={short:sh,spiky:Pa('M24 40L24 16L36 26L44 8L52 24L64 8L68 26L78 18L76 40Q70 28 50 28Q30 28 24 40Z',h),long:fr,pig:fr,bun:sh+E(50,10,9,8,h),baby:Ln('M50 18q-7-9 2-10q7 1 0 9',2.4)}[d.hs]||'';
 let b=E(24,46,4,6,d.sk)+E(76,46,4,6,d.sk);
 if(d.hs=='long')b=E(50,52,31,31,h)+b;if(d.hs=='pig')b=E(19,54,8,10,h)+E(81,54,8,10,h)+b;if(d.hs=='old')b=E(27,38,5,9,h)+E(73,38,5,9,h)+b;
 return{h:d.sk,ft:'#3b3b4f',b,cp:d.cp?Pa('M22 66L8 100L50 92L92 100L78 66Z','#ff3b3b'):'',f:H+(d.bd?Pa('M26 50Q28 84 50 84Q72 84 74 50Q62 64 50 60Q38 64 26 50Z','#eeeeee'):'')+(d.mu?Pa('M37 50q6-5 13-1q7-4 13 1q-6 6-13 2q-7 4-13-2Z',h):'')}}
};
const ACC={
bow:()=>Pa('M68 24L80 16V32Z','#ff5c8a')+Pa('M68 24L56 16V32Z','#ff5c8a')+Ci(68,24,3.5,'#ff2f6d'),
cap:()=>Pa('M25 34Q50 0 75 34Z','#3ea6ff')+`<rect x="46" y="30" width="36" height="6" rx="3" fill="#2d7fd1" ${O}/>`,
sailor:()=>Pa('M28 30Q50 4 72 30Z','#fff')+`<rect x="28" y="28" width="44" height="6" rx="3" fill="#3ea6ff" ${O}/>`,
glasses:()=>`<g fill="#ffffff55" stroke="${K}" stroke-width="2.2"><circle cx="40" cy="43" r="8"/><circle cx="60" cy="43" r="8"/></g>`+Ln('M48 43h4'),
scarf:()=>Pa('M28 66Q50 80 72 66L74 76Q50 90 26 76Z','#ff5c5c')+`<rect x="62" y="74" width="9" height="16" rx="3" fill="#ff5c5c" ${O}/>`,
crown:()=>Pa('M32 24L34 8L42 18L50 6L58 18L66 8L68 24Z','#ffd23f'),
chef:()=>E(50,10,19,9,'#fff')+`<rect x="34" y="14" width="32" height="14" fill="#fff" ${O}/>`,
band:()=>`<rect x="25" y="25" width="50" height="7" rx="3" fill="#ff5c5c" ${O}/>`,
pirate:()=>Pa('M24 34Q50 6 76 34Q50 26 24 34Z','#e63946')+Pa('M76 32l10 4-8 6Z','#e63946')+Ci(60,43,6,'#222')+Ln('M30 33L64 40',2)+Ci(24,53,2.5,'#ffd23f'),
ninja:d=>`<circle cx="50" cy="44" r="26.5" fill="#2b2b35" ${O}/><rect x="29" y="35" width="42" height="15" rx="7" fill="${d.sk}"/>`+eye(40)+eye(60)+'<rect x="24" y="26" width="52" height="5" fill="#e63946"/>',
astro:()=>`<circle cx="50" cy="44" r="31" fill="#bfe6ff" fill-opacity=".3" stroke="#fff" stroke-width="4"/><circle cx="50" cy="44" r="33" fill="none" stroke="${K}" stroke-width="2"/><rect x="30" y="68" width="40" height="8" rx="4" fill="#d9dde8" ${O}/>`,
mask:()=>Pa('M24 38Q50 30 76 38L74 50Q60 44 50 50Q40 44 26 50Z','#ff3b3b')+eye(40)+eye(60),
wizard:()=>Pa('M24 30L52 -8L76 30Z','#6b4ce6')+E(50,30,32,6,'#5a3dd0')+Ci(52,10,3,'#ffd23f'),
helmet:()=>Pa('M22 36Q20 6 50 6Q80 6 78 36Z','#b9c1d1')+`<rect x="22" y="30" width="56" height="8" rx="3" fill="#8e98ad" ${O}/>`+Pa('M50 6Q56 -8 70 -2Q58 0 56 10Z','#ff3b3b')
};
const A=(n,k,c,x)=>({n,k,c,...x}),S1='#ffd8b5',S2='#f1b98a',S3='#c68642',S4='#8d5524';
const CH=[
A('أرنب','rab','#ffffff'),A('أرنبة','rab','#ffd1e0',{a:'bow'}),A('أرنب بنظارة','rab','#d9deea',{a:'glasses'}),
A('قطة','cat','#ffb347'),A('قطة بفيونكة','cat','#ffffff',{a:'bow'}),A('قط بقبعة','cat','#9aa3b5',{a:'cap'}),
A('بطة','duck','#ffd23f'),A('بطة بحّارة','duck','#ffffff',{a:'sailor'}),
A('دبدوب','bear','#b87a4b'),A('دب بوشاح','bear','#e8c9a0',{a:'scarf'}),
A('كلب','dog','#e3b27a'),A('جرو بنظارة','dog','#ffffff',{a:'glasses'}),
A('باندا','panda','#ffffff'),A('خنزير','pig','#ffb3c7'),A('فأر','mouse','#c9ced9'),A('ضفدع','frog','#5fd068'),
A('أسد','lion','#ffcf6b'),A('قرد','monkey','#a8693a'),A('بطريق','pen','#3b4a7a'),A('بومة','owl','#a0764f'),
A('ثعلب','fox','#ff8a3d'),A('فيل','ele','#b0bccf'),A('كتكوت','chick','#ffe45c'),A('خروف','sheep','#ffffff'),
A('نمر','tiger','#ffa53d'),A('كوالا','koala','#a7adb8'),
A('ولد','p','#4aa3ff',{hs:'short',hc:'#5a3a1a',sk:S1}),A('ولد بقبعة','p','#ff9f1c',{hs:'short',hc:'#222',sk:S2,a:'cap'}),
A('بنت','p','#ff7aa8',{hs:'pig',hc:'#3a2410',sk:S1}),A('رضيع','p','#fff2a8',{hs:'baby',hc:'#8a5a2b',sk:S1}),
A('رجل','p','#5b6b8c',{hs:'short',hc:'#222',sk:S2,mu:1}),A('رجل بنظارة','p','#3ec7a0',{hs:'short',hc:'#6b4226',sk:S3,a:'glasses'}),
A('شاب','p','#ff5c5c',{hs:'spiky',hc:'#2b2b35',sk:S1}),A('شاب رياضي','p','#3ed6a0',{hs:'short',hc:'#222',sk:S4,a:'band'}),
A('عجوز','p','#a37b52',{hs:'old',hc:'#eeeeee',sk:S1,bd:1,a:'glasses'}),A('جدّة','p','#b48cff',{hs:'bun',hc:'#dddddd',sk:S2,a:'glasses'}),
A('امرأة','p','#2fb7b0',{hs:'long',hc:'#5a2e12',sk:S2}),A('شابة','p','#ff8a6b',{hs:'long',hc:'#f0c24a',sk:S1}),
A('طبّاخ','p','#ffffff',{hs:'short',hc:'#3a2410',sk:S2,mu:1,a:'chef'}),A('طالبة','p','#6a8cff',{hs:'bun',hc:'#7b3f1d',sk:S3,a:'glasses'}),
A('قرصان','p','#e63946',{hs:'short',hc:'#222',sk:S2,mu:1,a:'pirate'}),A('نينجا','p','#2b2b35',{hs:'short',hc:'#222',sk:S1,a:'ninja'}),
A('رائد فضاء','p','#ffffff',{hs:'short',hc:'#5a3a1a',sk:S1,a:'astro'}),A('بطل خارق','p','#3b6bff',{hs:'short',hc:'#222',sk:S2,a:'mask',cp:1}),
A('أميرة','p','#ff9ecb',{hs:'long',hc:'#f0c24a',sk:S1,a:'crown'}),A('ساحر','p','#7a5cff',{hs:'bald',hc:'#eee',sk:S1,bd:1,a:'wizard'}),
A('فارس','p','#8e98ad',{hs:'bald',hc:'#222',sk:S2,a:'helmet'}),
A('روبوت','rob','#c9d2e3'),A('فضائي','ali','#7ee06a'),A('ديناصور','din','#4cc9a0')];
const has=v=>v!=null&&v>=0,NQ={o:-1,n:-1,b:-1,e:-1,m:-1};
function AV(i,c,q){const eq=Object.assign({},S.eq||{},q||{}),d=CH[i==null?(has(eq.c)?eq.c:(S.ch|0)):i],col=c||S.col||d.c,r=AN[d.k](col,d),a=ACC[d.a]?ACC[d.a](d):'',sk=r.h||col;
const arm=has(eq.b)?[27,73].map(x=>E(x,79,5.5,11,sk)+E(x,93,4.5,4.5,sk)+BR[eq.b](x)).join(''):'';
return `<svg ${has(eq.m)?`class="mv${eq.m}" `:''}viewBox="0 -12 100 112" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${r.cp||''}${r.b||''}${E(38,96,9,4.5,r.ft||col)}${E(62,96,9,4.5,r.ft||col)}${E(50,80,22,18,col)}${has(eq.o)?OUT(eq.o):''}${arm}${has(eq.n)?NC[eq.n]():''}${r.hd||`<circle cx="50" cy="44" r="26" fill="${r.h||col}" ${O}/>`}${r.f||''}${has(eq.e)?[25,75].map(x=>EA[eq.e](x)).join(''):''}${r.e==null?EYES:r.e}${r.nc?'':CHK}${r.m==null?SM:r.m}${a}</svg>`}
const NM=()=>esc((S.nm||'').trim()||CH[S.ch|0].n);
// ===== الإعدادات =====
const SW=['#ffffff','#ff6b5b','#ff9f1c','#ffd23f','#7ee06a','#3ed6a0','#4aa3ff','#8a63ff','#ff7aa8','#a0764f','#9aa3b5','#2b2b35'];
function settings(){clr();shell('الإعدادات ⚙️',`<div class=card><div id=pv class=pv></div><input id=nm class=nm maxlength=20 placeholder="اكتب اسمك" value="${esc(S.nm||'')}" oninput="if(this.value.trim()){S.nm=this.value.trim();save()}"><p class=sm>اكتب اسمك الحقيقي — يظهر في المسابقات واللعب الجماعي 💛</p></div><h3>🎨 اختر اللون</h3><div class=sw id=sw></div><button class=big onclick="shop()">🛍️ تغيير الشخصية والملابس من المتجر</button><button class=big style="background:#18a999" onclick="vtest()">🗣️ جرّب صوت النطق</button><button class=big style="background:#5b6b8c;font-size:16px;padding:10px" onclick="vtest(1)">🔤 جرّب النطق بالإنجليزية</button><p class=sm id=vt style="text-align:center;line-height:1.6"></p><div id=vl style="text-align:center"></div>`);drawS(1)}
function drawS(sw){$('#pv').innerHTML=AV();
if(sw)$('#sw').innerHTML=SW.map(c=>`<button class="${S.col==c?'on':''}" style="background:${c}" aria-label="لون" onclick="pcol('${c}')"></button>`).join('')+`<input type=color value="${S.col||CH[S.ch|0].c}" oninput="pcol(this.value,1)" aria-label="لون مخصص"><button onclick="pcol(null)" aria-label="اللون الأصلي">↺</button>`;
}
function pc(i){S.ch=i;save();drawS(1)}
function pcol(c,k){S.col=c;save();drawS(!k)}
const BK=()=>S.jp==null?5:S.jp;let C={};
function collect(){clr();cq()}
function cq(msg){const f=pick(C.last),a=f[0],b=f[1];C.last=key(a,b);C.a=a;C.b=b;
shell('اجمع قفزات 🦘',`<div class=cheer><span>🦘</span><p>${msg||'كل 3 إجابات صحيحة = قفزة 🦘 + '+10*(cur||10)+' ليرة 🪙'}</p><b>🦘 ${BK()} 🪙 ${GD()}</b></div><div class=card><div class=q>${a} × ${b} = <bdi>؟</bdi></div><div class=opts>${opts(a,b).map(v=>`<button class=opt onclick="cka(this,${v})">${v}</button>`).join('')}</div></div><button class=big style="background:#18a999" onclick="curD()>2?history.back():journey()">🎮 يكفي، سألعب الآن</button>`);say(`${a} ضرب ${b}`)}
function cka(el,v){const ok=v==C.a*C.b;document.querySelectorAll('.opt').forEach(o=>{o.disabled=true;if(+o.textContent==C.a*C.b)o.classList.add('ok')});rec(C.a,C.b,ok);
if(ok){S.cj=(S.cj||0)+1;let m=G[R(G.length)];if(S.cj%3==0){S.jp=BK()+1;m+=' +1 🦘'}else m+=' ('+S.cj%3+'/3)';save();good();clap(3);const p=mid(el);burst(p[0],p[1]);later(()=>cq(m),900)}else{oops();el.classList.add('no');later(()=>cq('الجواب '+C.a*C.b+'، حاول في التالي'),1600)}}
// ===== المتجر =====
const STY=['ثوب ملكي','بدلة سهرة','عباءة فاخرة','فستان أميرة','قفطان مطرّز','سترة مخملية','رداء السلطان','درع الفارس','ثوب النجوم','ثوب اللؤلؤ'];
const PAL=[['ذهبي','#f2b705','#a87400','#fff1a8'],['أحمر ملكي','#c1121f','#7d0a13','#ffd166'],['أزرق ملكي','#2347c9','#16277a','#ffd166'],['بنفسجي','#7a3fd1','#4b2290','#ffd166'],['زمردي','#0f9d74','#096b4e','#ffe08a'],['وردي','#ff5fa2','#c42a73','#fff1a8'],['أسود فاخر','#26262f','#0f0f15','#f2b705'],['فضي','#c8d0e0','#8791a8','#ffffff'],['فيروزي','#12b5c9','#0a7a8a','#ffe08a'],['نحاسي','#e07a2d','#9c4a12','#ffe08a']];
const Rc=(x,y,w,h,f,r)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r||2}" fill="${f}" ${O}/>`;
function OUT(id){const s=id/10|0,pl=PAL[id%10],c=pl[1],d=pl[2],t=pl[3],dm=(x,y)=>`<path d="M${x} ${y-3}L${x+2} ${y}L${x} ${y+3}L${x-2} ${y}Z" fill="${t}"/>`,hem=`<path d="M20 98H80" stroke="${t}" stroke-width="3"/>`;
return[
Pa('M34 64Q50 70 66 64L80 99H20Z',c)+Rc(33,70,34,5,t)+Ci(50,72.5,3,'#fff')+hem,
Pa('M30 64L44 64L50 76L56 64L70 64L74 98H26Z',c)+Pa('M44 64L50 78L56 64Z','#fff')+Pa('M50 67L43 62V72Z',t)+Pa('M50 67L57 62V72Z',t)+Ci(50,85,1.8,t)+Ci(50,91,1.8,t),
Pa('M26 64Q50 72 74 64L86 99H14Z',d)+Pa('M36 66Q50 72 64 66L66 99H34Z',c)+`<path d="M36 66L34 99M64 66L66 99" stroke="${t}" stroke-width="3"/>`+Ci(50,68,3,t),
Pa('M38 76Q50 80 62 76L82 99H18Z',d)+Pa('M36 64Q50 70 64 64L62 78H38Z',c)+Rc(36,74,28,5,t)+Pa('M50 77L43 73V81Z',t)+Pa('M50 77L57 73V81Z',t),
Pa('M32 64Q50 70 68 64L72 99H28Z',c)+Rc(46,66,8,33,t,1)+[78,86,94].map(y=>Ci(50,y,1.6,d)).join('')+`<path d="M28 96H72" stroke="${t}" stroke-width="3"/>`,
Pa('M30 64L70 64L74 98H26Z',c)+Pa('M42 64L50 84L58 64L54 64L50 74L46 64Z',t)+Ci(50,88,1.8,t)+Ci(50,93,1.8,t),
Pa('M28 64Q50 72 72 64L78 99H22Z',c)+Pa('M34 66L66 92L60 96L30 72Z',d)+Pa('M34 64Q50 78 66 64L60 61Q50 69 40 61Z',t)+Ci(50,82,4.5,t)+Ci(50,82,2,'#fff'),
Pa('M30 64Q50 70 70 64L72 98H28Z',c)+Pa('M36 66Q50 72 64 66L62 84Q50 90 38 84Z',t)+Rc(28,88,44,5,d)+E(30,66,6,5,t)+E(70,66,6,5,t)+Ci(50,76,2,d),
Pa('M34 64Q50 70 66 64L80 99H20Z',c)+dm(38,76)+dm(56,72)+dm(46,86)+dm(64,84)+dm(30,92)+dm(70,94)+hem,
Pa('M34 64Q50 70 66 64L80 99H20Z',c)+[0,1,2,3].map(r=>{const n=3+r;return Array.from({length:n},(_,i)=>Ci(50+(i-(n-1)/2)*7,72+8*r,2,'#fff')).join('')}).join('')+hem
][s]}
const Cv=(col,w)=>`<path d="M34 66Q50 82 66 66" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`;
const Gm=(x,y,col)=>`<path d="M${x} ${y+5}L${x-4} ${y}L${x} ${y-4}L${x+4} ${y}Z" fill="${col}" stroke="#fff" stroke-width="1"/>`;
const bd=(n,f)=>Array.from({length:n},(_,i)=>{const t=(i+1)/(n+1);return Ci((34+32*t).toFixed(1),(66+32*t*(1-t)).toFixed(1),2.6,f(i))}).join('');
const star=(x,y,f)=>`<path d="M${x} ${y}l1.8 3.6 4 .6-2.9 2.8.7 4-3.6-1.9-3.6 1.9.7-4-2.9-2.8 4-.6z" fill="${f}" stroke="#a87400" stroke-width=".8"/>`;
const NC=[()=>Cv('#f2b705',3),()=>bd(7,()=>'#fff'),()=>Cv('#f2b705',2)+Gm(50,77,'#e11d48'),()=>Cv('#f2b705',2)+Gm(50,77,'#10b981'),
()=>`<path d="M35 66Q50 76 65 66" fill="none" stroke="#dfe8ff" stroke-width="3.5"/>`+Gm(50,74,'#8ad4ff'),
()=>Cv('#f2b705',2)+'<path d="M50 84L44 78Q42 74 46 73Q49 73 50 76Q51 73 54 73Q58 74 56 78Z" fill="#ff4d8d" stroke="#fff" stroke-width="1"/>',
()=>Cv('#f2b705',2)+star(50,72,'#ffd23f'),()=>Cv('#f2b705',2)+Ci(50,79,5.5,'#f2b705')+Ci(50,79,2.5,'#e11d48'),
()=>Cv('#f2b705',2)+'<path d="M34 65Q50 80 66 65" fill="none" stroke="#d5dbe8" stroke-width="2"/><path d="M35 66Q50 85 65 66" fill="none" stroke="#ff9ebd" stroke-width="2"/>',
()=>bd(9,i=>['#ff5c5c','#ffd23f','#4aa3ff','#3ed6a0','#ff7aa8'][i%5])];
const BRs=[['#f2b705'],['#d5dbe8'],['#ff7aa8'],['#f2b705','#e11d48'],['#f2b705','#10b981'],['#d5dbe8','#3b82f6'],['#f2b705','p'],['#f2b705','b']];
const BR=BRs.map(b=>x=>`<rect x="${x-6}" y="86" width="12" height="4.5" rx="2" fill="${b[0]}" stroke="${K}" stroke-width="1.5"/>`+(b[1]=='p'?[-3.5,0,3.5].map(d=>Ci(x+d,88.2,1.9,'#fff')).join(''):b[1]=='b'?[-3.5,0,3.5].map((d,i)=>Ci(x+d,88.2,1.9,['#ff5c5c','#ffd23f','#4aa3ff'][i])).join(''):b[1]?Ci(x,88.2,2,b[1]):''));
const EA=[x=>`<circle cx="${x}" cy="56" r="4" fill="none" stroke="#f2b705" stroke-width="2.2"/>`,x=>`<circle cx="${x}" cy="57" r="2.8" fill="#fff" stroke="${K}" stroke-width="1"/>`,x=>Gm(x,57,'#e11d48'),x=>Gm(x,57,'#10b981'),x=>Gm(x,57,'#bfe9ff'),x=>star(x,52,'#ffd23f'),
x=>`<path d="M${x} 61l-4-4q-2-3 1-4q2 0 3 2q1-2 3-2q3 1 1 4z" fill="#ff4d8d" stroke="#fff" stroke-width=".8"/>`,x=>Ln(`M${x} 52v8`,1.5)+Gm(x,63,'#3b82f6')];
const NAMES={o:i=>STY[i/10|0]+' '+PAL[i%10][0],n:i=>['سلسلة ذهبية','عقد لؤلؤ','قلادة ياقوت','قلادة زمرد','طوق ألماس','قلادة قلب','قلادة نجمة','ميدالية ملكية','سلاسل متعددة','خرز ملوّن'][i],b:i=>['سوار ذهبي','سوار فضي','سوار وردي','سوار ياقوت','سوار زمرد','سوار أزرق','سوار لؤلؤ','سوار خرز'][i],e:i=>['حلق دائري','حلق لؤلؤة','حلق ياقوت','حلق زمرد','حلق ألماس','حلق نجمة','حلق قلب','حلق سلسلة'][i],c:i=>CH[i].n,m:i=>['قفز','تمايل','دوران','نبض','رقص','توهّج ذهبي','ألوان قوس قزح','طفو'][i]};
const CNT={o:100,n:NC.length,b:BR.length,e:EA.length,m:8,c:50},PR={o:50,n:50,b:50,e:50,m:50,c:100};
const CAT=[['c','🐰','شخصية'],['o','👗','أثواب'],['n','📿','قلائد'],['b','💍','أساور'],['e','✨','أقراط'],['m','🕺','حركات']];
let SH='o';
function toast(m){const d=document.createElement('div');d.className='toast'+(document.querySelector('#sncv,#tkcv,#dnsc')?' tbot':'');d.textContent=m;document.body.appendChild(d);setTimeout(()=>d.remove(),2400)}
const GD=()=>S.gd||0;let TY={};S.own=S.own||{};if(!S.own.c)S.own.c=[...new Set([0,S.ch|0])];
function shop(){clr();TY={};shell('المتجر 🛍️',`<div class="card stk"><div id=sp class=sp></div><div id=sb></div></div><div class=seg id=st></div><div class=gr id=sg></div>`);dS(1)}
function dS(full){$('#sp').innerHTML=AV(null,null,TY);const t=TY[SH];
$('#sb').innerHTML=`<b>🪙 ${GD()} ليرة ذهبية</b><br><small>${3-(S.cc||0)%3} إجابات صحيحة = +${10*(cur||10)}🪙 • 🦘 ${BK()}</small>`+(t!=null?`<br><button class=buy onclick="bu('${SH}',${t})">اشترِ ${NAMES[SH](t)} 🪙${PR[SH]}</button>`:'');
if(full)$('#st').innerHTML=CAT.map(c=>`<button class="${SH==c[0]?'on':''}" onclick="SH='${c[0]}';dS(1)">${c[1]}<br><small>${c[2]}</small></button>`).join('');
const ow=(S.own||{})[SH]||[],eq=SH=='c'?(S.ch|0):(S.eq||{})[SH];let h='';
for(let i=0;i<CNT[SH];i++){const o=ow.includes(i);h+=`<button class="${eq===i||t===i?'on':''} ${o?'':'lk'}" aria-label="${NAMES[SH](i)}" onclick="tp('${SH}',${i})">${SH=='c'?AV(i):AV(null,null,{[SH]:i})}<span class=pr>${o?(eq===i?'✔':''):'🪙'+PR[SH]}</span></button>`}
$('#sg').innerHTML=h}
function tp(k,i){S.own=S.own||{};S.eq=S.eq||{};
if((S.own[k]||[]).includes(i)){delete TY[k];if(k=='c')S.ch=i;else S.eq[k]=S.eq[k]===i?-1:i;save();tone(660,.1,'triangle',.15)}else{TY[k]=i;tone(520,.1,'triangle',.15)}
dS(0)}
function bu(k,i){S.own=S.own||{};S.eq=S.eq||{};const ow=S.own[k]=S.own[k]||[];
if(GD()<PR[k]){oops();toast('تحتاج 🪙'+PR[k]+' وعندك 🪙'+GD()+' — حلّ المزيد من الأسئلة!');return}
S.gd=GD()-PR[k];gLog(-PR[k],'🛍️ المتجر');ow.push(i);if(k=='c')S.ch=i;else S.eq[k]=i;delete TY[k];good();clap(8);burst(innerWidth/2,220);toast('🎉 '+NAMES[k](i)+' صارت لك!');save();dS(0)}
