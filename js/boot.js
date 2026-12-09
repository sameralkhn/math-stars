// ===== نجوم الضرب — js/boot.js: التشغيل (آخر ملف): لفّ التنقل وبدء البرنامج =====
// التشغيل: يُحمَّل آخرًا بعد كل الملفات.
// يلفّ دوال الصفحات (LV في js/nav.js) لتسجيل التنقل وزر الرجوع، ثم يبدأ البرنامج.
Object.keys(LV).forEach(n=>{const o=window[n];ORIG[n]=o;window[n]=function(){if(LV[n]===2||n=='learn'||n=='cards')CURG=n;try{const gk=(LV[n]===2||n=='learn'||n=='cards')&&n!='admin'?n:null;if(gk!==TRK.g)trkGame(gk)}catch(e){}const d=curD(),l=LV[n]=='r'?Math.min(d+1,3):LV[n],st={d:l,s:n};if(l>d)history.pushState(st,'');else history.replaceState(st,'');return o.apply(this,arguments)}});
addEventListener('load',fbInit);
if('serviceWorker'in navigator&&location.protocol=='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
if(curD()>0)history.go(-curD());else{history.replaceState({d:0},'');home()}
