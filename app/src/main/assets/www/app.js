'use strict';
const Q=new URLSearchParams(location.search),VERSION=Q.get('v')||'1.0.0',BUILD=Q.get('b')||'1';
const $=(s,e=document)=>e.querySelector(s);
const h=(t,a={},...c)=>{const e=document.createElement(t);for(const k in a){if(k==='class')e.className=a[k];else if(k.startsWith('on'))e.addEventListener(k.slice(2),a[k]);else if(k==='html')e.innerHTML=a[k];else e.setAttribute(k,a[k])}e.append(...c.flat().filter(x=>x!=null));return e};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const fsize=n=>n<1024?n+' B':n<1048576?(n/1024).toFixed(1)+' KB':(n/1048576).toFixed(1)+' MB';
const base=u=>String(u).split(/[?#]/)[0].split('/').pop();
const extOf=n=>(String(n||'').split('.').pop()||'').toLowerCase();
const P={doc:'M7 3h7l5 5v13H7zM14 3v5h5',code:'m9 8-4 4 4 4m6-8 4 4-4 4',br:'M9 4C7 4 7 5 7 7v2c0 1-1 3-2 3 1 0 2 2 2 3v2c0 2 0 3 2 3m6-16c2 0 2 1 2 3v2c0 1 1 3 2 3-1 0-2 2-2 3v2c0 2 0 3-2 3',img:'M4 5h16v14H4zm0 11 5-5 4 4 3-3 4 4M15 9h.01',vec:'M5 19 12 5l7 14zM5 19h14',zip:'M6 3h12v18H6zM12 3v4m0 2v2m0 2v2',tab:'M4 5h16v14H4zM4 10h16M4 15h16M10 5v14',mk:'m8 6-5 6 5 6m8-12 5 6-5 6M14 5l-4 14',term:'M4 5h16v14H4zm4 4 3 3-3 3m5 0h4',set:'M4 7h10M18 7h2M4 17h2M10 17h10M14 5v4M6 15v4',home:'M4 11 12 4l8 7v9h-5v-6H9v6H4z',grid:'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',layers:'m12 3 9 5-9 5-9-5zM3 13l9 5 9-5',full:'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5',exit:'M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5',ref:'M20 12a8 8 0 1 1-2.6-5.9M20 4v5h-5',plus:'M12 5v14M5 12h14',x:'M6 6l12 12M18 6 6 18',file:'M12 16V4m-5 5 5-5 5 5M5 20h14',back:'m15 5-7 7 7 7',copy:'M8 8h11v12H8zM5 16V4h11',warn:'M12 4 3 20h18zM12 10v4m0 3h.01',min:'M5 12h14',folder:'M3 6h6l2 2h10v11H3z'};
const ic=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${P[k]}"/></svg>`;
const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('on'),2400)};

/* ---------- settings ---------- */
const DEF={theme:'formatv',mode:'system',font:'system',small:120,large:440,cat:128,auto:true,wrap:false,lines:true,hl:true};
const S=Object.assign({},DEF,(()=>{try{return JSON.parse(localStorage.fv)}catch{return{}}})());
const save=()=>{try{localStorage.fv=JSON.stringify(S)}catch{}};
const THEMES={formatv:['Formatv','#FFF9EE','#EADBC8','#A1E2FF','#FF5A00','#2A2118'],linen:['Linen','#F6F1E7','#E2D9C6','#CFE0D8','#C8553D','#2B2A28'],harbor:['Harbor','#EEF3F6','#D6E0E8','#BFD7E6','#1F6F8B','#1B2A33'],apricot:['Apricot','#FDF1E6','#F1D9C3','#F8CDB4','#D9501F','#33201A'],moss:['Moss','#F1F3EA','#DDE3CF','#C9D8B0','#4D7C3A','#222A1B'],mulberry:['Mulberry','#F8EEF0','#EBD3D9','#F1C5D1','#A3294F','#2D1A20'],slate:['Slate','#F1F2F3','#DADDE0','#C5CBD3','#3F5E8C','#1D2127'],terracotta:['Terracotta','#FAF0E8','#EBCDB8','#E8B796','#B5472A','#2E1D15'],lagoon:['Lagoon','#EDF6F4','#CFE5E1','#B2DDD6','#0F766E','#142A28'],birch:['Birch','#F5F3EF','#E1DCD3','#D2D8D5','#5A6B63','#222222'],pine:['Pine','#EEF2EF','#D5DFD8','#BFD3C7','#2F6B4F','#17251E']};
const FONTS={system:['System','system-ui,-apple-system,"Segoe UI",Roboto,sans-serif'],humanist:['Humanist','Seravek,"Gill Sans",Candara,"Trebuchet MS",sans-serif'],rounded:['Rounded','ui-rounded,"SF Pro Rounded",Nunito,system-ui,sans-serif'],serif:['Serif','"Iowan Old Style",Georgia,"Times New Roman",serif'],compact:['Compact','"Roboto Condensed","Arial Narrow",system-ui,sans-serif']};
const mq=matchMedia('(prefers-color-scheme: dark)');
function apply(){const r=document.documentElement,t=THEMES[S.theme]||THEMES.formatv;
 ['bg','surface','card','cta','ink'].forEach((k,i)=>r.style.setProperty('--t-'+k,t[i+1]));
 r.dataset.mode=S.mode==='system'?(mq.matches?'dark':'light'):S.mode;
 r.style.setProperty('--font',(FONTS[S.font]||FONTS.system)[1]);
 r.style.setProperty('--small-h',S.small+'px');r.style.setProperty('--large-h',S.large+'px');r.style.setProperty('--cat',S.cat+'px')}
mq.addEventListener('change',apply);apply();

