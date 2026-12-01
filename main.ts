import*as f from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',P=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const EC='#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ');
const E=n=>({e:n}),e=v=>v!==null&&typeof v=='object'&&v.e!=null;
const EP=Date.UTC(1899,11,30);
const c=s=>s[0]=="'"?s.slice(1):s=='TRUE'||s=='FALSE'?s=='TRUE':/^-?[\d.]+$/.test(s)?+s:s;
const RX=/\s*(?:"[^"]*"|[A-Z][1-9]\d{0,2}(?::[A-Z][1-9]\d{0,2})?|[A-Za-z]+|\d+\.?\d*|<>|<=|>=|[-+*/^&=<>%(),])/y;
function t(s){const o=[];let m;RX.lastIndex=0;while(m=RX.exec(s))o.push(m[0].trim());return o;}
const O=s=>({c:s.charCodeAt(0)-64,r:+s.slice(1)});
function S(cells){
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>typeof v=='number'?v:v===null?0:e(v)?v:typeof v=='boolean'?(v?1:0):(m=>m?m[2]=='%'?+m[1]/100:+m[1]:E(1))(NT.exec(v));
const T=v=>typeof v=='string'?v:v===null?'':e(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):''+(+v.toPrecision(15));
const B=v=>typeof v=='boolean'||e(v)?v:v===null?false:typeof v=='number'?v!==0:(u=>u=='TRUE'?true:u=='FALSE'?false:E(1))(v.toUpperCase());
const k=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const D=(a,b)=>{a??=[0,'',false][k(b)];b??=[0,'',false][k(a)];if(k(a)-k(b))return k(a)<k(b)?-1:1;if(k(a)==1)return(a=a.toLowerCase())<(b=b.toLowerCase())?-1:a>b?1:0;return a<b?-1:a>b?1:0;};
const C=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(u(c,r));return o;};
const M=a=>{const o=[];for(const x of a){const q=x.q;if(q){for(const v of C(q)){if(e(v))return v;if(typeof v=='number')o.push(v);}}else{const v=N(x());if(e(v))return v;o.push(v);}}return o;};
const L=(v,l,t)=>{let f=-1;for(const j in l){const x=l[j];if(x===null||e(x)||k(x)!==k(v))continue;const o=D(x,v);if(t===0){if(o===0)return+j;}else if(t===1?o<=0:o>=0)f=+j;else break;}return f;};
const F=x=>Number.isFinite(x)?x:E(5);
const H=(a,i)=>{const v=N(a[i]());return e(v)?v:Math.trunc(v);};
const Z=(a,g)=>{const x=M(a);return e(x)?x:g(x);};
function d(a,l){const t=T(a[0]());if(e(t))return t;const n=a.length==2?H(a,1):1;if(e(n))return n;if(n<0)return E(1);return l?t.slice(0,n):n==0?'':t.slice(-n);}
function q(a,k){let n=N(a[0]());if(e(n))return n;n=Math.floor(n);if(n<61||n>2958465)return E(5);return new Date(EP+n*864e5)[['getUTCFullYear','getUTCMonth','getUTCDate'][k]]()+(k==1);}
const G={
SUM:a=>Z(a,x=>F(x.reduce((s,v)=>s+v,0))),
AVERAGE:a=>Z(a,x=>x.length?F(x.reduce((s,v)=>s+v,0)/x.length):E(0)),
MIN:a=>Z(a,x=>x.length?x.reduce((m,v)=>v<m?v:m):0),
MAX:a=>Z(a,x=>x.length?x.reduce((m,v)=>v>m?v:m):0),
COUNT:a=>{let n=0;for(const x of a){const q=x.q;for(const v of q?C(q):[x()])if(typeof v=='number')n++;else if(!q&&v!==null&&!e(N(v)))n++;}return n;},
IF:[2,3,a=>{const c=B(a[0]());if(e(c))return c;return c?a[1]():a.length==3?a[2]():false;}],
VLOOKUP:[3,4,a=>{const v=a[0]();if(e(v))return v;const q=a[1].q;if(!q)return E(1);const c=H(a,2);if(e(c))return c;const ap=a.length==4?B(a[3]()):true;if(e(ap))return ap;if(c<1)return E(1);if(c>q[2]-q[0]+1)return E(2);const j=L(v,C([q[0],q[1],q[0],q[3]]),ap?1:0);return j<0?E(4):u(q[0]+c-1,q[1]+j);}],
INDEX:[2,3,a=>{const q=a[0].q;if(!q)return E(1);let r=H(a,1);if(e(r))return r;let c=1;if(a.length==3){c=H(a,2);if(e(c))return c;}else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1;}if(r<1||c<1)return E(1);if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return E(2);return u(q[0]+c-1,q[1]+r-1);}],
MATCH:[2,3,a=>{const v=a[0]();if(e(v))return v;const q=a[1].q;if(!q)return E(1);let t=1;if(a.length==3){t=H(a,2);if(e(t))return t;t=Math.sign(t);}const j=L(v,C(q),t);return j<0?E(4):j+1;}],
CONCAT:a=>{let s='';for(const x of a){const q=x.q;for(const v of q?C(q):[x()]){const t=T(v);if(e(t))return t;s+=t;}}return s;},
LEFT:[1,2,a=>d(a,1)],RIGHT:[1,2,a=>d(a,0)],
LEN:[1,1,a=>{const t=T(a[0]());return e(t)?t:t.length;}],
DATE:[3,3,a=>{const p=[H(a,0),H(a,1),H(a,2)];for(const v of p)if(e(v))return v;if(p[0]<1900||p[0]>9999)return E(5);const s=(Date.UTC(p[0],p[1]-1,p[2])-EP)/864e5;return s>=61&&s<=2958465&&s==s?s:E(5);}],
YEAR:[1,1,a=>q(a,0)],MONTH:[1,1,a=>q(a,1)],DAY:[1,1,a=>q(a,2)]};
function b(op,a,c){if(op=='&'){const s=T(a),t=e(s)?s:T(c);return e(t)?t:s+t;}
if(op[0]=='='||op[0]=='<'||op[0]=='>'){if(e(a))return a;if(e(c))return c;const o=D(a,c);return op=='='?o==0:op=='<>'?o!=0:op=='<'?o<0:op=='>'?o>0:op=='<='?o<=0:o>=0;}
const x=N(a);if(e(x))return x;const y=N(c);if(e(y))return y;
if(op=='/')return y==0?E(0):F(x/y);if(op!='^')return F(op=='+'?x+y:op=='-'?x-y:x*y);
if(x==0&&y==0)return E(5);if(x==0&&y<0)return E(0);const p=Math.pow(x,y);return Number.isNaN(p)?E(5):F(p);}
const u=(c,r)=>{const x=at[r*32+c];if(x===undefined)return null;if(!x.a)return x.v;if(circ.has(x))return E(6);if(x.v===undefined&&(x.v=x.a())===null)x.v=0;return x.v;};
function p(src){src=src.replaceAll('$','');const ts=t(src);let i=0;const PN=[];
const io=v=>ts[i]===v;
const ex=v=>{if(!io(v))throw 0;i++;};
const bin=(nx,ops)=>()=>{let a=nx();while(ts[i]!==undefined&&ops.includes(ts[i])){const op=ts[i++];const l=a,r=nx();a=()=>b(op,l(),r());}return a;};
const prim=()=>{const y=ts[i++];if(y===undefined)throw 0;
if(/^\d/.test(y))return()=>+y;
if(y[0]=='"')return()=>y.slice(1,-1);
if(/\d/.test(y)){const w=y.split(':'),A=O(w[0]);if(w[1]===undefined){const g=()=>u(A.c,A.r);g.q=[A.c,A.r,A.c,A.r];PN.push(g.q);return g;}const B=O(w[1]),h=()=>E(1);return PN.push(h.q=[A.c,A.r,B.c,B.r]),h;}
if(y[0]>='A'){const Y=y.toUpperCase();if(io('(')){i++;const a=[];while(!io(')')){a.push(cmp());if(io(','))i++;}ex(')');return()=>{const g=G[Y];return g?g.length==3?(a.length<g[0]||a.length>g[1]?E(1):g[2](a)):g(a):E(3);};}
return()=>Y=='TRUE'||Y=='FALSE'?Y=='TRUE':E(3);}
const z=cmp();ex(')');return z;};
const un=()=>{let a;if(io('-')||io('+')){const op=ts[i++],b=un();a=()=>{const v=b(),x=N(v);return op=='+'?v:e(x)?x:x==0?0:-x;};}else a=prim();while(io('%')){i++;const l=a;a=()=>{const x=N(l());return e(x)?x:x/100;};}return a;};
let cmp=un;for(const o of['^','*/','+-','&','=<> < > <= >='])cmp=bin(cmp,o);
const y=cmp();if(ts[i]!==undefined)throw 0;y.N=PN;return y;}
const at=[];
for(const cl of cells){const m=cl.content[0]=='=';const a=m?p(cl.content.slice(1)):null;at[cl.r*32+cl.c]={...cl,a,v:m?undefined:c(cl.content)};}
const fs=at.filter(x=>x&&x.a);
for(const x of fs){x.d=[];for(const q of x.a.N)for(const g of fs)if(g.c>=q[0]&&g.c<=q[2]&&g.r>=q[1]&&g.r<=q[3])x.d.push(g);}
const circ=new Set();for(const v of fs){const seen=new Set(),st=[...v.d];let cc=false;while(st.length){const w=st.pop();if(w===v){cc=true;break;}if(seen.has(w))continue;seen.add(w);for(const z of w.d)st.push(z);}if(cc)circ.add(v);}
return fs.map(x=>x.ref+'\t'+V(u(x.c,x.r))+'\n').join('');}
const V=v=>e(v)?EC[v.e]:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?'"'+v+'"':v===null?'0':''+(v||0);
for(const id of f.readdirSync(I).sort()){const p=P+'/'+id;f.mkdirSync(p,{recursive:true});const cells=[];for(const ln of f.readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n')){if(ln){const z=ln.split('\t');cells.push({ref:z[0],...O(z[0]),content:z[1]});}}f.writeFileSync(p+'/values.txt',S(cells));}
