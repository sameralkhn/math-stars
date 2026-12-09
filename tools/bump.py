#!/usr/bin/env python3
# رفع رقم الإصدار في كل الأماكن دفعة واحدة:  python3 tools_bump.py 2.45.1
import sys,re,json
v=sys.argv[1]
c=open('js/core.js').read();c=re.sub(r"const VER='[^']*'",f"const VER='{v}'",c,count=1);open('js/core.js','w').write(c)
h=open('index.html').read();h=re.sub(r'\?v=[0-9A-Za-z.]+"',f'?v={v}"',h);open('index.html','w').write(h)
files=re.findall(r'(?:src|href)="((?:js|games|data|css)/[^"?]+)\?v=',h)
s=open('sw.js').read();s=re.sub(r"const C='math-stars-[^']*'",f"const C='math-stars-{v}'",s,count=1)
s=re.sub(r"FILES=\[[^\]]*\]","FILES="+json.dumps(['./','index.html','firebase-config.js','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png']+files,ensure_ascii=False).replace(' ',''),s,count=1)
open('sw.js','w').write(s);print('VER',v,'files',len(files))
