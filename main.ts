import fs from'node:fs';
const K=v=>v&&v.e,N=x=>K(x)||isFinite(x)?x:U0;
const V0={e:'#VALUE!'},D0={e:'#DIV/0!'},R0={e:'#REF!'},N0={e:'#NAME?'},A0={e:'#N/A'},U0={e:'#NUM!'},C0={e:'#CIRC!'};
const X=/\s*(?:([\d.]+)|("[^"]*")|(\$?[A-Z]\$?[1-9]\d*(?::\$?[A-Z]\$?[1-9]\d*)?)|([A-Za-z_]\w*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const H=[0,s=>+s,s=>s.slice(1,-1),s=>s.replace(/\$/g,''),s=>s.toUpperCase(),s=>s];
function T(s){const o=[];let q=0;while(q<s.length){X.lastIndex=q;const m=X.exec(s);if(!m)break;q=X.lastIndex;let g=0;while(m[++g]==null);o.push([g,H[g](m[g])])}return o}
function P(s){const t=T(s);let i=0;const O=v=>t[i]&&t[i][0]==5&&t[i][1]==v;
const R=()=>{const x=t[i++];if(!x)throw 0;if(x[0]<3)return[0,x[1]];if(x[0]==3){const z=x[1].split(':');const a=[z[0].charCodeAt(0)-64,+z[0].slice(1)];if(z.length<2)return[1,...a,...a];const b=[z[1].charCodeAt(0)-64,+z[1].slice(1)];return[2,...a,...b]}if(x[0]==4){if(O('(')){i++;const g=[];if(!O(')')){g.push(G(0));while(O(',')){i++;g.push(G(0))}}if(!O(')'))throw 0;i++;;return[4,x[1],g]}if(x[1]=='TRUE'||x[1]=='FALSE')return[0,x[1]=='TRUE'];return[3,x[1]]}if(x[1]=='('){const z=G(0);if(!O(')'))throw 0;i++;;return z}throw 0};
const U=()=>{let a;if(O('-')||O('+')){const o=t[i++][1];a=[5,o,U()]}else a=R();while(O('%')){i++;a=[6,0,a]}return a};
const G=m=>{let a=U();while(t[i]&&t[i][0]==5){const o=t[i][1];let j='=<>&+-*/^'.indexOf(o);if(j<0&&o.length<2)break;const l=o.length>1?0:j<3?0:j>>1;if(l<m)break;i++;a=[7,o,a,G(l+1)]}return a};
const y=G(0);if(t[i])throw 0;return y}
const Cf=s=>s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:s!=''&&+s==+s?+s:s;
function Sh(cells){const at={};for(const z of cells){const f=z.content[0]=='=';at[z.r*32+z.c]={...z,f,a:f?P(z.content.slice(1)):null,v:f?undefined:Cf(z.content)}}
const fm=Object.values(at).filter(x=>x.f);
const Nm=(q,o)=>{if(q[0]==1){const g=at[q[2]*32+q[1]];if(g!=null&&g.f)o.push(g)}else if(q[0]==2){for(const g of fm)if(g.c>=q[1]&&g.c<=q[3]&&g.r>=q[2]&&g.r<=q[4])o.push(g)}else if(q[0]==7){Nm(q[2],o);Nm(q[3],o)}else if(q[0]==5||q[0]==6)Nm(q[2],o);else if(q[0]==4)for(const a of q[2])Nm(a,o)};
for(const f of fm){const o=[];Nm(f.a,o);f.d=o}
for(const f of fm){const s=new Set(),t=[...f.d];while(t.length){const w=t.pop();if(w==f){f.cc=1;break}if(s.has(w))continue;s.add(w);t.push(...w.d)}}
const vl=(c,r)=>{const x=at[r*32+c];if(x==null)return null;if(!x.f)return x.v;if(x.cc)return C0;if(x.v==null){const v=ev(x.a);x.v=v??0}return x.v};
const NR=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)\s*(%?)\s*$/i;
const tN=v=>typeof v=='number'?v:v==null?0:K(v)?v:typeof v=='boolean'?+v:((m)=>m==null?V0:m[2]?+m[1]/100:+m[1])(NR.exec(v));
const tT=v=>typeof v=='string'?v:v==null?'':K(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):''+ +v.toPrecision(15);
const tB=v=>typeof v=='boolean'?v:K(v)?v:v==null?false:typeof v=='number'?v!=0:({TRUE:true,FALSE:false})[v.toUpperCase()]??V0;
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const nz=(v,o)=>v==null?(typeof o=='number'?0:typeof o=='string'?'':false):v;
const or=(a,b)=>{a=nz(a,b);b=nz(b,a);const x=rk(a),y=rk(b);if(x!=y)return x<y?-1:1;if(x==1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0};
const rO=q=>q[0]>0&&q[0]<3?q.slice(1):null;
const cO=q=>{const o=[];const[a,b,c,d]=q;for(let r=b;r<=d;r++)for(let e=a;e<=c;e++)o.push(vl(e,r));return o};
const Nu=a=>{const o=[];for(const x of a){const q=rO(x);if(q!=null)for(const v of cO(q)){if(K(v))return v;if(v===+v)o.push(v)}else{const v=tN(ev(x));if(K(v))return v;o.push(v)}}return o};
const Lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(rk(x)!=rk(v))continue;const o=or(x,v);if(t==0){if(o==0)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f};
const Sd=(a,l)=>{const t=tT(ev(a[0]));if(K(t))return t;const q=a.length==2?ev(a[1]):1;return l?t.slice(0,q):t.slice(-q)};
const Pt=(a,k)=>{let q=tN(ev(a[0]));if(q<61||q>2958465)return U0;const d=new Date((q-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const Ag=(a,f,z)=>{const x=Nu(a);if(K(x))return x;let s=z;for(const v of x)s=f(s,v);return s};
const Fn={
SUM:a=>N(Ag(a,(s,v)=>s+v,0)),
AVERAGE:a=>{const x=Nu(a);return K(x)?x:!x.length?D0:N(Ag(a,(s,v)=>s+v,0)/x.length)},
MIN:a=>{const x=Ag(a,Math.min,1/0);return x==1/0?0:x},
MAX:a=>{const x=Ag(a,Math.max,-1/0);return x==-1/0?0:x},
COUNT:a=>{let n=0;for(const x of a){const q=rO(x);if(q!=null){n+=cO(q).filter(v=>v===+v).length;continue}const v=ev(x);n+=!K(v)&&v!=null&&(rk(v)!=1||!K(tN(v)))?1:0}return n},
IF:a=>{const c=tB(ev(a[0]));if(K(c))return c;return c?ev(a[1]):ev(a[2])},
VLOOKUP:a=>{const v=ev(a[0]);if(K(v))return v;const q=rO(a[1]);if(q==null)return V0;const c=ev(a[2]);const p=a.length==4?ev(a[3]):true;if(c<1)return V0;if(c>q[2]-q[0]+1)return R0;const k=Lk(v,cO([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?A0:vl(q[0]+c-1,q[1]+k)},
INDEX:a=>{const q=rO(a[0]);if(q==null)return V0;let r=tN(ev(a[1]));if(K(r))return r;let c=1;if(a.length==3)c=ev(a[2]);else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return V0;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return R0;return vl(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{const v=ev(a[0]);if(K(v))return v;const q=rO(a[1]);if(q==null)return V0;let t=1;if(a.length==3)t=ev(a[2]);const k=Lk(v,cO(q),Math.sign(t));return k<0?A0:k+1},
CONCAT:a=>{let s='';for(const x of a){const q=rO(x);for(const v of q!=null?cO(q):[ev(x)]){const t=tT(v);if(K(t))return t;s+=t}}return s},
LEFT:a=>Sd(a,true),
RIGHT:a=>Sd(a,false),
LEN:a=>{const t=tT(ev(a[0]));return K(t)?t:t.length},
DATE:a=>{const[y,m,d]=a.map(ev);if(y<1900||y>9999)return U0;const o=y*12+m-1,w=o/12|0,s=Date.UTC(w,o-w*12,1)/864e5+25569+d-1;if(s<61||s>2958465)return U0;return s},
YEAR:a=>Pt(a,0),
MONTH:a=>Pt(a,1),
DAY:a=>Pt(a,2)};
const bO=(o,a,b)=>{if(o=='&')return((s,t)=>K(s)?s:K(t)?t:s+t)(tT(a),tT(b));if('<>=<='.includes(o)){if(K(a))return a;if(K(b))return b;const q=or(a,b);return{'=':q==0,'<>':q!=0,'<':q<0,'>':q>0,'<=':q<=0,'>=':q>=0}[o]}const x=tN(a);if(K(x))return x;const y=tN(b);if(K(y))return y;return o=='+'?N(x+y):o=='-'?N(x-y):o=='*'?N(x*y):o=='/'?y==0?D0:N(x/y):x==0&&y==0?U0:x==0&&y<0?D0:(p=>p!=p?U0:N(p))(Math.pow(x,y))};
function ev(q){switch(q[0]){case 0:return q[1];case 1:return vl(q[1],q[2]);case 2:return V0;case 3:return N0;case 4:return(Fn[q[1]]||(()=>N0))(q[2]);case 5:{const v=ev(q[2]);if(q[1]=='+')return v;const x=tN(v);return K(x)?x:x&&-x}case 6:{const x=tN(ev(q[2]));return K(x)?x:x/100}case 7:return bO(q[1],ev(q[2]),ev(q[3]))}throw 0}
return r=>vl(r.charCodeAt(0)-64,+r.slice(1));
}
const fm=v=>K(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?'"'+v+'"':''+v;
const e=process.env,I=e.MAKEFUN_INPUT_DIR||'/input',O=e.MAKEFUN_OUTPUT_DIR||'/output';
for(const id of fs.readdirSync(I)){const t=fs.readFileSync(I+'/'+id+'/workbook.txt','utf8');const cs=[],fs2=[];for(const l of t.split('\n')){if(l=='')continue;const[r,ct]=l.split('\t');cs.push({c:r.charCodeAt(0)-64,r:+r.slice(1),content:ct});if(ct[0]=='=')fs2.push(r)}const v=Sh(cs);fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',fs2.map(x=>x+'\t'+fm(v(x))+'\n').join(''))}
