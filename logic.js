// Pure sums, with no page or network: tested by tests/logic.js
const BRAND=[['aldi','aldi'],['lidl','lidl'],['asda','asda'],['tesco','tesco'],['sainsbury','sainsburys'],['morrisons','morrisons'],['waitrose','waitrose'],['m&s','ms'],['marks','ms'],['co-op','coop'],['coop','coop'],['the co-op','coop'],['iceland','iceland'],['the food warehouse','iceland'],['food warehouse','iceland'],['spar','spar'],['farmfoods','farmfoods'],['budgens','budgens']];
const brandOf=n=>(BRAND.find(([s])=>{const l=n.toLowerCase();return l===s||l.startsWith(s)&&!/[a-z]/.test(l[s.length]||'')||s==='sainsbury'&&l.startsWith(s)})||[])[1]||'';
const kindOf=(b,shop)=>['aldi','lidl','iceland','farmfoods'].includes(b)?'budget':b?'big':TYPES[shop]?shop:'local';
const metres=(a,b)=>{const r=Math.PI/180,x=(b.lo-a.lo)*r*Math.cos((a.la+b.la)/2*r),y=(b.la-a.la)*r;return Math.hypot(x,y)*6371000};
// Streets are longer than a straight line, so distances are stretched before they are timed.
const MODES={walk:{n:'Walk',v:'walk',k:1.3,s:80,w:0},cycle:{n:'Cycle',v:'cycle',k:1.3,s:240,w:2},drive:{n:'Drive',v:'drive',k:1.4,s:420,w:4}};
const trip=(a,b,mode)=>{const m=MODES[mode],d=metres(a,b)*m.k;return{m:d,min:Math.max(1,Math.round(d/m.s+m.w))}};
const DAYS=['Mo','Tu','We','Th','Fr','Sa','Su'];
// Reads the common opening-hours shapes. Returns null for anything it cannot read, so it never guesses.
function openAt(s,d=new Date()){
 if(!s)return null;if(/^24\/7$/.test(s.trim()))return{open:true,all:true};
 const today=(d.getDay()+6)%7,now=d.getHours()*60+d.getMinutes(),day={};
 const parts=s.replace(/\s*-\s*/g,'-').replace(/,\s*(?=(Mo|Tu|We|Th|Fr|Sa|Su|PH)\b[^;]*\d\d?:)/g,(m,_,i,all)=>/\d$/.test(all.slice(0,i))?';':',').split(';').map(x=>x.trim()).filter(Boolean);
 for(const p of parts){const m=p.match(/^([A-Za-z,\- ]*?)\s*((?:\d\d?:\d\d-\d\d?:\d\d\+?)(?:\s*,\s*\d\d?:\d\d-\d\d?:\d\d)*|off|closed)$/);if(!m)return null;
  const ds=[];for(const r of(m[1].trim()||'Mo-Su').split(',').map(x=>x.trim())){if(r==='PH'||r==='SH')continue;const[a,b]=r.split('-').map(x=>DAYS.indexOf(x));if(a<0||b===-1)return null;for(let i=a;;i=(i+1)%7){ds.push(i);if(b===undefined||i===b)break}}
  const hs=/^\d/.test(m[2])?m[2].split(',').map(x=>x.replace('+','').trim().split('-').map(t=>{const[h,n]=t.split(':');return h*60+ +n})):[];ds.forEach(i=>day[i]=hs)}
 const f=t=>String(Math.floor(t/60)%24).padStart(2,'0')+':'+String(t%60).padStart(2,'0');
 for(const[a,b]of day[(today+6)%7]||[])if(b<a&&now<b)return{open:true,to:f(b)};
 for(const[a,b]of day[today]||[]){if(now>=a&&(now<b||b<a))return{open:true,to:f(b),soon:b>a&&b-now<=45}}
 const nx=(day[today]||[]).find(([a])=>a>now);return nx?{open:false,at:f(nx[0])}:{open:false}}
// Does this shop usually sell the item? 'yes', 'no', or what the person saw there in the last two days.
const sells=(s,i,seen={},now=Date.now())=>{const r=seen[s.id+'|'+i.id];if(r&&now-r.at<2*864e5)return r.v==='in'?'seen':'out';return SELLS[s.kind].includes(i.cat)&&!(NOT[s.kind]||[]).includes(i.id)?'yes':'no'};
// Price of one item at one shop: a price typed by the person wins, then one Claude found, then an estimate.
const priceAt=(s,i,o)=>{const own=o.own[s.id+'|'+i.id];if(own)return{p:own.p,how:'own',at:own.at};const w=o.web[s.b+'|'+i.id];if(w)return{p:w.p,how:'web',at:w.at,u:w.u,n:w.n};const c=CHAINS[s.b],lv=c?(o.cards[s.b]&&c.card||c.lv):({butcher:1.1,greengrocer:.95,bakery:1.3}[s.kind]||1.15);return{p:Math.round(i.p*lv*100)/100,how:c?.src&&i.ok?'est':'guess'}};
const travel=(m,o)=>o.mode==='drive'?m/1609.34*o.mile:0;
// A shop's cost for the whole list. Items it does not sell are priced at 15% over average, as if bought elsewhere.
function basket(s,o){let paid=0,gap=0,n=0;const miss=[];for(const[id,q]of Object.entries(o.list)){const i=o.item(id);if(!i)continue;n++;const k=sells(s,i,o.seen,o.now);if(k==='no'||k==='out'){miss.push(i);gap+=i.p*1.15*q}else paid+=priceAt(s,i,o).p*q}return{paid,gap,n,miss,got:n-miss.length}}
function score(s,o){const t=trip(o.me,s,o.mode),b=basket(s,o),go=travel(t.m*2,o);return{...s,t,bk:b,go,all:b.paid+b.gap+go,val:b.paid+b.gap+go+t.min*2/60*o.hour+b.miss.length*.4}}
const ORDER={best:(a,b)=>a.val-b.val,cheap:(a,b)=>a.all-b.all,near:(a,b)=>a.t.m-b.t.m,full:(a,b)=>a.bk.miss.length-b.bk.miss.length||a.val-b.val};
// Best pair of shops: each item from whichever is cheaper, with one round trip through both.
function split(L,o){let best=null;const c=[...new Set([...L.slice().sort(ORDER.best).slice(0,14),...L.slice().sort(ORDER.near).slice(0,8),...L.slice().sort(ORDER.cheap).slice(0,8)])];
 for(let x=0;x<c.length;x++)for(let y=x+1;y<c.length;y++){const a=c[x],b=c[y],m=trip(a,b,o.mode),A=[],B=[];let paid=0,gap=0,miss=[];
  for(const[id,q]of Object.entries(o.list)){const i=o.item(id);if(!i)continue;const ok=s=>!['no','out'].includes(sells(s,i,o.seen,o.now)),pa=ok(a)?priceAt(a,i,o).p:1/0,pb=ok(b)?priceAt(b,i,o).p:1/0;if(pa===1/0&&pb===1/0){miss.push(i);gap+=i.p*1.15*q;continue}(pa<=pb?A:B).push(i);paid+=Math.min(pa,pb)*q}
  if(!A.length||!B.length)continue;const min=a.t.min+b.t.min+m.min,go=travel(a.t.m+b.t.m+m.m,o),val=paid+gap+go+min/60*o.hour+miss.length*.4;if(!best||val<best.val)best={a,b,A,B,paid,gap,go,min,miss,all:paid+gap+go,val}}return best}
if(typeof module!=='undefined')module.exports={brandOf,kindOf,metres,trip,openAt,sells,priceAt,basket,score,split,ORDER,MODES};
