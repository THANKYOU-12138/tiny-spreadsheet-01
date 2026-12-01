import{readdirSync as rd,readFileSync as rf,mkdirSync as mk,writeFileSync as wf}from'node:fs';
const IN=process.env.MAKEFUN_INPUT_DIR??'/input',OU=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const TK=/\s*(?:(\d+(?:\.\d+)?)|"((?:[^"]|"")*)"|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|([A-Za-z_][A-Za-z0-9_.]*)|([<>=]{1,2}|[-+*/^&%(),]))/y;
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const BP={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
const AR={IF:23,VLOOKUP:34,INDEX:23,MATCH:23,LEFT:12,RIGHT:12,LEN:11,DATE:33,YEAR:11,MONTH:11,DAY:11};
const K=[0,v=>+v,v=>v.replaceAll('""','"'),v=>rc(v),v=>v.toUpperCase(),v=>v];
let G,s,p,t,D;
const T=c=>{throw{e:c}};
const R=v=>{if(v&&typeof v=='object')throw v;return v};
const rk=v=>'nsb'.indexOf((typeof v)[0]);
const io=v=>t&&t[0]==4&&t[1]==v;
const an=a=>Math.trunc(tn(ev(a)));
const ms=(v,o)=>v===null?[0,'',false][rk(o)]:v;
function tn(v){const k=rk(v);if(k==0)return v;if(k<0)return 0;if(k==2)return v?1:0;const m=NT.exec(v);if(!m)T('#VALUE!');return m[2]?+m[1]/100:+m[1]}
function tt(v){const k=rk(v);if(k==1)return v;if(k<0)return '';if(k==2)return v?'TRUE':'FALSE';return ''+Number(v.toPrecision(15))}
function tb(v){const k=rk(v);if(k==2)return v;if(k<0)return false;if(k==0)return v!==0;const u=v.toUpperCase();return u=='TRUE'?true:u=='FALSE'?false:T('#VALUE!')}
function fin(x){if(!isFinite(x))T('#NUM!');return x}
function ord(a,b){if(a==null&&b==null)return 0;a=ms(a,b);b=ms(b,a);const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;const u=x==1?a.toLowerCase():+a,w=x==1?b.toLowerCase():+b;return u<w?-1:u>w?1:0}
function vl(c,r){const x=G.get(r*32+c);if(!x)return null;if(x[4]!=undefined)return R(x[4]);try{x[4]=ev(x[3]);if(x[4]===null)x[4]=0}catch(e){x[4]=e&&e.e?e:{e:'#VALUE!'};throw x[4]}return x[4]}
function rw(c,r){try{return vl(c,r)}catch(e){return e}}
function co(q){const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(rw(c,r));return o}
function Q(n){return n[0]==1||n[0]==2?n:0}
function nm(a){const o=[];for(const n of a){const q=Q(n);if(q){for(const v of co(q)){R(v);if(typeof v=='number')o.push(v)}}else o.push(tn(ev(n)))}return o}
function lk(v,l,m){let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(rk(x)!==rk(v))continue;const o=ord(x,v);if(m==0){if(o===0)return k}else if(m==1?o<=0:o>=0)f=k;else break}return f}
function sd(a,l){const t=tt(ev(a[0]));const n=a[1]?an(a[1]):1;if(n<0)T('#VALUE!');return l?t.slice(0,n):n==0?'':t.slice(-n)}
function pt(a,k){let n=Math.floor(an(a[0]));if(n<61||n>2958465)T('#NUM!');const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
function mm(a,g){const x=nm(a);let m=x.length?x[0]:0;for(const v of x)if(g?v>m:v<m)m=v;return m}
const FN={
SUM:a=>{const x=nm(a);let s=0;for(const v of x)s+=v;return fin(s)},
AVERAGE:a=>{const x=nm(a);if(!x.length)T('#DIV/0!');let s=0;for(const v of x)s+=v;return fin(s/x.length)},
MIN:a=>mm(a,0),
MAX:a=>mm(a,1),
COUNT:a=>{let n=0;for(const x of a){const q=Q(x);if(q){for(const v of co(q))if(typeof v=='number')n++;continue}try{const v=ev(x),k=rk(v);if(k==1)tn(v);if(k>=0)n++}catch(e){}}return n},
IF:a=>{const c=tb(ev(a[0]));return c?ev(a[1]):a.length===3?ev(a[2]):false},
VLOOKUP:a=>{const v=ev(a[0]);if(v===null)T('#N/A');const q=Q(a[1]);if(!q)T('#VALUE!');const col=an(a[2]);const ap=a.length===4?tb(ev(a[3])):true;if(col<1)T('#VALUE!');if(col>q[3]-q[1]+1)T('#REF!');const k=lk(v,co([0,q[1],q[2],q[1],q[4]]),ap?1:0);if(k<0)T('#N/A');return vl(q[1]+col-1,q[2]+k)},
INDEX:a=>{const q=Q(a[0]);if(!q)T('#VALUE!');let row=an(a[1]);let col=1;if(a.length===3)col=an(a[2]);else if(q[2]===q[4]&&q[3]>q[1]){col=row;row=1}if(row<1||col<1)T('#VALUE!');if(row>q[4]-q[2]+1||col>q[3]-q[1]+1)T('#REF!');return vl(q[1]+col-1,q[2]+row-1)},
MATCH:a=>{const v=ev(a[0]);if(v===null)T('#N/A');const q=Q(a[1]);if(!q)T('#VALUE!');let y=1;if(a.length===3)y=Math.sign(an(a[2]));if(q[2]!==q[4]&&q[1]!==q[3])T('#N/A');const k=lk(v,co(q),y);if(k<0)T('#N/A');return k+1},
CONCAT:a=>{let s='';for(const x of a){const q=Q(x);const vs=q?co(q):[ev(x)];for(const v of vs)s+=tt(R(v))}return s},
LEFT:a=>sd(a,1),
RIGHT:a=>sd(a,0),
LEN:a=>tt(ev(a[0])).length,
DATE:a=>{const y=an(a[0]),m=an(a[1]),d=an(a[2]);if(y<1900||y>9999)T('#NUM!');const s=Date.UTC(y,m-1,d)/864e5+25569;if(s!==s){if(isFinite(m)&&y===y&&d===d)T('#NUM!');return s}if(s<61||s>2958465)T('#NUM!');return s},
YEAR:a=>pt(a,0),
MONTH:a=>pt(a,1),
DAY:a=>pt(a,2)};
function ev(n){const k=n[0];
if(k==0)return n[1];
if(k==1)return vl(n[1],n[2]);
if(k==2||k==3)T(k==2?'#VALUE!':'#NAME?');
if(k==4){const v=ev(n[2]);if(n[1]=='+')return v;const x=tn(v);return x==0?0:-x}
if(k==5)return tn(ev(n[1]))/100;
if(k==6){const f=FN[n[1]];if(!f)T('#NAME?');const r=AR[n[1]];if(r&&(n[2].length<(r/10|0)||n[2].length>r%10))T('#VALUE!');return f(n[2])}
const o=n[1];
if(o=='&')return tt(ev(n[2]))+tt(ev(n[3]));
if(BP[o]==1){const a=ev(n[2]),b=ev(n[3]),c=ord(a,b);return o=='='?c==0:o=='<>'?c!=0:o=='<'?c<0:o=='>'?c>0:o=='<='?c<=0:c>=0}
const x=tn(ev(n[2])),y=tn(ev(n[3]));
if(o=='^'){if(x==0&&y<=0)T(y?'#DIV/0!':'#NUM!');const q=Math.pow(x,y);if(q!==q)T('#NUM!');return fin(q)}
if(o=='/')return y==0?T('#DIV/0!'):fin(x/y);
return fin(o=='+'?x+y:o=='-'?x-y:x*y)}
function adv(){TK.lastIndex=p;const m=TK.exec(s);if(!m){if(/\S/.test(s.slice(p)))throw 0;t=null;return}p=TK.lastIndex;let k=0;while(m[++k]==null);t=[k-1,K[k](m[k])]}
function rc(x){const q=x.replaceAll('$','').split(':'),f=z=>[z.charCodeAt(0)-64,+z.slice(1)],a=f(q[0]),b=f(q[1]||q[0]);return[Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1]),q.length>1]}
function ex(m){let a;if(io('-')||io('+'))a=[4,t[1],(adv(),ex(6))];else a=pr();for(;;){if(io('%')){adv();a=[5,a];continue}const b=BP[t?t[1]:0]||0;if(!b||b<m)break;a=[7,t[1],a,(adv(),ex(b+1))]}return a}
function pr(){const k=t;if(!k)throw 0;
if(k[0]<2){adv();return[0,k[1]]}
if(k[0]==2){const b=k[1];adv();D.push(b);return[b[4]?2:1,b[0],b[1],b[2],b[3]]}
if(k[0]==3){const w=k[1];adv();
if(io('(')){adv();const a=[];if(!io(')')){a.push(ex(1));while(io(',')){adv();a.push(ex(1))}}if(!io(')'))throw 0;adv();return[6,w,a]}
if(w=='TRUE'||w=='FALSE')return[0,w=='TRUE'];
return[3,w]}
if(io('(')){adv();const a=ex(1);if(!io(')'))throw 0;adv();return a}
throw 0}
for(const id of rd(IN).sort()){
G=new Map();
const L=rf(IN+'/'+id+'/workbook.txt','utf8').split('\n');
for(const line of L){
if(!line)continue;
const z=line.split('\t');if(z.length<2)continue;
const c=z[0].charCodeAt(0)-64,r=+z[0].slice(1),k=r*32+c;
let x=G.get(k);
if(!x){x=[c,r,false,null,null,[],z[0]];G.set(k,x)}
const ct=z[1];
if(ct[0]=='='){x[2]=true;x[3]=ct.slice(1);x[4]=undefined}else{x[2]=false;x[3]=null;x[4]=ct[0]=="'"?ct.slice(1):ct=='TRUE'?true:ct=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct}}
const F=[];
for(const x of G.values())if(x[2]){try{s=x[3];p=0;D=[];x[5]=D;adv();x[3]=ex(1);if(t)throw 0}catch(e){x[4]={e:'#NAME?'}}F.push(x)}
for(const f of F){const o=[];for(const q of f[5])for(const g of F)if(g[0]>=q[0]&&g[0]<=q[2]&&g[1]>=q[1]&&g[1]<=q[3])o.push(g);f[7]=o}
const st=new Set();
for(const f of F){st.clear();const go=y=>y==f||!st.has(y)&&(st.add(y),y[7].some(go));if(f[7].some(go))f[4]={e:'#CIRC!'}}
let w='';
for(const x of F){const v=rw(x[0],x[1]),k=rk(v);w+=x[6]+'\t'+(k<0?v==null?'0':v.e:k==2?v?'TRUE':'FALSE':k==1?JSON.stringify(v):''+v)+'\n'}
mk(OU+'/'+id,{recursive:true});
wf(OU+'/'+id+'/values.txt',w);}
