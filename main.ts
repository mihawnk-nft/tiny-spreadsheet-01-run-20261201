import fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env,F=Math.floor;
const[E0,E1,E2,E3,E4,E5,E6]=['#VALUE!','#N/A','#REF!','#DIV/0!','#NUM!','#CIRC!','#NAME?'].map(e=>({e}));
const isE=v=>v&&typeof v=='object'&&v.e;
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>typeof v=='number'?v:v==null?0:isE(v)?v:typeof v=='boolean'?+v:(m=>m?m[2]?+m[1]/100:+m[1]:E0)(NR.exec(v));
const T=v=>typeof v=='string'?v:v==null?'':isE(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):''+ +v.toPrecision(15);
const B=v=>typeof v=='boolean'?v:isE(v)?v:v==null?false:typeof v=='number'?v!=0:/^true$/i.test(v)?true:/^false$/i.test(v)?false:E0;
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const J=(a,b)=>{a=a??(rk(b)?rk(b)==1?'':false:0);b=b??(rk(a)?rk(a)==1?'':false:0);const x=rk(a),y=rk(b);return x-y||(x==1?(a=a.toLowerCase(),b=b.toLowerCase(),(a>b)-(a<b)):a-b);};
const fn=x=>Number.isFinite(x)?x:E4;
const E9=Date.UTC(1899,11,30);
const TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const cc=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const rf=v=>{const[p,q]=v.replace(/\$/g,'').split(':'),[c,r]=cc(p);if(q==null)return['r',c,r];const[d,e]=cc(q);return['g',Math.min(c,d),Math.min(r,e),Math.max(c,d),Math.max(r,e)];};
let SN,RT;
function P(s){
SN=[];RT=[];
let t=[],m,a=0;TK.lastIndex=0;
while(a<s.length&&s.slice(a).trim()){TK.lastIndex=a;if(!(m=TK.exec(s)))throw 0;a=TK.lastIndex;
t.push(m[1]?['l',+m[1]]:m[2]?['l',m[2].slice(1,-1).replace(/""/g,'"')]:m[3]?rf(m[3]):m[4]?['w',m[4].toUpperCase()]:['o',m[5]]);}
let i=0;const w=()=>t[i]&&t[i][0]=='o',o=v=>w()&&t[i][1]==v;
const e=v=>{if(!o(v))throw 0;i++;};
const L=['=|<>|<|>|<=|>=','&','+-','*/','^'];
const lv=d=>{let a=d==4?j():lv(d+1);while(w()&&L[d].includes(t[i][1]))a=['b',t[i++][1],a,d==4?j():lv(d+1)];return a;};
const q=()=>{const n=t[i++];if('lrg'.includes(n[0])){if('rg'.includes(n[0]))(n[0]=='r'?SN:RT).push(n);return n;}if(n[0]=='w'){if(o('(')){i++;const a=[];for(;!o(')');a.push(lv(0)))if(a.length)i++;e(')');return['f',n[1],a];}if(n[1]=='TRUE'||n[1]=='FALSE')return['l',n[1]=='TRUE'];return['m',n[1]];}if(n[1]=='('){const x=lv(0);e(')');return x;}};
const u=()=>o('-')||o('+')?['n',t[i++][1],u()]:q();
const j=()=>{let a=u();for(;o('%');i++)a=['p',a];return a;};
return lv(0);
}
function K(x){
const M=new Map();
for(const L of x.split('\n')){
if(!L)continue;
const t=L.indexOf('\t'),f=L.slice(0,t),s=L.slice(t+1),[c,r]=cc(f),g=s[0]=='=';
const d={c,r,f:g,n:f};
if(g){d.a=P(s.slice(1));d.u=SN;d.w=RT;}
else d.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
M.set(r*32+c,d);}
const H=[...M.values()].filter(d=>d.f);
for(const f of H){const o=new Set();for(const n of f.u){const g=M.get(n[2]*32+n[1]);if(g&&g.f)o.add(g);}for(const n of f.w)for(const g of H)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])o.add(g);f.dp=[...o];}
const Y=new Set();
for(const f of H){const s=new Set([f]),t=[...f.dp];while(t.length){const v=t.pop();if(v==f){Y.add(f);break}if(!s.has(v)){s.add(v);t.push(...v.dp)}}}
const cl=(c,r)=>{const x=M.get(r*32+c);if(!x)return null;if(!x.f)return x.v;if(Y.has(x))return E5;return x.v==null?x.v=ev(x.a)??0:x.v;};
const cs=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(cl(c,r));return o;};
const rc=n=>n[0]=='g'?n.slice(1):n[0]=='r'?[n[1],n[2],n[1],n[2]]:null;
const ns=a=>{const o=[];for(const n of a){const q=rc(n);if(q){for(const v of cs(q)){if(isE(v))return v;if(typeof v=='number')o.push(v);}}else{const v=N(ev(n));if(isE(v))return v;o.push(v);}}return o;};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||isE(x)||rk(x)!=rk(v))continue;const o=J(x,v);if(t==0){if(o==0)return k;}else if(t==1?o<=0:o>=0)f=k;else break;}return f;};
const ac=(a,l,h)=>a.length<l||a.length>h;
const U=n=>(v=>isE(v)?v:Math.trunc(v))(N(ev(n)));
const sd=(a,l)=>{if(ac(a,1,2))return E0;const t=T(ev(a[0]));if(isE(t))return t;const n=a.length==2?U(a[1]):1;if(isE(n))return n;if(n<0)return E0;return l?t.slice(0,n):n==0?'':t.slice(-n);};
const pt=(a,k)=>{if(ac(a,1,1))return E0;let n=N(ev(a[0]));if(isE(n))return n;n=F(n);if(n<61||n>2958465)return E4;const d=new Date(E9+n*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k];};
const A2=(a,f)=>{const x=ns(a);return isE(x)?x:f(x);};
const FT={
SUM:a=>A2(a,x=>fn(x.reduce((s,v)=>s+v,0))),
AVERAGE:a=>A2(a,x=>x.length?fn(x.reduce((s,v)=>s+v,0)/x.length):E3),
MIN:a=>A2(a,x=>x.length?Math.min(...x):0),
MAX:a=>A2(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of cs(q))if(typeof v=='number')n++;}else{const v=ev(x);n+=typeof v=='number'||typeof v=='boolean'||typeof v=='string'&&!isE(N(v))?1:0;}}return n;},
IF:a=>{if(ac(a,2,3))return E0;const c=B(ev(a[0]));if(isE(c))return c;return c?ev(a[1]):a.length==3?ev(a[2]):false;},
VLOOKUP:a=>{if(ac(a,3,4))return E0;const v=ev(a[0]);if(isE(v))return v;if(v==null)return E1;const q=rc(a[1]);if(!q)return E0;const c=U(a[2]);if(isE(c))return c;const p=a.length==4?B(ev(a[3])):true;if(isE(p))return p;if(c<1)return E0;if(c>q[2]-q[0]+1)return E2;const k=lk(v,cs([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?E1:cl(q[0]+c-1,q[1]+k);},
INDEX:a=>{if(ac(a,2,3))return E0;const q=rc(a[0]);if(!q)return E0;let r=U(a[1]);if(isE(r))return r;let c=a.length==3?U(a[2]):1;if(isE(c))return c;if(a.length!=3&&q[1]==q[3]&&q[2]>q[0]){c=r;r=1;}if(r<1||c<1)return E0;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return E2;return cl(q[0]+c-1,q[1]+r-1);},
MATCH:a=>{if(ac(a,2,3))return E0;const v=ev(a[0]);if(isE(v))return v;if(v==null)return E1;const q=rc(a[1]);if(!q)return E0;let t=a.length==3?U(a[2]):1;if(isE(t))return t;t=Math.sign(t);if(q[1]!=q[3]&&q[0]!=q[2])return E1;const k=lk(v,cs(q),t);return k<0?E1:k+1;},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?cs(q):[ev(x)]){const t=T(v);if(isE(t))return t;s+=t;}}return s;},
LEFT:a=>sd(a,1),
RIGHT:a=>sd(a,0),
LEN:a=>{if(ac(a,1,1))return E0;const t=T(ev(a[0]));return isE(t)?t:t.length;},
DATE:a=>{if(ac(a,3,3))return E0;const p=a.map(U);for(const v of p)if(isE(v))return v;const[y,m,d]=p;if(y<1900||y>9999)return E4;const s=(Date.UTC(y,m-1,d)-E9)/864e5;return!(s>=61&&s<=2958465)?E4:s;},
YEAR:a=>pt(a,0),
MONTH:a=>pt(a,1),
DAY:a=>pt(a,2),
};
function ev(n){
switch(n[0]){
case'l':return n[1];
case'r':return cl(n[1],n[2]);
case'g':return E0;
case'm':return E6;
case'n':{const v=ev(n[2]);if(n[1]=='+')return v;const x=N(v);return isE(x)?x:-x||0;}
case'p':{const x=N(ev(n[1]));return isE(x)?x:x/100;}
case'f':return Object.hasOwn(FT,n[1])?FT[n[1]](n[2]):E6;
case'b':return bn(n[1],ev(n[2]),ev(n[3]));
}
}
function bn(op,a,b){
if(op=='&'){const s=T(a);if(isE(s))return s;const t=T(b);return isE(t)?t:s+t;}
if('<=>'.includes(op[0])){if(isE(a))return a;if(isE(b))return b;const o=J(a,b);return op=='='?o==0:op=='<>'?o!=0:op=='<'?o<0:op=='>'?o>0:op=='<='?o<=0:o>=0;}
const x=N(a);if(isE(x))return x;
const y=N(b);if(isE(y))return y;
if(op=='/')return y==0?E3:fn(x/y);
if(op=='^'){if(x==0&&y==0)return E4;if(x==0&&y<0)return E3;const p=Math.pow(x,y);return Number.isNaN(p)?E4:fn(p);}
return fn(op=='+'?x+y:op=='-'?x-y:x*y);
}
const fm=v=>isE(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):v==null?'0':String(v);
return H.map(x=>x.n+'\t'+fm(cl(x.c,x.r))+'\n').join('');
}
for(const id of fs.readdirSync(I).sort()){
const p=O+'/'+id;
fs.mkdirSync(p,{recursive:true});
fs.writeFileSync(p+'/values.txt',K(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')));
}
