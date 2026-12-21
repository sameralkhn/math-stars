// شبكة أمان: إن حدث خطأ وبقيت الصفحة فارغة نعرض رسالة بدل شاشة بيضاء
addEventListener('error',e=>{setTimeout(()=>{const a=document.getElementById('app');if(a&&!a.innerText.trim())a.innerHTML=`<div class=card style="margin:30px 12px;text-align:center"><h2>⚠️ حدث خطأ في البرنامج</h2><p class=sm dir=ltr>${String(e.message||'').replace(/</g,'&lt;')}</p><button class=big onclick="location.reload()">🔄 إعادة التحميل</button><button class=big style="background:#5b6b8c" onclick="try{home()}catch(x){}">🏠 الرئيسية</button></div>`},300)});
// ===== نجوم الضرب — js/boot.js: التشغيل (آخر ملف): لفّ التنقل وبدء البرنامج =====
// التشغيل: يُحمَّل آخرًا بعد كل الملفات.
// يلفّ دوال الصفحات (LV في js/nav.js) لتسجيل التنقل وزر الرجوع، ثم يبدأ البرنامج.
Object.keys(LV).forEach(n=>{const o=window[n];ORIG[n]=o;window[n]=function(){if(!/^q/.test(n))try{qKill()}catch(e){}if(LV[n]===2||n=='learn'||n=='cards')CURG=n;try{const gk=(LV[n]===2||n=='learn'||n=='cards')&&n!='admin'?n:null;if(gk!==TRK.g)trkGame(gk)}catch(e){}const d=curD(),l=LV[n]=='r'?Math.min(d+1,3):LV[n],st={d:l,s:n};if(l>d)history.pushState(st,'');else history.replaceState(st,'');return o.apply(this,arguments)}});
addEventListener('load',fbInit);
if('serviceWorker'in navigator&&location.protocol=='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
if(curD()>0)history.go(-curD());else{history.replaceState({d:0},'');home()}
// الرجوع إلى صفحة المصحف إن أُغلق البرنامج فجأة أثناء القراءة
setTimeout(()=>{try{qResumeBoot()}catch(e){}},700);