/* ---------- formats ---------- */
const F={html:['HTML','Web page','mk',['html','htm']],css:['CSS','Stylesheet','code',['css']],js:['JavaScript','Script','code',['js','mjs','cjs']],ts:['TypeScript','Script','code',['ts','tsx']],svg:['SVG','Vector graphic','vec',['svg']],xml:['XML','Markup','mk',['xml','xhtml','plist']],json:['JSON','Structured data','br',['json','geojson']],md:['Markdown','Documentation','doc',['md','markdown']],img:['Images','PNG, JPG, WebP, GIF','img',['png','jpg','jpeg','webp','gif','bmp','avif','ico','tif','tiff']],csv:['CSV','Table','tab',['csv','tsv']],yaml:['YAML','Config','br',['yaml','yml']],toml:['TOML','Config','br',['toml']],ini:['INI','Config','br',['ini','cfg','conf','properties']],txt:['Text','Plain text','doc',['txt','log']],py:['Python','Source','term',['py']],java:['Java','Source','term',['java']],kt:['Kotlin','Source','term',['kt','kts']],swift:['Swift','Source','term',['swift']],c:['C','Source','term',['c','h']],cpp:['C++','Source','term',['cpp','cc','hpp','cxx']],cs:['C#','Source','term',['cs']],php:['PHP','Source','term',['php']],sql:['SQL','Query','term',['sql']],sh:['Shell','Bash scripts','term',['sh','bash','zsh']],zip:['Archives','ZIP, TAR, GZ','zip',['zip','tar','gz','tgz']]};
const EXT={};for(const k in F)F[k][3].forEach(e=>EXT[e]=k);
const NOCODE=new Set(['html','svg','xml','json','md','img','csv','zip']);const isCode=f=>!NOCODE.has(f);
const UNS=new Set('pdf epub eps ai psd xcf cdr dxf dwg doc docx xls xlsx ppt pptx rtf 7z odt'.split(' '));
const VID=new Set(['mp4','webm','ogv','mov','m4v']),AUD=new Set(['mp3','wav','ogg','m4a','aac','flac']);
class FvErr extends Error{constructor(t,m){super(m);this.title=t}}

