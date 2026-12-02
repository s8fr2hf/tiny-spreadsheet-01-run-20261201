import{readFileSync as A,readdirSync as B,mkdirSync as C,writeFileSync as D}from'node:fs';
const e=process.env,I=e.MAKEFUN_INPUT_DIR||'/input',O=e.MAKEFUN_OUTPUT_DIR||'/output',M=Math;
const E=c=>({e:c}),Q='#VALUE!',W='#DIV/0!',Z='#REF!',Y='#NAME?',X='#N/A',J='#NUM!';
const isE=v=>v&&v.e;
const RN=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/gy;
const EP=-2209161600000;
let NS,NR;
function T(s){const o=[];for(const m of s.matchAll(TR)){let k=1;while(m[k]==null)k++;const w=m[k];o.push([k,[+w,w.slice(1,-1).replaceAll('""','"'),w.replaceAll('$',''),w.toUpperCase(),w][k-1]]);}return o;}
const PR={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
function P(s){NS=[];NR=[];const t=T(s);let i=0;const O=v=>t[i]&&t[i][0]==5&&t[i][1]==v;
const Cc=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function R(){if(O('-')||O('+')){const o=t[i++][1];return['u',o,R()];}const x=t[i++];if(x[0]<3)return['l',x[1]];
if(x[0]==3){const p=x[1].split(':'),a=Cc(p[0]),b=p[1]?Cc(p[1]):a;const n=p[1]?['g',M.min(a[0],b[0]),M.min(a[1],b[1]),M.max(a[0],b[0]),M.max(a[1],b[1])]:['f',a[0],a[1],a[0],a[1]];(p[1]?NR:NS).push(n);return n;}
if(x[0]==4){if(O('(')){i++;const a=[];if(!O(')')){a.push(E(0));while(O(',')){i++;a.push(E(0));}}i++;return['F',x[1],a];}if(x[1]=='TRUE'||x[1]=='FALSE')return['l',x[1]=='TRUE'];return['N',x[1]];}
if(x[1]=='('){const e=E(0);i++;return e;}}
function E(p){let a=R();while(O('%')){i++;a=['p',a];}while(t[i]&&PR[t[i][1]]>p){const o=t[i++][1];a=['b',o,a,E(PR[o])];}return a;}
return E(0);}
function S(text){const at=[];
for(const l of text.split('\n')){if(!l)continue;const b=l.indexOf('\t'),c=l.charCodeAt(0)-64,r=+l.slice(1,b),t=l.slice(b+1),m=t[0]=='=',v=m?undefined:t[0]=="'"?t.slice(1):t=='TRUE'?true:t=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(t)?+t:t;at[r*32+c]=[l.slice(0,b),c,r,m,m?P(t.slice(1)):null,v,m?NS:null,m?NR:null];}
const fs=at.filter(x=>x&&x[3]);
for(const f of fs){const o=[];for(const s of f[6]){const g=at[s[2]*32+s[1]];if(g&&g[3])o.push(g);}for(const q of f[7])for(const g of fs)if(g[1]>=q[1]&&g[1]<=q[3]&&g[2]>=q[2]&&g[2]<=q[4])o.push(g);f[8]=o;}
const circ=new Set();for(const f of fs){const sn=new Set(f[8]);for(const x of sn)for(const y of x[8])sn.add(y);if(sn.has(f))circ.add(f);}
const cx=(v,m)=>{if(isE(v))return v;
if(m==0){if(typeof v=='number')return v;if(v===null)return 0;if(typeof v=='boolean')return+v;const r=RN.exec(v);return r?r[2]?+r[1]/100:+r[1]:E(Q);}
if(m==1){if(typeof v=='string')return v;if(v===null)return '';if(typeof v=='boolean')return v?'TRUE':'FALSE';return v===0?'0':''+(+v.toPrecision(15));}
if(typeof v=='boolean')return v;if(v===null)return false;if(typeof v=='number')return v!==0;const u=v.toUpperCase();return u=='TRUE'?true:u=='FALSE'?false:E(Q);};
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const nz=(v,t)=>v===null?(typeof t=='number'?0:typeof t=='string'?'':false):v;
const ord=(a,b)=>{a=nz(a,b);b=nz(b,a);const r=rk(a)-rk(b);if(r)return r<0?-1:1;if(rk(a)==1){const x=a.toLowerCase(),y=b.toLowerCase();return x<y?-1:+(x>y);}return a<b?-1:+(a>b);};
const rect=n=>n[0]=='f'||n[0]=='g'?n:null;
const cv=(c,r)=>{const x=at[r*32+c];if(!x)return null;if(!x[3])return x[5];if(circ.has(x))return E('#CIRC!');if(x[5]===undefined){const v=ev(x[4]);x[5]=v===null?0:v;}return x[5];};
const cellsOf=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(cv(c,r));return o;};
const nums=a=>{const o=[];for(const x of a){const q=rect(x);if(q){for(const v of cellsOf(q)){if(isE(v))return v;if(typeof v=='number')o.push(v);}}else{const v=cx(ev(x),0);if(isE(v))return v;o.push(v);}}return o;};
const look=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||isE(x)||rk(x)!=rk(v))continue;const o=ord(x,v);if(t==0){if(o==0)return k;}else if(t==1?o<=0:o>=0)f=k;else break;}return f;};
const gv=(a,i)=>{const v=cx(ev(a[i]),0);return isE(v)?v:M.trunc(v);};
const ok=(a,l,h)=>a.length>=l&&a.length<=h;
const fin=x=>isFinite(x)?x:E(J);
const mm=(a,g)=>{const x=nums(a);if(isE(x))return x;let m=x.length?x[0]:0;for(const v of x)if(g?v>m:v<m)m=v;return m;};
const side=(a,l)=>{if(!ok(a,1,2))return E(Q);const t=cx(ev(a[0]),1);if(isE(t))return t;const n=a.length==2?gv(a,1):1;if(isE(n))return n;if(n<0)return E(Q);return l?t.slice(0,n):n==0?'':t.slice(-n);};
const part=(a,k)=>{if(!ok(a,1,1))return E(Q);let n=cx(ev(a[0]),0);if(isE(n))return n;n=M.floor(n);if(n<61||n>2958465)return E(J);const d=new Date(n*864e5+EP);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k];};
const FN={
SUM:a=>{const x=nums(a);if(isE(x))return x;return fin(x.reduce((a,b)=>a+b,0));},
AVERAGE:a=>{const x=nums(a);if(isE(x))return x;if(!x.length)return E(W);return fin(x.reduce((a,b)=>a+b,0)/x.length);},
MIN:a=>mm(a,0),MAX:a=>mm(a,1),
COUNT:a=>{let n=0;for(const x of a){const q=rect(x);if(q){for(const v of cellsOf(q))if(typeof v=='number')n++;continue;}const v=ev(x);if(typeof v=='number')n++;else if(typeof v=='boolean'||(typeof v=='string'&&!isE(cx(v,0))))n++;}return n;},
IF:a=>{if(!ok(a,2,3))return E(Q);const c=cx(ev(a[0]),2);return isE(c)?c:c?ev(a[1]):a.length==3?ev(a[2]):false;},
VLOOKUP:a=>{if(!ok(a,3,4))return E(Q);const v=ev(a[0]);if(isE(v))return v;if(v===null)return E(X);const q=rect(a[1]);if(!q)return E(Q);const c=gv(a,2);if(isE(c))return c;const ap=a.length==4?cx(ev(a[3]),2):true;if(isE(ap))return ap;if(c<1)return E(Q);if(c>q[3]-q[1]+1)return E(Z);const k=look(v,cellsOf(['g',q[1],q[2],q[1],q[4]]),ap?1:0);if(k<0)return E(X);return cv(q[1]+c-1,q[2]+k);},
INDEX:a=>{if(!ok(a,2,3))return E(Q);const q=rect(a[0]);if(!q)return E(Q);let r=gv(a,1);if(isE(r))return r;let c=1;if(a.length==3){c=gv(a,2);if(isE(c))return c;}else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1;}if(r<1||c<1)return E(Q);if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return E(Z);return cv(q[1]+c-1,q[2]+r-1);},
MATCH:a=>{if(!ok(a,2,3))return E(Q);const v=ev(a[0]);if(isE(v))return v;if(v===null)return E(X);const q=rect(a[1]);if(!q)return E(Q);let t=1;if(a.length==3){t=gv(a,2);if(isE(t))return t;t=M.sign(t);}if(q[2]!=q[4]&&q[1]!=q[3])return E(X);const k=look(v,cellsOf(q),t);return k<0?E(X):k+1;},
CONCAT:a=>{let s='';for(const x of a){const q=rect(x);for(const v of q?cellsOf(q):[ev(x)]){const t=cx(v,1);if(isE(t))return t;s+=t;}}return s;},
LEFT:a=>side(a,true),RIGHT:a=>side(a,false),
LEN:a=>{if(!ok(a,1,1))return E(Q);const t=cx(ev(a[0]),1);return isE(t)?t:t.length;},
DATE:a=>{if(!ok(a,3,3))return E(Q);const p=a.map((x,i)=>gv(a,i));for(const v of p)if(isE(v))return v;if(p[0]<1900||p[0]>9999)return E(J);const mo=p[0]*12+(p[1]-1),yy=M.floor(mo/12),d=new Date(0);d.setUTCFullYear(yy,mo-yy*12,1);const s=(d.getTime()+(p[2]-1)*864e5-EP)/864e5;if(!(s>=61&&s<=2958465))return E(J);return s;},
YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2)};
function ev(n){const k=n[0];if(k=='l')return n[1];if(k=='f')return cv(n[1],n[2]);if(k=='g')return E(Q);if(k=='N')return E(Y);
if(k=='u'){const v=ev(n[2]);if(n[1]=='+')return v;const x=cx(v,0);return isE(x)?x:x==0?0:-x;}
if(k=='p'){const x=cx(ev(n[1]),0);return isE(x)?x:x/100;}
if(k=='F'){const f=FN[n[1]];return f?f(n[2]):E(Y);}
const a=ev(n[2]),b=ev(n[3]),op=n[1];
if(op=='&'){const s=cx(a,1);if(isE(s))return s;const t=cx(b,1);return isE(t)?t:s+t;}
if(op[0]=='='||op[0]=='<'||op[0]=='>'){if(isE(a))return a;if(isE(b))return b;const o=ord(a,b);return op=='='?o==0:op=='<>'?o!=0:op=='<'?o<0:op=='>'?o>0:op=='<='?o<=0:o>=0;}
const x=cx(a,0);if(isE(x))return x;const y=cx(b,0);if(isE(y))return y;
if(op!='/'&&op!='^')return fin(op=='+'?x+y:op=='-'?x-y:x*y);if(op=='/')return y==0?E(W):fin(x/y);
if(x==0&&y==0)return E(J);if(x==0&&y<0)return E(W);const p=M.pow(x,y);return p!=p?E(J):fin(p);}
const fmt=v=>isE(v)?v.e:v===true?'TRUE':v===false?'FALSE':typeof v=='string'?JSON.stringify(v):v===null?'0':v||0+'';
return fs.map(x=>x[0]+'\t'+fmt(cv(x[1],x[2]))+'\n').join('');}
for(const id of B(I)){C(O+'/'+id,{recursive:true});D(O+'/'+id+'/values.txt',S(A(I+'/'+id+'/workbook.txt','utf8')));}
