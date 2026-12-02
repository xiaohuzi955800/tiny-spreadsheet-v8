import fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output',EP=-2209161600000,DY=864e5;
const D='#DIV/0!',V='#VALUE!',U='#NUM!',A='#N/A';
const Th=c=>{throw c},X=v=>v&&v.e,F=x=>isFinite(x)?x:Th(U),W=Math.trunc;
let q;
const K=s=>s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
const cf=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const T=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d?\d?(?::\$?[A-Z]\$?[1-9]\d?\d?)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g;
function P(s){let t=[...s.matchAll(T)],i=0;
const is=v=>t[i]&&t[i][5]==v,ex=v=>{if(!is(v))throw 0;i++},B=['=<> < > <= >=','&','+-','*/','^'];
function E(m){let a=N();for(;;){let u=t[i];if(!u)break;let q=B.findIndex(g=>g.includes(u[5]));if(q<0||q+1<m)break;i++;a=[5,u[5],a,E(q+2)]}return a}
function N(){if(is('-')||is('+')){let o=t[i++][5];return[6,o,N()]}let a=M();while(is('%')){i++;a=[7,a]}return a}
function M(){let n=t[i++];if(!n)throw 0;if(n[1])return[0,+n[1]];if(n[2])return[0,n[2].slice(1,-1).replaceAll('""','"')];if(n[3]){let p=n[3].replaceAll('$','').split(':'),a=cf(p[0]),b=p[1]?cf(p[1]):0;return b?[2,Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]:[1,a[0],a[1]]}if(n[4]){let w=n[4].toUpperCase();if(is('(')){i++;let g=[];if(!is(')')){g=[E(1)];while(is(',')){i++;g.push(E(1))}}ex(')');return[4,w,g]}return w=='TRUE'||w=='FALSE'?[0,w=='TRUE']:[3,w]}if(n[5]=='('){let e=E(1);return ex(')'),e}throw 0}
let r=E(1);if(t[i])throw 0;return r}
const J=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const n=v=>X(v)?Th(v.e):typeof v=='number'?v:v==null?0:typeof v=='boolean'?+v:(q=J.exec(v))?q[2]=='%'?+q[1]/100:+q[1]:Th(V);
const s=v=>X(v)?Th(v.e):typeof v=='string'?v:v==null?'':typeof v=='boolean'?v?'TRUE':'FALSE':''+ +v.toPrecision(15);
const b=v=>X(v)?Th(v.e):typeof v=='boolean'?v:v==null?false:typeof v=='number'?v!=0:(v=v.toUpperCase())=='TRUE'?true:v=='FALSE'?false:Th(V);
const k=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const Bl=(a,b)=>a==null?(typeof b=='number'?0:typeof b=='string'?'':false):a;
const o=(a,b)=>{a=Bl(a,b);b=Bl(b,a);let r=k(a)-k(b);if(r)return r<0?-1:1;if(typeof a=='string'){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
function Z(x){
let Am={};
for(let l of x.split('\n')){if(!l)continue;let p=l.indexOf('\t'),d=l.slice(0,p),w=l.slice(p+1),c=d.charCodeAt(0)-64,r=+d.slice(1),f=w[0]=='=';Am[r*32+c]={d,c,r,f,a:f?P(w.slice(1)):null,v:f?undefined:K(w)}}
let Fo=Object.values(Am).filter(z=>z.f);Fo.forEach((z,j)=>z.j=j);
let S1=[],R1=[];
const Wk=z=>{if(!Array.isArray(z))return;z[0]==1?S1.push(z):z[0]==2?R1.push(z):z.forEach(Wk)};
let Dp=Fo.map(z=>{S1=[];R1=[];Wk(z.a);let o=[];for(let u of S1){let g=Am[u[2]*32+u[1]];if(g&&g.f)o.push(g.j)}for(let w of R1)for(let g of Fo)if(g.c>=w[1]&&g.c<=w[3]&&g.r>=w[2]&&g.r<=w[4])o.push(g.j);return o});
let Ci=new Set();
for(let i=0;i<Fo.length;i++){let e=new Set(),t=[...Dp[i]];while(t.length){let j=t.pop();if(j==i){Ci.add(i);break}if(e.has(j))continue;e.add(j);for(let u of Dp[j])t.push(u)}}
const Gv=(c,r)=>{let z=Am[r*32+c];if(!z)return null;if(!z.f)return z.v;if(Ci.has(z.j))return{e:'#CIRC!'};if(z.v===undefined){let v;try{v=ev(z.a)}catch(e){v={e:e}}z.v=v==null?0:v}return z.v};
const Rc=z=>z[0]==2?z:z[0]==1?[2,z[1],z[2],z[1],z[2]]:null;
const Cs=q=>{let o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(Gv(c,r));return o};
const Nm=a=>{let o=[];for(let z of a){let g=Rc(z);if(g){for(let v of Cs(g)){if(X(v))Th(v.e);if(typeof v=='number')o.push(v)}}else o.push(n(ev(z)))}return o};
const Lk=(v,l,t)=>{let f=-1;for(let j=0;j<l.length;j++){let x=l[j];if(x==null||X(x)||k(x)!=k(v))continue;let g=o(x,v);if(t==0){if(g==0)return j}else if(t==1?g<=0:g>=0)f=j;else break}return f};
const Sd=(a,l)=>{if(!a[0]||a[2])Th(V);let t=s(ev(a[0]));let h=a.length==2?Ia(a[1]):1;if(h<0)Th(V);return l?t.slice(0,h):h==0?'':t.slice(-h)};
const Pt=(a,j)=>{if(!a[0]||a[1])Th(V);let h=Math.floor(n(ev(a[0])));if(h<61||h>2958465)Th(U);let d=new Date(EP+h*DY);return j==0?d.getUTCFullYear():j==1?d.getUTCMonth()+1:d.getUTCDate()};
const Ia=a=>W(n(ev(a)));
const FN={
SUM:a=>F(Nm(a).reduce((p,v)=>p+v,0)),
AVERAGE:a=>{let x=Nm(a);if(!x.length)Th(D);return F(x.reduce((p,v)=>p+v,0)/x.length)},
MIN:a=>{let x=Nm(a);return x.length?Math.min(...x):0},
MAX:a=>{let x=Nm(a);return x.length?Math.max(...x):0},
COUNT(a){let t=0;for(let z of a){let g=Rc(z);if(g){for(let v of Cs(g))if(typeof v=='number')t++;continue}let v;try{v=ev(z)}catch{v=null}if(typeof v=='number')t++;else if(typeof v=='boolean'||(typeof v=='string'&&J.test(v)))t++}return t},
IF(a){if(!a[1]||a[3])Th(V);let c=b(ev(a[0]));return c?ev(a[1]):a.length==3?ev(a[2]):false},
VLOOKUP(a){if(!a[2]||a[4])Th(V);let v=ev(a[0]);if(X(v))Th(v.e);if(v==null)Th(A);let g=Rc(a[1]);if(!g)Th(V);let c=Ia(a[2]);let p=a.length==4?b(ev(a[3])):true;if(c<1)Th(V);if(c>g[3]-g[1]+1)Th('#REF!');let k=Lk(v,Cs([2,g[1],g[2],g[1],g[4]]),p?1:0);if(k<0)Th(A);return Gv(g[1]+c-1,g[2]+k)},
INDEX(a){if(!a[1]||a[3])Th(V);let g=Rc(a[0]);if(!g)Th(V);let r=Ia(a[1]);let c=1;if(a.length==3)c=Ia(a[2]);else if(g[2]==g[4]&&g[3]>g[1]){c=r;r=1}if(r<1||c<1)Th(V);if(r>g[4]-g[2]+1||c>g[3]-g[1]+1)Th('#REF!');return Gv(g[1]+c-1,g[2]+r-1)},
MATCH(a){if(!a[1]||a[3])Th(V);let v=ev(a[0]);if(X(v))Th(v.e);if(v==null)Th(A);let g=Rc(a[1]);if(!g)Th(V);let t=1;if(a.length==3){t=Ia(a[2]);t=Math.sign(t)}if(g[2]!=g[4]&&g[1]!=g[3])Th(A);let k=Lk(v,Cs(g),t);return k<0?Th(A):k+1},
CONCAT(a){let u='';for(let z of a){let g=Rc(z);for(let v of g?Cs(g):[ev(z)])u+=s(v)}return u},
LEFT:a=>Sd(a,1),
RIGHT:a=>Sd(a,0),
LEN:a=>{if(a.length!=1)Th(V);return s(ev(a[0])).length},
DATE(a){if(a.length!=3)Th(V);let p=[];for(let z of a)p.push(Ia(z));if(p[0]<1900||p[0]>9999)Th(U);let t=p[0]*12+p[1]-1,z=Math.floor(t/12),g=Date.UTC(z,t-z*12,1)+(p[2]-1)*DY,h=(g-EP)/DY;return h>=61&&h<=2958465?h:Th(U)},
YEAR:a=>Pt(a,0),
MONTH:a=>Pt(a,1),
DAY:a=>Pt(a,2)};
function ev(z){switch(z[0]){
case 0:return z[1];
case 1:{let v=Gv(z[1],z[2]);if(X(v))Th(v.e);return v}
case 2:Th(V);
case 3:Th('#NAME?');
case 6:return z[1]=='+'?ev(z[2]):-n(ev(z[2]));
case 7:return n(ev(z[1]))/100;
case 4:{let f=FN[z[1]];return f?f(z[2]):Th('#NAME?')}
case 5:{let a=ev(z[2]);if(X(a))Th(a.e);let p=z[1],b=ev(z[3]);if(X(b))Th(b.e);
if(p=='&')return s(a)+s(b);
if(p.length>1||p=='='||p=='<'||p=='>'){let g=o(a,b);return p=='='?g==0:p=='<>'?g!=0:p=='<'?g<0:p=='>'?g>0:p=='<='?g<=0:g>=0}
let x=n(a),y=n(b);
if(p=='/')return y==0?Th(D):F(x/y);
if(p!='^')return F(p=='+'?x+y:p=='-'?x-y:x*y);
if(x==0&&y==0)Th(U);if(x==0&&y<0)Th(D);let w=x**y;return w!=w?Th(U):F(w)}
}}
const Fm=v=>X(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):''+v;
return Object.values(Am).filter(z=>z.f).map(z=>z.d+'\t'+Fm(Gv(z.c,z.r))+'\n').join('');
}
for(let d of fs.readdirSync(I)){fs.mkdirSync(O+'/'+d,{recursive:true});fs.writeFileSync(O+'/'+d+'/values.txt',Z(fs.readFileSync(I+'/'+d+'/workbook.txt','utf8')))}