function detectText(t){t=t.trim();if(!t)return null;
 if(/^<svg[\s>]/i.test(t)||/^<\?xml[^>]*\?>\s*(<!--[\s\S]*?-->\s*|<!doctype[^>]*>\s*)*<svg[\s>]/i.test(t))return 'svg';
 if(/^<!doctype html|^<html[\s>]|<(body|head|div|script|style|p|h1|a)[\s>]/i.test(t))return 'html';
 if(/^<\?xml|^<[\w:.-]+[\s\S]*<\/[\w:.-]+>$|^<[\w:.-]+[^>]*\/>$/.test(t))return 'xml';
 if(/^[\[{]/.test(t)){try{JSON.parse(t);return 'json'}catch{}}
 if(/^#{1,6}\s\S|^\s*([-*]|\d+\.)\s\S[\s\S]*\n|\[[^\]]+\]\([^)]+\)|^```|^>\s|^\|.+\|\s*\n\s*\|?\s*:?-{3}/m.test(t)&&!/[;{]\s*$/m.test(t.split('\n')[0]))return 'md';
 if(/^\s*(@import|@media|[.#:\w][^{};]*\{[^{}]*:[^{}]*\})/m.test(t)&&!/\b(function|=>|const|let|var)\b/.test(t))return 'css';
 if(/\b(const|let|var|function|import|export|=>|console\.|require\()/.test(t))return 'js';
 if(/^\s*(def |import \w+|from \w+ import|class \w+.*:|print\()/m.test(t))return 'py';
 if(/^\s*(select|insert into|update|create table|delete from)\s/i.test(t))return 'sql';
 if(/^#!\/|^\s*(echo|sudo|apt|cd|export) /m.test(t))return 'sh';
 if(/^[\w.-]+:\s.*(\n[\w.-]+:\s.*)*$/.test(t)&&t.includes('\n'))return 'yaml';
 if(/^\[[\w.-]+\]\s*\n[\w.-]+\s*=/.test(t))return 'toml';
 return null}
async function txt(s){return s.text??=await s.blob.text()}
async function detect(s){
 if(s.blob){const ext=extOf(s.name);if(UNS.has(ext))return 'unsup:'+ext;
  const b=new Uint8Array(await s.blob.slice(0,8).arrayBuffer());
  if(b[0]==0x25&&b[1]==0x50&&b[2]==0x44)return 'unsup:pdf';
  if(b[0]==0x89&&b[1]==0x50||b[0]==0xFF&&b[1]==0xD8||b[0]==0x47&&b[1]==0x49)return 'img';
  if(b[0]==0x50&&b[1]==0x4B||b[0]==0x1f&&b[1]==0x8b)return 'zip';
  if(EXT[ext])return EXT[ext];if((s.blob.type||'').startsWith('image/'))return 'img';
  const t=await txt(s);if(t.includes('\0'))return null;return detectText(t)}
 return detectText(s.text||'')}

/* ---------- renderers ---------- */
const KW='abstract|as|async|await|break|case|catch|class|const|continue|def|default|do|else|elif|enum|export|extends|final|finally|for|from|fun|func|function|if|implements|import|in|interface|is|let|new|null|nil|None|True|False|true|false|override|package|private|protected|public|return|static|struct|super|switch|this|throw|try|typeof|val|var|void|while|with|yield|select|where|insert|into|update|delete|create|table|join|group|order|by|and|or|not|echo|fi|then|done|using|namespace|include|int|string|bool|float|double|char|long|lambda|pass|raise|except';
function hl(t,lang){if(!S.hl||t.length>3e5)return esc(t);
 const l=(lang||'').toLowerCase(),hash=/^(py|python|sh|bash|shell|yaml|yml|toml|ini|rb)$/.test(l),sql=l==='sql';
 const cm=hash?/#.*/:sql?/--.*|\/\*[\s\S]*?\*\//:/\/\/.*|\/\*[\s\S]*?\*\/|<!--[\s\S]*?-->/;
 const st=/"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`(?:\\.|[^`\\])*`/;
 const rx=new RegExp(`(${cm.source})|(${st.source})|\\b(${KW})\\b|\\b(0x[\\da-f]+|\\d+(?:\\.\\d+)?)\\b`,sql?'gi':'g');
 let o='',last=0,m;while((m=rx.exec(t))){if(!m[0]){rx.lastIndex++;continue}
  o+=esc(t.slice(last,m.index))+`<span class="${m[1]!=null?'c':m[2]!=null?'s':m[3]!=null?'kw':'n'}">${esc(m[0])}</span>`;last=rx.lastIndex}
 return o+esc(t.slice(last))}

function md(src){const L=src.replace(/\r\n?/g,'\n').split('\n');let o='',i=0;
 const okL=u=>/^(https?:|mailto:|#)/i.test(u),okI=u=>/^https?:/i.test(u);
 const inl=t=>{const st=[],keep=x=>'\u0000'+(st.push(x)-1)+'\u0000';
  t=t.replace(/<img\b[^>]*?src=["'](https?:\/\/[^"']+)["'][^>]*>/gi,(_,u)=>keep(`<img src="${esc(u)}" alt="" loading="lazy">`)).replace(/<br\s*\/?>/gi,()=>keep('<br>'));
  t=esc(t).replace(/`([^`]+)`/g,(_,c)=>keep(`<code>${c}</code>`));
  t=t.replace(/!\[([^\]]*)\]\(([^)\s]+)(?:\s+&quot;[^&]*&quot;)?\)/g,(_,a,u)=>okI(u)?keep(`<img src="${u}" alt="${a}" loading="lazy">`):a)
   .replace(/\[([^\]]+)\]\(([^)\s]+)(?:\s+&quot;[^&]*&quot;)?\)/g,(_,a,u)=>okL(u)?keep(`<a href="${u}" target="_blank" rel="noopener noreferrer">${a}</a>`):a)
   .replace(/\*\*([^*]+)\*\*|__([^_]+)__/g,(_,a,b)=>`<b>${a||b}</b>`).replace(/(^|[^*])\*([^*\s][^*]*)\*/g,'$1<i>$2</i>').replace(/~~([^~]+)~~/g,'<s>$1</s>');
  return t.replace(/\u0000(\d+)\u0000/g,(_,n)=>st[n])};
 const LI=/^(\s*)([-*+]|\d+[.)])\s+(.*)/;
 while(i<L.length){const l=L[i];let m;
  if((m=l.match(/^\s*(```|~~~)\s*([\w+-]*)/))){const c=[];i++;while(i<L.length&&!L[i].trim().startsWith(m[1]))c.push(L[i++]);i++;o+=`<pre><code>${hl(c.join('\n'),m[2])}</code></pre>`;continue}
  if((m=l.match(/^(#{1,6})\s+(.*?)\s*#*\s*$/))){o+=`<h${m[1].length}>${inl(m[2])}</h${m[1].length}>`;i++;continue}
  if(/^\s*([-*_])(\s*\1){2,}\s*$/.test(l)){o+='<hr>';i++;continue}
  if(/^\s*>/.test(l)){const q=[];while(i<L.length&&/^\s*>/.test(L[i]))q.push(L[i++].replace(/^\s*>\s?/,''));o+=`<blockquote>${md(q.join('\n'))}</blockquote>`;continue}
  if(/^\s*\|.*\|\s*$/.test(l)&&/^\s*\|?\s*:?-+:?\s*(\|\s*:?-+:?\s*)*\|?\s*$/.test(L[i+1]||'')){
   const cells=r=>r.trim().replace(/^\||\|$/g,'').split('|').map(c=>c.trim());const hd=cells(l);i+=2;let rows='';
   while(i<L.length&&L[i].trim()&&L[i].includes('|'))rows+='<tr>'+cells(L[i++]).map(c=>`<td>${inl(c)}</td>`).join('')+'</tr>';
   o+=`<div class="tw"><table><thead><tr>${hd.map(c=>`<th>${inl(c)}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table></div>`;continue}
  if((m=l.match(LI))){const bs=m[1].length,ord=/\d/.test(m[2]),items=[];
   while(i<L.length){const x=L[i].match(LI);
    if(x&&x[1].length===bs){items.push({t:x[3],sub:[]});i++}
    else if(items.length&&L[i].trim()&&L[i].match(/^\s*/)[0].length>bs){items.at(-1).sub.push(L[i].replace(new RegExp('^\\s{0,'+(bs+2)+'}'),''));i++}
    else break}
   o+=`<${ord?'ol':'ul'}>`+items.map(x=>{let t=x.t,cb='';const k=t.match(/^\[( |x|X)\]\s+/);if(k){cb=`<input type="checkbox" disabled ${k[1]!==' '?'checked':''}> `;t=t.slice(k[0].length)}return `<li>${cb}${inl(t)}${x.sub.length?md(x.sub.join('\n')):''}</li>`}).join('')+`</${ord?'ol':'ul'}>`;continue}
  if(!l.trim()){i++;continue}
  const p=[];while(i<L.length&&L[i].trim()&&!/^\s*(```|~~~|#{1,6}\s|>|([-*+]|\d+[.)])\s)/.test(L[i]))p.push(L[i++]);
  if(!p.length)p.push(L[i++]);o+=`<p>${p.map(inl).join(' ')}</p>`}
 return o}

function imageView(host,url,info){return new Promise((res,rej)=>{
 const im=h('img',{alt:'Preview',draggable:'false'});let fit=true,z=1;
 const set=()=>{im.style.width=fit?'':im.naturalWidth*z+'px';im.classList.toggle('fit',fit)};
 const zoom=f=>{if(fit){z=im.clientWidth/(im.naturalWidth||1);fit=false}z=Math.min(Math.max(z*f,.05),16);set()};
 const lab=h('span',{class:'meta'});
 const bar=h('div',{class:'zbar'},h('button',{class:'ib sm','aria-label':'Zoom in',onclick:()=>zoom(1.3),html:ic('plus')}),h('button',{class:'ib sm','aria-label':'Zoom out',onclick:()=>zoom(1/1.3),html:ic('min')}),h('button',{class:'chip',onclick:()=>{fit=true;set()}},'Fit'),lab);
 im.onload=()=>{lab.textContent=`${im.naturalWidth||'?'} × ${im.naturalHeight||'?'}${info?' · '+info:''}`;im.classList.add('fit');host.append(h('div',{class:'imgw'},im),bar);res()};
 im.onerror=()=>rej(new FvErr('No preview',navigator.onLine?'No previewable image found at this URL.':"You're offline. Remote content needs an internet connection."));
 im.src=url})}
function tree(v,key,d){const kv=key!=null?`<span class="k">${esc(typeof key==='number'?key:JSON.stringify(key))}</span>: `:'';
 if(v&&typeof v==='object'){const a=Array.isArray(v),ks=Object.keys(v),det=h('details',d<2?{open:''}:{}),sm=h('summary',{html:kv+(a?`[ ${ks.length} ]`:`{ ${ks.length} }`)});det.append(sm);
  const fill=()=>{if(det.dataset.f)return;det.dataset.f=1;ks.slice(0,2000).forEach(k=>det.append(tree(v[k],a?+k:k,d+1)))};
  if(d<2)fill();else det.addEventListener('toggle',fill);return det}
 const t=v===null?['null','null']:[typeof v,JSON.stringify(v)];
 return h('div',{class:'leaf',html:`${kv}<span class="${t[0]==='string'?'s':t[0]==='number'?'n':'kw'}">${esc(t[1])}</span>`})}
function xtree(n,d){if(n.nodeType===3){const t=n.textContent.trim();return t?h('div',{class:'leaf',html:esc(t)}):null}
 if(n.nodeType===8)return h('div',{class:'leaf c',html:`&lt;!--${esc(n.textContent)}--&gt;`});if(n.nodeType!==1)return null;
 const at=[...n.attributes].map(a=>` <span class="k">${esc(a.name)}</span>=<span class="s">"${esc(a.value)}"</span>`).join(''),kids=[...n.childNodes].map(c=>xtree(c,d+1)).filter(Boolean);
 const tag=`<span class="tg">${esc(n.nodeName)}</span>`;
 if(!kids.length)return h('div',{class:'leaf',html:`&lt;${tag}${at}/&gt;`});
 if(kids.length===1&&n.childNodes.length===1&&n.firstChild.nodeType===3)return h('div',{class:'leaf',html:`&lt;${tag}${at}&gt;${esc(n.textContent.trim())}&lt;/${tag}&gt;`});
 const det=h('details',d<3?{open:''}:{}),sm=h('summary',{html:`&lt;${tag}${at}&gt;`});det.append(sm,...kids);return det}
function csv(t,d){const rows=[];let r=[],c='',q=false;for(let i=0;i<t.length&&rows.length<5001;i++){const x=t[i];
 if(q){if(x==='"'){if(t[i+1]==='"'){c+='"';i++}else q=false}else c+=x}else if(x==='"')q=true;else if(x===d){r.push(c);c=''}else if(x==='\n'){r.push(c.replace(/\r$/,''));rows.push(r);r=[];c=''}else c+=x}
 if(c||r.length){r.push(c);rows.push(r)}return rows}
async function inflate(u8,m){if(m===0)return u8;return new Uint8Array(await new Response(new Blob([u8]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer())}
function tarEntries(u,name){const td=new TextDecoder(),out=[];
 if(td.decode(u.subarray(257,262))!=='ustar')return [{name:name.replace(/\.gz$/i,'')||'file',size:u.length,get:async()=>u}];
 let p=0;while(p+512<=u.length){const n=td.decode(u.subarray(p,p+100)).replace(/\0[\s\S]*$/,'');if(!n)break;
  const sz=parseInt(td.decode(u.subarray(p+124,p+135)).replace(/\0/g,'').trim()||'0',8),ty=String.fromCharCode(u[p+156]);p+=512;const s0=p;
  if(ty==='0'||ty==='\0'||ty==='5')out.push({name:n,size:sz,dir:ty==='5'||n.endsWith('/'),get:async()=>u.subarray(s0,s0+sz)});p+=Math.ceil(sz/512)*512}
 return out}
async function entriesOf(s){const buf=new Uint8Array(await s.blob.arrayBuffer());
 if(buf[0]===0x1f&&buf[1]===0x8b)return tarEntries(new Uint8Array(await new Response(new Blob([buf]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()),s.name||'file.gz');
 if(buf[0]!==0x50||buf[1]!==0x4B)return tarEntries(buf,s.name||'file');
 const dv=new DataView(buf.buffer,buf.byteOffset,buf.byteLength),td=new TextDecoder();let e=buf.length-22;while(e>=0&&dv.getUint32(e,true)!==0x06054b50)e--;
 if(e<0)throw new FvErr('Invalid archive','The content could not be interpreted as a supported format.');
 let p=dv.getUint32(e+16,true);const n=dv.getUint16(e+10,true),out=[];
 for(let k=0;k<n&&dv.getUint32(p,true)===0x02014b50;k++){const meth=dv.getUint16(p+10,true),cs=dv.getUint32(p+20,true),sz=dv.getUint32(p+24,true),nl=dv.getUint16(p+28,true),ml=dv.getUint16(p+30,true),cl=dv.getUint16(p+32,true),lho=dv.getUint32(p+42,true),name=td.decode(buf.subarray(p+46,p+46+nl));
  out.push({name,size:sz,dir:name.endsWith('/'),get:async()=>{const st=lho+30+dv.getUint16(lho+26,true)+dv.getUint16(lho+28,true);return inflate(buf.subarray(st,st+cs),meth)}});p+=46+nl+ml+cl}
 return out}

const R={
 async img(host,s){return imageView(host,s.url||URL.createObjectURL(s.blob),s.blob?fsize(s.blob.size)+' · '+(s.blob.type||extOf(s.name)):'')},
 async svg(host,s){const t=await txt(s),d=new DOMParser().parseFromString(t,'image/svg+xml');
  if(d.querySelector('parsererror')||d.documentElement.nodeName.toLowerCase()!=='svg')throw new FvErr('Invalid content','The content could not be interpreted as a supported format.');
  return imageView(host,URL.createObjectURL(new Blob([t],{type:'image/svg+xml'})),'SVG · vector')},
 async html(host,s){host.append(h('iframe',{class:'frame',title:'HTML preview',sandbox:'allow-scripts allow-forms allow-modals allow-popups',srcdoc:await txt(s)}))},
 async md(host,s){host.append(h('article',{class:'md',html:md(await txt(s))}))},
 async json(host,s){let v;try{v=JSON.parse(await txt(s))}catch{throw new FvErr('Invalid content','The content could not be interpreted as a supported format.')}host.append(h('div',{class:'tree'},tree(v,null,0)))},
 async xml(host,s){const d=new DOMParser().parseFromString(await txt(s),'application/xml');if(d.querySelector('parsererror'))throw new FvErr('Invalid content','The content could not be interpreted as a supported format.');host.append(h('div',{class:'tree'},xtree(d.documentElement,0)))},
 async csv(host,s){const t=await txt(s),r=csv(t,extOf(s.name)==='tsv'||(t.split('\n')[0].match(/\t/g)||[]).length>(t.split('\n')[0].match(/,/g)||[]).length?'\t':',');if(!r.length)throw new FvErr('Invalid content','The content could not be interpreted as a supported format.');
  host.append(h('div',{class:'tw',html:`<table><thead><tr>${r[0].map(c=>`<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${r.slice(1,1001).map(x=>'<tr>'+x.map(c=>`<td>${esc(c)}</td>`).join('')+'</tr>').join('')}</tbody></table>`}),r.length>1001?h('p',{class:'meta',style:'padding:8px 14px'},'Showing the first 1,000 rows.'):null)},
 async code(host,s,fmt){const t=await txt(s),w=h('div',{class:'codew'+(S.wrap?' wrap':'')});
  if(S.lines&&!S.wrap)w.append(h('pre',{class:'ln',html:t.split('\n').map((_,i)=>i+1).join('\n')}));
  w.append(h('pre',{style:'flex:1;min-width:0'},h('code',{html:hl(t,fmt)})),h('button',{class:'ib sm cp','aria-label':'Copy',onclick:async()=>{try{await navigator.clipboard.writeText(t);toast('Copied')}catch{toast('Copy not available')}},html:ic('copy')}));host.append(w)},
 async zip(host,s,fmt){const es=await entriesOf(s);if(!es.length)throw new FvErr('Empty archive','This archive has no files.');
  const files=es.filter(e=>!e.dir);es.sort((a,b)=>a.name.localeCompare(b.name));
  const open=async e=>{const sub={blob:new Blob([await e.get()]),name:base(e.name)};host.replaceChildren(h('div',{class:'crumb'},h('button',{class:'chip',onclick:()=>{host.replaceChildren();R.zip(host,s,fmt)},html:ic('back')+'Archive'}),h('span',{class:'meta'},e.name)));
   const b=h('div');host.append(b);try{await draw(b,await detect(sub),sub)}catch(x){b.append(errView(x,()=>open(e)))}};
  const list=h('div',{class:'arc'},h('div',{class:'meta',style:'padding:4px 10px'},`${files.length} files · ${fsize(files.reduce((a,e)=>a+e.size,0))}`));let dir=null;
  es.slice(0,5000).forEach(e=>{if(e.dir)return;const i=e.name.lastIndexOf('/'),d=i<0?'':e.name.slice(0,i+1);
   if(d!==dir){dir=d;if(d)list.append(h('div',{class:'d',html:ic('folder')+' '+esc(d)}))}
   list.append(h('button',{class:'r',onclick:()=>open(e).catch(x=>toast('Could not open this file'))},h('span',{},base(e.name)),h('span',{class:'meta'},extOf(e.name).toUpperCase()),h('span',{class:'meta'},fsize(e.size))))});
  host.append(list)}};
async function drawUrl(host,u,fixed){let url=u.trim();
 const g=url.match(/^https?:\/\/github\.com\/([^/]+)\/([^/]+)\/blob\/(.+)$/);if(g)url=`https://raw.githubusercontent.com/${g[1]}/${g[2]}/${g[3]}`;
 let ext='';try{ext=extOf(new URL(url).pathname)}catch{throw new FvErr("We couldn't load this URL.",'The address does not look valid.')}
 const k=VID.has(ext)?'video':AUD.has(ext)?'audio':null;
 if(k){const m=h(k,{src:url,controls:'',playsinline:'',preload:'metadata'});m.onerror=()=>host.replaceChildren(errView(new FvErr("We couldn't load this URL.",'The media could not be played.')));host.append(h('div',{class:'media'},m));return k==='video'?'Video':'Audio'}
 if(EXT[ext]==='img'||EXT[ext]==='svg'||fixed==='img'||fixed==='svg'){await imageView(host,url,'Remote');return EXT[ext]==='svg'?'SVG':'Image'}
 if(!EXT[ext]||fixed){try{await new Promise((ok,no)=>{const i=new Image,t=setTimeout(no,6000);i.onload=()=>{clearTimeout(t);ok()};i.onerror=()=>{clearTimeout(t);no()};i.src=url});await imageView(host,url,'Remote');return 'Image'}catch{}}
 let r;try{r=await fetch(url)}catch{throw new FvErr(navigator.onLine?"We couldn't load this URL.":"You're offline",navigator.onLine?"This resource doesn't contain a previewable format, or the server doesn't allow Formatv to read it.":'Remote content needs an internet connection.')}
 if(!r.ok)throw new FvErr("We couldn't load this URL.",`The server responded with status ${r.status}.`);
 const blob=await r.blob(),sub={blob,name:base(url)};let fmt=fixed||EXT[ext]||await detect(sub);
 if(!fmt)throw new FvErr('No preview',"This resource doesn't contain a previewable format.");
 await draw(host,fmt,sub);return F[fmt]?.[0]||'Remote'}
async function draw(host,fmt,s,fixed){
 if(s.url)return drawUrl(host,s.url,fixed);
 if(!fmt)throw new FvErr('Unknown format','The content could not be interpreted as a supported format.');
 if(fmt.startsWith('unsup:'))throw new FvErr('Unsupported format',`${fmt.slice(6).toUpperCase()} files are recognized, but Formatv ${VERSION} can't render them yet.`);
 await (isCode(fmt)?R.code:R[fmt])(host,s,fmt);return F[fmt][0]}
const errView=(e,retry)=>{const known=e instanceof FvErr;return h('div',{class:'state'},h('div',{class:'tile',html:ic('warn')}),h('b',{},known?e.title:'Unsupported format'),h('p',{},known?e.message:"This file type isn't currently supported by Formatv."),retry?h('button',{class:'ghost',onclick:retry},'Try again'):null)};
const emptyView=()=>h('div',{class:'state'},h('div',{class:'tile',html:ic('doc')}),h('b',{},'Nothing to preview yet'),h('p',{},'Paste content or open a file to get started.'));

/* ---------- shared UI ---------- */
function toggleFs(box,force){const on=force??!box.classList.contains('fs');box.classList.toggle('fs',on);document.body.classList.toggle('hasfs',on);const b=box.querySelector('.ib');b.innerHTML=ic(on?'exit':'full');b.setAttribute('aria-label',on?'Exit fullscreen':'Fullscreen')}
function pvBox(onRefresh){const body=h('div',{class:'pvb'}),badge=h('span',{class:'badge',hidden:''}),box=h('div',{class:'box large pv'});
 const fs=h('button',{class:'ib','aria-label':'Fullscreen',onclick:()=>toggleFs(box),html:ic('full')});
 const rf=h('button',{class:'ib','aria-label':'Refresh preview',html:ic('ref'),onclick:()=>{rf.classList.add('spin');setTimeout(()=>rf.classList.remove('spin'),520);onRefresh()}});
 box.append(h('div',{class:'pvh'},fs,badge,rf),body);return{box,body,badge}}
function viewer(fixed){
 const st={src:null},root=h('div',{class:'wrap'});let tok=0,tm;
 const ta=h('textarea',{placeholder:fixed?`Paste ${F[fixed][0]} content or a URL…`:'Paste code, markup or a URL. Formatv detects the format.',spellcheck:'false',autocapitalize:'off','aria-label':'Paste content'});
 const fi=h('input',{type:'file',hidden:'',accept:fixed?F[fixed][3].map(e=>'.'+e).join(',')+(fixed==='img'?',image/*':''):''});
 const chip=h('div',{class:'fchip',hidden:''}),clr=h('button',{class:'ib sm','aria-label':'Clear',hidden:'',html:ic('x'),onclick:()=>setSrc(null)});
 const go2=h('button',{class:'ghost',hidden:'',onclick:()=>run()},'Preview'),open=h('button',{class:'cta',onclick:()=>fi.click(),html:ic('file')+'Open file'});
 const pv=pvBox(()=>run());
 root.append(h('div',{class:'box small inbox'},ta,chip,h('div',{class:'acts'},clr,go2,open)),pv.box,fi);
 function setSrc(src){st.src=src;ta.value=src?.text??src?.url??'';chip.hidden=!src?.blob;if(src?.blob)chip.textContent=`${src.name} · ${fsize(src.blob.size)}`;clr.hidden=!src;go2.hidden=S.auto;if(S.auto||!src)run()}
 const setFile=f=>setSrc({blob:f,name:f.name}),paste=t=>setSrc(/^https?:\/\/\S+$/i.test(t.trim())?{url:t.trim()}:{text:t});
 ta.oninput=()=>{const v=ta.value;st.src=v.trim()?(/^https?:\/\/\S+$/i.test(v.trim())?{url:v.trim()}:{text:v}):null;chip.hidden=true;clr.hidden=!v;go2.hidden=S.auto;clearTimeout(tm);if(S.auto||!st.src)tm=setTimeout(run,220)};
 ta.onpaste=e=>{const f=e.clipboardData?.files?.[0];if(f){e.preventDefault();setFile(f)}};
 fi.onchange=()=>{if(fi.files[0])setFile(fi.files[0]);fi.value=''};
 const swap=n=>pv.body.replaceChildren(n);
 async function run(){const t=++tok;pv.badge.hidden=true;const s=st.src;if(!s){swap(emptyView());return}
  swap(h('div',{class:'state'},h('div',{class:'dots'})));
  try{let fmt=fixed;if(!s.url){const d=await detect(s);
    if(fixed){const e=s.blob&&EXT[extOf(s.name)];if(e&&e!==fixed&&!(['img','svg'].includes(e)&&['img','svg'].includes(fixed)))throw new FvErr('Wrong file type',`This looks like a ${F[e][0]} file, but this viewer expects ${F[fixed][0]}.`)}else fmt=d}
   const host=h('div',{class:'out'}),name=await draw(host,fmt,s,fixed);if(t!==tok)return;swap(host);
   if(!fixed&&name){pv.badge.textContent='Detected: '+name;pv.badge.hidden=false}}
  catch(e){if(t===tok)swap(errView(e,run))}}
 swap(emptyView());return{el:root,run,setFile,paste,st}}

/* ---------- pages ---------- */
let page='home';const PAGES=['home','cat','group','set'];
function go(p){page=p;PAGES.forEach(x=>{$('#p-'+x).classList.toggle('on',x===p);$(`nav [data-p=${x}]`).classList.toggle('on',x===p)})}
$('nav').innerHTML=`<div class="glass grp">${[['home','Home','home'],['cat','Category','grid'],['group','Group','layers']].map(([k,l,i])=>`<button data-p="${k}" aria-label="${l}">${ic(i)}<span>${l}</span></button>`).join('')}</div><div class="glass grp"><button data-p="set" aria-label="Settings">${ic('set')}<span>Settings</span></button></div>`;
document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>go(b.dataset.p));
const head=(t,s)=>[h('h1',{},t),h('p',{class:'sub'},s)];

const homeV=viewer(null);$('#p-home').append(h('div',{class:'wrap'},...head('Open. Preview. Understand.','Paste something or open a file.')) ,homeV.el);

let catCur=null;const catCache={};
(()=>{const root=$('#p-cat'),grid=h('div',{class:'wrap wide'},...head('Categories','Pick a format for a dedicated viewer.'),h('div',{class:'grid'},...Object.entries(F).map(([id,f])=>h('button',{class:'card cat',onclick:()=>openCat(id)},h('div',{class:'tile',html:ic(f[2])}),h('b',{},f[0]),h('span',{},f[1])))));
 const vw=h('div',{hidden:''});root.append(grid,vw);
 window.openCat=id=>{catCur=catCache[id]??=viewer(id);catCur.id=id;vw.replaceChildren(h('div',{class:'wrap',style:'margin-bottom:14px'},h('div',{class:'bar'},h('button',{class:'chip',onclick:closeCat,html:ic('back')+'Categories'}),h('b',{},F[id][0]+' viewer'))),catCur.el);grid.hidden=true;vw.hidden=false;root.scrollTop=0};
 window.closeCat=()=>{catCur=null;vw.hidden=true;grid.hidden=false}})();

/* group */
const ROLES={html:['HTML','mk','.html,.htm'],css:['CSS','code','.css'],js:['JavaScript','code','.js,.mjs'],svg:['SVG','vec','.svg'],json:['JSON','br','.json'],img:['Image','img','image/*'],txt:['Text','doc','.txt,.csv,.md']};
const roleOf=n=>{const e=EXT[extOf(n)];return e==='js'||e==='css'||e==='html'||e==='svg'||e==='json'||e==='img'?e:e==='txt'||e==='csv'||e==='md'?'txt':null};
const dataUrl=f=>new Promise(r=>{const x=new FileReader;x.onload=()=>r(x.result);x.readAsDataURL(f)});
let addGroupFile;
(()=>{const root=$('#p-group'),slots=[{role:'html'},{role:'css'},{role:'js'}];let gt=0;
 const list=h('div',{class:'wrap',style:'gap:10px'}),fi=h('input',{type:'file',hidden:''}),dlg=h('dialog',{},h('b',{},'Add category'),h('div',{class:'grid'},...Object.entries(ROLES).map(([k,r])=>h('button',{class:'card cat',onclick:()=>{dlg.close();slots.push({role:k});draw();pick(slots.at(-1))},},h('div',{class:'tile',html:ic(r[1])}),h('b',{},r[0])))));
 const pv=pvBox(()=>build());let target=null;
 function pick(s){target=s;fi.accept=ROLES[s.role][2];fi.click()}
 async function load(s,f){const e=EXT[extOf(f.name)];if(roleOf(f.name)!==s.role){toast(`That doesn't look like a ${ROLES[s.role][0]} file`);return}
  s.name=f.name;s.text=s.role==='img'?null:await f.text();s.data=(s.role==='img'||s.role==='svg')?await dataUrl(f):null;draw();build()}
 fi.onchange=()=>{if(fi.files[0]&&target)load(target,fi.files[0]);fi.value=''};
 function draw(){list.replaceChildren(...slots.map(s=>h('div',{class:'box small slot',tabindex:'0',role:'button',onclick:()=>pick(s),onkeydown:e=>{if(e.key==='Enter')pick(s)}},h('div',{class:'tile',html:ic(ROLES[s.role][1])}),h('div',{class:'t'},h('b',{},ROLES[s.role][0]),h('small',{},s.name||'Tap to choose a file')),h('button',{class:'ib sm','aria-label':'Remove',html:ic('x'),onclick:e=>{e.stopPropagation();slots.splice(slots.indexOf(s),1);draw();build()}}))),
  h('button',{class:'chip addcat',onclick:()=>dlg.showModal(),html:ic('plus')+'Add category'}))}
 addGroupFile=async f=>{const r=roleOf(f.name);if(!r)return toast("This file type isn't supported in Group");let s=slots.find(x=>x.role===r&&!x.name);if(!s){s={role:r};slots.push(s)}await load(s,f)};
 async function build(){const t=++gt,body=pv.body;
  const hs=slots.find(s=>s.role==='html'&&s.text!=null);if(!hs){body.replaceChildren(h('div',{class:'state'},h('div',{class:'tile',html:ic('layers')}),h('b',{},'Add an HTML file'),h('p',{},'Group combines an HTML file with its CSS, JavaScript and assets.')));return}
  const find=(n,r)=>slots.find(s=>s.name===base(n)&&(!r||s.role===r)),used=new Set();let html=hs.text;
  html=html.replace(/<link\b[^>]*href=["']([^"']+)["'][^>]*>/gi,(m,u)=>{const s=find(u,'css');if(s){used.add(s);return `<style>${s.text}</style>`}return m})
   .replace(/<script\b([^>]*?)\bsrc=["']([^"']+)["']([^>]*)>\s*<\/script>/gi,(m,a,u,b)=>{const s=find(u,'js');if(s){used.add(s);return `<script${a}${b}>${s.text.replace(/<\/script/gi,'<\\/script')}<\/script>`}return m})
   .replace(/(src|href)=["']([^"'#]+)["']/gi,(m,a,u)=>{const s=find(u);return s&&s.data?`${a}="${s.data}"`:m});
  const F2={};slots.forEach(s=>{if(['json','txt','svg'].includes(s.role)&&s.text!=null)F2[s.name]=s.text});
  const shim=`<script>(()=>{const F=${JSON.stringify(F2).replace(/</g,'\\u003c')},f=window.fetch;window.fetch=(u,o)=>{const k=String(u).split('?')[0].split('/').pop();return k in F?Promise.resolve(new Response(F[k])):f(u,o)}})()<\/script>`;
  const css=slots.filter(s=>s.role==='css'&&s.text!=null&&!used.has(s)).map(s=>`<style>${s.text}</style>`).join(''),js=slots.filter(s=>s.role==='js'&&s.text!=null&&!used.has(s)).map(s=>`<script>${s.text.replace(/<\/script/gi,'<\\/script')}<\/script>`).join('');
  html=/<head[^>]*>/i.test(html)?html.replace(/<head[^>]*>/i,m=>m+shim+css):shim+css+html;html=/<\/body>/i.test(html)?html.replace(/<\/body>/i,js+'</body>'):html+js;
  if(t!==gt)return;body.replaceChildren(h('iframe',{class:'frame',title:'Group preview',sandbox:'allow-scripts allow-forms allow-modals allow-popups',srcdoc:html}));pv.badge.textContent=`${slots.filter(s=>s.name).length} files`;pv.badge.hidden=false}
 root.append(h('div',{class:'wrap'},...head('Group','Combine HTML, CSS and JavaScript into one preview.')),h('div',{class:'wrap',style:'margin:14px auto'},list),h('div',{class:'wrap'},pv.box),fi,dlg);draw();build()})();

/* settings */
(()=>{const root=$('#p-set'),sec=(t,...c)=>h('div',{class:'sec'},h('h2',{},t),...c);
 const seg=(opts,key,fn)=>{const d=h('div',{class:'seg',role:'group'});opts.forEach(([v,l])=>d.append(h('button',{class:S[key]===v?'on':'',onclick:()=>{S[key]=v;save();apply();[...d.children].forEach(c=>c.classList.toggle('on',c===d.children[opts.findIndex(o=>o[0]===v)]));fn&&fn()}},l)));return d};
 const sw=(l,d,key)=>{const i=h('input',{type:'checkbox','aria-label':l});i.checked=S[key];i.onchange=()=>{S[key]=i.checked;save();homeV.run()};return h('div',{class:'row'},h('div',{},l,h('small',{},d)),h('label',{class:'sw'},i,h('i')))};
 const rng=(l,key,min,max,unit)=>{const o=h('span',{class:'meta'},S[key]+unit),i=h('input',{type:'range',min,max,step:4,value:S[key],'aria-label':l});i.oninput=()=>{S[key]=+i.value;o.textContent=i.value+unit;apply()};i.onchange=save;return h('div',{},h('div',{class:'row'},h('b',{},l),o),i)};
 const themes=h('div',{class:'themes'},...Object.entries(THEMES).map(([k,t])=>h('button',{class:'theme'+(S.theme===k?' on':''),onclick:()=>{S.theme=k;save();apply();[...themes.children].forEach(c=>c.classList.toggle('on',c===themes.children[Object.keys(THEMES).indexOf(k)]))}},h('div',{class:'sw3'},h('i',{style:`background:${t[1]}`}),h('i',{style:`background:${t[2]}`}),h('i',{style:`background:${t[3]}`}),h('i',{style:`background:${t[4]}`})),t[0])));
 const fonts=h('div',{class:'fonts'},...Object.entries(FONTS).map(([k,f])=>h('button',{class:S.font===k?'on':'',style:`font-family:${f[1]}`,onclick:()=>{S.font=k;save();apply();[...fonts.children].forEach(c=>c.classList.toggle('on',c===fonts.children[Object.keys(FONTS).indexOf(k)]))}},f[0])));
 const ua=navigator.userAgent.match(/Android [\d.]+/)?.[0]||navigator.platform||'Web';
 root.append(h('div',{class:'wrap'},...head('Settings','Make Formatv yours.'),
  sec('Appearance',seg([['system','System'],['light','Light'],['dark','Dark']],'mode'),themes,h('b',{},'App font'),fonts),
  sec('Customize boxes',rng('Small box size','small',72,240,'px'),h('div',{class:'box small inbox'},h('div',{class:'ph'},'Small box preview')),rng('Large box size','large',280,720,'px'),h('div',{class:'box large'},h('div',{class:'pvh'},h('span',{class:'ib',html:ic('full')}),h('span',{class:'ib',html:ic('ref')})),h('div',{class:'ph',style:'position:relative;flex:1'},'Large box preview'))),
  sec('Customize categories',rng('Category card size','cat',96,200,'px'),h('div',{class:'grid',style:'grid-template-columns:var(--cat)'},h('div',{class:'card cat'},h('div',{class:'tile',html:ic('mk')}),h('b',{},'HTML'),h('span',{},'Web page')))),
  sec('Preview',sw('Auto-preview on input','Render as soon as you paste or pick','auto'),sw('Wrap code lines','Wrap instead of scrolling sideways','wrap'),sw('Line numbers','Shown when wrapping is off','lines'),sw('Syntax highlighting','Colour code in viewers','hl')),
  sec('About',h('dl',{},h('dt',{},'Developer'),h('dd',{},'Akhil Rashed'),h('dt',{},'GitHub'),h('dd',{},h('a',{href:'https://github.com/akhil-rashed',target:'_blank',rel:'noopener'},'akhil-rashed')),h('dt',{},'Version'),h('dd',{},VERSION),h('dt',{},'Build'),h('dd',{},BUILD),h('dt',{},'Platform'),h('dd',{},ua),h('dt',{},'Libraries'),h('dd',{},'androidx.webkit (Apache-2.0)')),h('p',{class:'meta',style:'margin:0'},'Files are processed on your device. Only remote URLs you enter are fetched.')),
  h('div',{class:'sig',html:'<svg style="width:48px;height:48px" role="img" aria-label="Formatv"><use href="#mark"/></svg>'})))})();

/* integration */
const active=()=>page==='cat'&&catCur?catCur:homeV;
window.fvBack=()=>{const f=$('.pv.fs');if(f){toggleFs(f,false);return true}if(page==='cat'&&catCur){closeCat();return true}if(page!=='home'){go('home');return true}return false};
window.fvShared=o=>{go('home');if(o.text!=null)homeV.paste(o.text);else if(o.name)fetch('/shared/f').then(r=>r.blob()).then(b=>homeV.setFile(new File([b],o.name,{type:b.type}))).catch(()=>toast('Could not open the shared file'))};
addEventListener('dragover',e=>e.preventDefault());
addEventListener('drop',e=>{e.preventDefault();const f=e.dataTransfer?.files?.[0];if(!f)return;if(page==='group')addGroupFile(f);else if(page==='set')return;else active().setFile(f)});
setTimeout(()=>$('#pre')?.remove(),1550);
