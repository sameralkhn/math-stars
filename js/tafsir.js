// 📚 التفسير والإعراب: لوحة تفتح عند لمس آية (أو من زر «📚» في شريط التلاوة)
// المصادر:
//  - إعراب الكلمات: data/irab/NNN.json.gz — «إعراب القرآن الكريم (على مستوى الكلمة)» لمركز تفسير للدراسات القرآنية (tafsir.net) برخصة CC BY 4.0
//  - التفاسير وإعراب الجمل: spa5k/tafsir_api عبر jsDelivr (احتياطيًا raw.githubusercontent)
const TFB=['https://cdn.jsdelivr.net/gh/spa5k/tafsir_api@v1.2.3/tafsir/','https://raw.githubusercontent.com/spa5k/tafsir_api/main/tafsir/'];
const TFS=[['ar-tafsir-muyassar','الميسّر'],['ar-tafsir-al-mukhtasar','المختصر في التفسير'],['ar-tafsir-as-saadi','السعدي'],['ar-tafsir-ibn-kathir','ابن كثير'],['ar-tafsir-al-tabari','الطبري'],['ar-tafseer-al-qurtubi','القرطبي'],['ar-tafsir-al-baghawi','البغوي'],['ar-tafsir-al-jalalayn','الجلالين'],['ar-tafsir-al-wasit','الوسيط (طنطاوي)'],['ar-tafseer-tahrir-al-tanwir','التحرير والتنوير']];
const TFI=[['w','إعراب كلمة كلمة'],['al-i-rab-al-muyassar','إعراب الجمل: الإعراب الميسّر'],['al-jadwal-fi-i-rab-al-quran','إعراب الجمل: الجدول (صافي)'],['alrab-al-quran-li-da-as','إعراب الجمل: الدعاس'],['i-rab-al-quran-li-al-darwish','إعراب الجمل: الدرويش']];
const TFM=[['i','📐 الإعراب'],['t','📖 التفسير'],['b','📚 كلاهما']];
const TFTP=[['sel','✋ تحديد'],['t','📖 تفسير'],['i','📐 إعراب'],['b','📚 كلاهما']];
let TF=null,TFW={};
async function tfGet(url,gz){let c=null;try{c=await caches.open('tafsir-v1');const m=await c.match(url);if(m)return gz?tfGz(m):m.json()}catch(e){}
const r=await fetch(url);if(!r.ok){const e=new Error('HTTP '+r.status);e.st=r.status;throw e}try{c&&await c.put(url,r.clone())}catch(e){}return gz?tfGz(r):r.json()}
// ملفات الإعراب مضغوطة gzip؛ إن فكّها المتصفح تلقائيًا نقرؤها كما هي
async function tfGz(r){const b=new Uint8Array(await r.arrayBuffer());if(b[0]!==0x1f||b[1]!==0x8b)return JSON.parse(new TextDecoder().decode(b));return JSON.parse(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).text())}
async function tfWords(s){return TFW[s]||(TFW[s]=await tfGet(`data/irab/${String(s).padStart(3,'0')}.json.gz`,1))}
async function tfApi(p){try{return await tfGet(TFB[0]+p)}catch(e){if(e.st===404)throw e;return tfGet(TFB[1]+p)}}
// بعض الكتب تجمع عدة آيات في مقطع واحد: إن لم نجد الآية نرجع إلى أقرب آية قبلها
async function tfText(slug,s,a){for(let k=a;k>=Math.max(1,a-15);k--){try{const j=await tfApi(`${slug}/${s}/${k}.json`);if(j&&j.text)return{t:j.text,k}}catch(e){if(e.st!==404)throw e}}return null}
const tfSrc=()=>TFS.find(x=>x[0]==S.tfs)?S.tfs:TFS[0][0],tfIr=()=>TFI.find(x=>x[0]==S.tfi)?S.tfi:'w',tfMode=()=>S.tfm||'b';
function tfTap(){return S.qtp||'b'}
function tfOpen(s,a){if(!s)return;TF={s:+s,a:+a,f:TF&&TF.f||''};let p=$('#tfp');if(!p){p=document.createElement('div');p.id='tfp';p.className='tfp';(document.getElementById('app')||document.body).appendChild(p)}tfDraw();try{qGuard()}catch(e){}}
function tfClose(){const p=$('#tfp');if(p)p.remove();TF=null;try{qGuard()}catch(e){}}
function tfGo(d){if(!TF)return;let{s,a}=TF;a+=d;if(a<1){if(s<=1)return;s--;a=QSUR[s-1][1]}else if(a>QSUR[s-1][1]){if(s>=114)return;s++;a=1}tfOpen(s,a)}
function tfSet(k,v){S[k]=v;save();tfDraw()}
function tfFocus(f){if(!TF)return;TF.f=TF.f==f?'':f;const p=$('#tfp');if(p)p.dataset.f=TF.f}
function tfDraw(){const p=$('#tfp');if(!p||!TF)return;const{s,a}=TF,m=tfMode();p.dataset.f=TF.f||'';
p.innerHTML=`<div class=tfhd><button class=tfx onclick="tfClose()" aria-label="إغلاق">✕</button><button onclick="tfGo(-1)" aria-label="الآية السابقة">→</button><b>${QSUR[s-1][0]} • الآية ${a}</b><button onclick="tfGo(1)" aria-label="الآية التالية">←</button><button class=tfg onclick="$('#tfopt').classList.toggle('on')" aria-label="الإعدادات">⚙️</button></div>
<div class=tfopt id=tfopt><small>العرض:</small><div class=seg>${TFM.map(([k,n])=>`<button class="${m==k?'on':''}" onclick="tfSet('tfm','${k}')">${n}</button>`).join('')}</div><small>عند لمس الآية في المصحف:</small><div class=seg>${TFTP.map(([k,n])=>`<button class="${tfTap()==k?'on':''}" onclick="tfSet('qtp','${k}')">${n}</button>`).join('')}</div></div>
<div class=tfay id=tfay>…</div>
<div class="tfbody m-${m}">${m!='t'?`<section class=tfpane id=tfpi><div class=tfph onclick="tfFocus('i')"><b>📐</b><select onclick="event.stopPropagation()" onchange="tfSet('tfi',this.value)">${TFI.map(([k,n])=>`<option value="${k}" ${tfIr()==k?'selected':''}>${n}</option>`).join('')}</select></div><div class=tfc id=tfci><p class=tfld>⏳ جارٍ التحميل…</p></div></section>`:''}${m!='i'?`<section class=tfpane id=tfpt><div class=tfph onclick="tfFocus('t')"><b>📖</b><select onclick="event.stopPropagation()" onchange="tfSet('tfs',this.value)">${TFS.map(([k,n])=>`<option value="${k}" ${tfSrc()==k?'selected':''}>${n}</option>`).join('')}</select></div><div class=tfc id=tfct><p class=tfld>⏳ جارٍ التحميل…</p></div></section>`:''}</div>`;
tfLoad(s,a)}
const tfEsc=t=>esc(t).replace(/\n{2,}/g,'</p><p>').replace(/\n/g,'<br>');
const tfErr=e=>`<p class=tfld>⚠️ تعذّر التحميل${e&&e.st==404?' — لا يوجد نص لهذه الآية في هذا الكتاب':' — تحقق من الإنترنت'}.</p>`;
async function tfLoad(s,a){const T=TF,ok=()=>TF===T&&$('#tfp'),m=tfMode();
// نص الآية وإعراب الكلمات من ملف الإعراب المحلي
let W=null;try{W=(await tfWords(s))[a]}catch(e){}
if(ok()){const ay=$('#tfay');if(ay)ay.innerHTML=W?W.map((w,i)=>`<span onclick="tfWord(${i})">${esc(w[0])}</span>`).join(' ')+` <i>﴿${qAr(a)}﴾</i>`:''}
if(m!='t'){const c=()=>$('#tfci'),ir=tfIr();
if(ir=='w'){if(ok()&&c())c().innerHTML=W?W.map((w,i)=>`<div class=tfw id=tfw${i}><b>${esc(w[0])}</b>${w[1].length?w[1].map(([x,t])=>`<p>${w[1].length>1?`<em>${esc(x)}:</em> `:''}${esc(t)}</p>`).join(''):'<p>—</p>'}</div>`).join('')+'<small class=tfsrc>إعراب الكلمات: مركز تفسير للدراسات القرآنية (tafsir.net) — CC BY 4.0</small>':tfErr()}
else{try{const r=await tfText(ir,s,a);if(ok()&&c())c().innerHTML=r?(r.k!=a?`<small class=tfnote>هذا الإعراب مشترك مع ما قبلها، يبدأ من الآية ${r.k}</small>`:'')+`<p>${tfEsc(r.t)}</p><small class=tfsrc>${esc(TFI.find(x=>x[0]==ir)[1])} — عبر tafsir_api</small>`:tfErr({st:404})}catch(e){if(ok()&&c())c().innerHTML=tfErr(e)}}}
if(m!='i'){const c=()=>$('#tfct'),sl=tfSrc();try{const r=await tfText(sl,s,a);if(ok()&&c())c().innerHTML=r?(r.k!=a?`<small class=tfnote>تفسير هذه الآية مع ما قبلها، يبدأ من الآية ${r.k}</small>`:'')+`<p>${tfEsc(r.t)}</p><small class=tfsrc>تفسير ${esc(TFS.find(x=>x[0]==sl)[1])} — عبر tafsir_api</small>`:tfErr({st:404})}catch(e){if(ok()&&c())c().innerHTML=tfErr(e)}}}
// لمس كلمة في نص الآية: ينتقل إلى إعرابها
function tfWord(i){if(tfMode()=='t')tfSet('tfm','b');if(tfIr()!='w'){S.tfi='w';save();tfDraw();setTimeout(()=>tfWord(i),400);return}const e=$('#tfw'+i);if(!e)return;e.scrollIntoView({block:'start',behavior:'smooth'});e.classList.add('hl');setTimeout(()=>e.classList.remove('hl'),1500)}
// من شريط التلاوة: الآية المحددة أو أول آية في الصفحة/السورة
function tfFromBar(){const q=QR;if(!q||!q.ay||!q.ay.length)return toast('⏳ لحظة… الصفحة ما زالت تُحمَّل');const x=q.ay[q.sel?q.sel[0]:q.pl>=0?q.pl:0];tfOpen(x.s,x.a)}
