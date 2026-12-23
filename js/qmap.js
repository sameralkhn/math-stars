// 🎯 خريطة آيات صفحة الصورة (صور المصحف)
// تُستخرج من الصورة نفسها في الجهاز: علامات نهاية الآية الدائرية وإطارات أسماء السور، ثم تُقسَّم الأسطر بينها.
// لا تُستعمل أي قاعدة بيانات خارجية. إن لم يطابق عدد العلامات عدد آيات الصفحة لا يُعرض التظليل (بدل تظليل خاطئ).
const QMAP={};
function qmCalc(img,ay,pg){const W0=img.naturalWidth,H0=img.naturalHeight,sc=Math.min(1,1300/W0),W=Math.round(W0*sc),H=Math.round(H0*sc);
const cv=document.createElement('canvas');cv.width=W;cv.height=H;const cx=cv.getContext('2d',{willReadFrequently:true});cx.drawImage(img,0,0,W,H);
const d=cx.getImageData(0,0,W,H).data,N=W*H,ink=new Uint8Array(N);for(let i=0,j=0;i<N;i++,j+=4)if(d[j+3]>100&&d[j]+d[j+1]+d[j+2]<384)ink[i]=1;
// المكوّنات المتصلة (اتصال رباعي)
const lab=new Int32Array(N),st=new Int32Array(N),C=[];let n=0;
for(let i=0;i<N;i++){if(!ink[i]||lab[i])continue;n++;let sp=0,x0=W,y0=H,x1=0,y1=0,c=0;st[sp++]=i;lab[i]=n;
while(sp){const k=st[--sp],x=k%W,y=(k-x)/W;c++;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;
if(x>0&&ink[k-1]&&!lab[k-1]){lab[k-1]=n;st[sp++]=k-1}if(x<W-1&&ink[k+1]&&!lab[k+1]){lab[k+1]=n;st[sp++]=k+1}
if(y>0&&ink[k-W]&&!lab[k-W]){lab[k-W]=n;st[sp++]=k-W}if(y<H-1&&ink[k+W]&&!lab[k+W]){lab[k+W]=n;st[sp++]=k+W}}
const w=x1-x0+1,h=y1-y0+1;if(w>=W*.04&&h>=W*.035)C.push({id:n,x0,y0,x1,y1,w,h,c})}
// نسبة الفراغ المغلق داخل المكوّن (العلامة حلقة فارغة من الداخل)
const hole=o=>{const{x0,y0,w,h,id}=o,v=new Uint8Array(w*h),q=[];const P=(x,y)=>{const k=y*w+x;if(v[k]||lab[(y0+y)*W+x0+x]===id)return;v[k]=1;q.push(k)};
for(let x=0;x<w;x++){P(x,0);P(x,h-1)}for(let y=0;y<h;y++){P(0,y);P(w-1,y)}while(q.length){const k=q.pop(),x=k%w,y=(k-x)/w;if(x>0)P(x-1,y);if(x<w-1)P(x+1,y);if(y>0)P(x,y-1);if(y<h-1)P(x,y+1)}
let e=0;for(let i=0;i<w*h;i++)e+=v[i];return(w*h-e-o.c)/(w*h)};
const MK=[],HD=[];for(const o of C){const r=o.w/o.h;if(o.w>W*.8){if(hole(o)>.55)HD.push(o)}else if(o.w>=W*.045&&o.w<=W*.1&&r>.75&&r<1.33&&hole(o)>.4)MK.push(o)}
if(MK.length!==ay.length)return null;
// المسافة بين الأسطر من صفوف العلامات
const cy=o=>(o.y0+o.y1)/2,rows=[];[...MK].sort((a,b)=>cy(a)-cy(b)).forEach(o=>{const r=rows[rows.length-1];if(r&&Math.abs(cy(o)-r)<W*.03)return;rows.push(cy(o))});
const df=[];for(let i=1;i<rows.length;i++)df.push(rows[i]-rows[i-1]);const P0=H*(pg<=2?109:133)/2038;let Pt=P0;if(df.length){Pt=df.map(x=>x/Math.max(1,Math.round(x/P0))).sort((a,b)=>a-b)[Math.floor(df.length/2)]}
const c0=rows[0];let B=[];for(let k=Math.ceil((Pt/2-c0)/Pt);c0+k*Pt<H-Pt/3;k++){const c=c0+k*Pt;B.push({c,t:Math.max(0,c-Pt/2),b:Math.min(H,c+Pt/2)})}
const isH=new Set(HD.map(o=>o.id));
for(const b of B){let a=W,z=0,cnt=0;const t=Math.round(b.t),bb=Math.round(b.b);for(let y=t;y<bb;y++){const r=y*W;for(let x=0;x<W;x++){const k=r+x;if(ink[k]&&!isH.has(lab[k])){cnt++;if(x<a)a=x;if(x>z)z=x}}}
b.x0=a;b.x1=z;b.ink=cnt;b.hd=HD.some(o=>cy(o)>=b.t&&cy(o)<b.b)}
const band=o=>{let bi=0,bd=1e9;B.forEach((b,i)=>{const dd=Math.abs(b.c-cy(o));if(dd<bd){bd=dd;bi=i}});return bi};
MK.forEach(o=>o.b=band(o));MK.sort((a,b)=>a.b-b.b||b.x0-a.x0);
// السور التي تبدأ في الصفحة بالترتيب، لكل إطار سورة
const starts=ay.map((x,i)=>x.a==1?i:-1).filter(i=>i>=0),hb=B.map((b,i)=>b.hd?i:-1).filter(i=>i>=0);
const skip=new Set(hb);hb.forEach((h,k)=>{const si=starts[k],s=si!=null?ay[si].s:0;if(s!==9&&s!==1&&B[h+1]&&!MK.some(o=>o.b===h+1))skip.add(h+1)});
const text=i=>B[i]&&!skip.has(i)&&B[i].ink>W*Pt*.004;const nextText=i=>{for(let k=i;k<B.length;k++)if(text(k))return k;return -1};
const R=[];
for(let i=0;i<ay.length;i++){const m=MK[i];let bs,xs;
const k=starts.indexOf(i);if(k>=0&&hb[k]!=null&&hb[k]<m.b){bs=nextText(hb[k]+1);xs=B[bs].x1}
else if(i==0){bs=nextText(0);xs=B[bs].x1}
else{const p=MK[i-1];bs=p.b;xs=p.x0-1;if(xs-B[bs].x0<W*.012){bs=nextText(bs+1);xs=B[bs].x1}}
if(bs<0||bs>m.b)return null;const rr=[];for(let b=bs;b<=m.b;b++){if(!text(b))continue;const L=b==m.b?m.x0:B[b].x0,Rx=b==bs?xs:B[b].x1;if(Rx-L>2)rr.push([L/W,B[b].t/H,(Rx+1)/W,B[b].b/H])}R.push(rr)}
return R}
function qmInit(p){const q=QR,im=$('#qimg');if(!q||!q.img||q.n!=p||!im||!im.complete||!im.naturalWidth||!q.ay.length)return;
const key=im.currentSrc||im.src;if(!(key in QMAP)){try{QMAP[key]=qmCalc(im,q.ay,p)}catch(e){QMAP[key]=null}}q.map=QMAP[key];qmDraw()}
function qmBox(){const im=$('#qimg'),b=$('#qbox');if(!im||!b||!im.naturalWidth)return null;const r=im.getBoundingClientRect(),br=b.getBoundingClientRect(),nr=im.naturalWidth/im.naturalHeight;let w=r.width,h=r.height;if(w/h>nr)w=h*nr;else h=w/nr;
const ox=r.left+(r.width-w)/2,oy=r.top+(r.height-h)/2;return{l:ox-br.left,t:oy-br.top,w,h,ox,oy}}
function qmDraw(){const q=QR,b=$('#qbox');if(!q||!q.img||!b)return;let o=$('#qmo');const M=q.map;if(!M){if(o)o.innerHTML='';return}const X=qmBox();if(!X)return;
if(!o){o=document.createElement('div');o.id='qmo';o.className='qmo';b.appendChild(o)}o.style.cssText=`left:${X.l}px;top:${X.t}px;width:${X.w}px;height:${X.h}px`;
const mk=(i,c)=>(M[i]||[]).map(([x0,y0,x1,y1])=>`<i class=${c} style="left:${x0*100}%;top:${y0*100}%;width:${(x1-x0)*100}%;height:${(y1-y0)*100}%"></i>`).join('');
let h='';if(q.pl>=0)h=mk(q.pl,'qmp');else if(q.sel){for(let i=q.sel[0];i<=q.sel[1];i++)h+=mk(i,'qms')}else if(q.from!=null)h=mk(q.from,'qms');o.innerHTML=h}
function qmHit(e){const q=QR;if(!q||!q.map)return -1;const X=qmBox();if(!X)return -1;const x=(e.clientX-X.ox)/X.w,y=(e.clientY-X.oy)/X.h;
for(let i=0;i<q.map.length;i++)for(const[x0,y0,x1,y1]of q.map[i])if(x>=x0-.01&&x<=x1+.01&&y>=y0&&y<=y1)return i;return -1}
// لمس آية في الصورة: تُعلَّم، وتظهر قائمة صغيرة (استمع من هنا / تفسير وإعراب). أثناء التلاوة ينتقل القارئ إليها فورًا.
function qmTap(i,e){const q=QR;if(!q)return;q.sel=null;q.from=i;qmMenu(0);if(q.pl>=0||q.ld){qStop();q.from=i;qPlay();return}qmDraw();qBar();
const x=q.ay[i],m=document.createElement('div');m.className='qmenu';m.id='qmenu';m.innerHTML=`<b>${QSUR[x.s-1][0]} • ${x.a}</b><button onclick="qmMenu(0);qPlay()">▶️ استمع من هنا</button><button onclick="qmMenu(0);tfOpen(${x.s},${x.a})">📚 تفسير وإعراب</button><button onclick="qmMenu(0);QR.from=null;qmDraw();qBar()">✕</button>`;
m.onclick=ev=>ev.stopPropagation();$('#qfs').appendChild(m);qGuard()}
function qmMenu(on){const m=$('#qmenu');if(m&&!on){m.remove();qGuard()}}
addEventListener('resize',()=>{try{qmDraw()}catch(e){}});
