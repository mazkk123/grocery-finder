// Pure sums, with no page or network: tested by tests/logic.js
const plain=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f’']/g,'');
const PORK=/\b(pork|bacon|ham|gammon|sausage rolls|chorizo|prosciutto|salami|kielbasa|black pudding)\b/i,BOOZE=/^(beer|cider|red-wine|white-wine)$/;
const ITEMS=(()=>{let cat='';const l=[];for(const x of CATALOG.split('\n')){if(!x||x[0]==='#')continue;if(x[0]==='='){cat=x.slice(3);continue}const[n,pack,p,ok,w,alt,id]=x.split('|');l.push({id:id||plain(n).replace(/[^a-z0-9]+/g,'-'),n,pack,cat,p:+p,ok:+ok,t:+w[0],to:w.slice(1),alt,pork:PORK.test(n)&&!/chicken sausages/i.test(n)||n==='Pork sausages',booze:BOOZE.test(id||plain(n).replace(/[^a-z0-9]+/g,'-'))})}return l})();
const BRAND=[['aldi','aldi'],['lidl','lidl'],['asda','asda'],['tesco','tesco'],['sainsbury','sainsburys'],['morrisons','morrisons'],['waitrose','waitrose'],['little waitrose','waitrose'],['cooperative food','coop'],['luu co-op','coop'],['m&s','ms'],['marks','ms'],['co-op','coop'],['coop','coop'],['the co-op','coop'],['iceland','iceland'],['the food warehouse','iceland'],['food warehouse','iceland'],['spar','spar'],['farmfoods','farmfoods'],['budgens','budgens']];
const brandOf=n=>(BRAND.find(([s])=>{const l=n.toLowerCase();return l===s||l.startsWith(s)&&!/[a-z]/.test(l[s.length]||'')||s==='sainsbury'&&l.startsWith(s)})||[])[1]||'';
// Letters of the food traditions a shop belongs to, plus 'h' for halal, read from its name and its map labels.
const foodsOf=(n,tag='')=>{const t=n+' '+tag;let l=Object.keys(FOODS).filter(k=>FOODS[k][2].test(t)).join('');if(/hall?al|islam|makkah|madina|tariq|zam ?zam/i.test(t))l+='h';return l};
const SMALL=/express|local|little|simply|to go|petrol|filling|daily|metro/i;
const kindOf=(b,shop,n='',foods='')=>{if(['aldi','lidl','iceland','farmfoods'].includes(b)||/^(heron|b&m)/i.test(n))return'budget';if(b)return['coop','spar','budgens'].includes(b)||SMALL.test(n)?'small':'big';if(['butcher','fishmonger','greengrocer','bakery','deli'].includes(shop))return shop;if(shop==='health'||/whole ?foods? market|^amazon fresh/i.test(n))return/whole ?foods? market/i.test(n)?'big':shop==='health'?'health':'big';return/[AFTIPL]/.test(foods)||foods.includes('h')||/international|continental|world|food centre/i.test(n)?'world':foods.includes('H')?'health':'local'};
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
// Does the shop sell the item? 'yes' = usually, 'may' = some shops like it do, 'no', or what the person saw there in the last two days.
function stocks(s,i){const f=s.foods||'',mine=[...i.to].some(k=>f.includes(k)),t=i.t,c=i.cat,k=s.kind;
 if(c==='other')return['big','world'].includes(k)?'may':'no';if(f.includes('h')&&!s.b&&!['big','budget','bakery'].includes(k)&&(i.pork||i.booze))return'no';
 if(k==='big')return t<2?'yes':'no';
 if(k==='small')return t?'no':['home','baby','care'].includes(c)?'may':'yes';
 if(k==='budget'){const ice=['iceland','farmfoods'].includes(s.b)||!s.b;if(c==='frozen')return ice||!t?'yes':'may';if(ice&&['fruit','veg','fish'].includes(c))return t?'no':'may';return t===0?'yes':t===1?'may':'no'}
 if(k==='butcher'){if(c==='meat')return i.to&&/[PT]/.test(i.to)&&!i.to.includes('I')&&t?mine||i.n==='Sucuk'&&f.includes('h')?'yes':'no':/Cooked|Salami|Chorizo|Prosciutto/.test(i.n)?'may':t<2||mine||f.includes('h')?'yes':'may';if(i.id==='eggs')return'may';return mine&&t<2||/grocer|food|fish/i.test(s.n)&&!t&&['veg','cupboard','fish','dairy'].includes(c)?'may':'no'}
 if(k==='fishmonger')return c==='fish'?t<2||mine?'yes':'may':'no';
 if(k==='greengrocer')return['fruit','veg'].includes(c)?!t||mine||t<2&&!i.to?'yes':'may':i.id==='eggs'||mine&&c==='cupboard'?'may':'no';
 if(k==='bakery')return c!=='bakery'?'no':mine?'yes':i.to.replace(/[DL]/g,'')||/Bagels|Crumpets|muffins|Hot dog|Burger|Tortilla|Sliced|Pitta|Naan/.test(i.n)?'may':'yes';
 if(k==='deli')return i.to.includes('D')||mine?'yes':c==='bakery'&&!t&&!i.to||['Olives','Pesto','Balsamic vinegar'].includes(i.n)?'may':'no';
 if(k==='health')return i.to.includes('H')||c==='free'&&t<2?'yes':['cupboard','breakfast','snacks'].includes(c)&&!t||/eggs|milk|soap/i.test(i.id)?'may':'no';
 if(k==='world'){if(mine)return'yes';if(t)return i.to&&!/[AFTIPL]/.test(f)||f.includes('h')&&c==='meat'&&i.to?'may':'no';if(i.booze)return'may';if(f==='A')return/^(onions|garlic|ginger|spring-onions|chillies|carrots|potatoes|peppers|mushrooms|cucumber|aubergine|fresh-coriander|broccoli|table-salt|sugar|vegetable-oil)$/.test(i.id)?'yes':['fruit','veg','cupboard','drinks','snacks','home'].includes(c)?'may':'no';if(c==='veg'||c==='fruit'||c==='cupboard'&&CORNER.has(i.id))return'yes';return['fruit','cupboard','drinks','snacks','home'].includes(c)?'may':f.includes('h')&&c==='meat'?'may':CORNER.has(i.id)&&!i.pork?'may':'no'}
 return CORNER.has(i.id)?'yes':t?'no':'may'}
const sells=(s,i,seen={},now=Date.now())=>{const r=seen[s.id+'|'+i.id];return r&&now-r.at<2*864e5?r.v==='in'?'seen':'out':stocks(s,i)};
const has=k=>k!=='no'&&k!=='out';
// ---------- search: every word typed must match the name, another name for it, its category or its food tradition ----------
const words=s=>plain(s).split(/[^a-z0-9]+/).filter(Boolean),stem=w=>w.length>4&&/ies$/.test(w)?w.slice(0,-3)+'y':w.length>4&&/oes$/.test(w)?w.slice(0,-2):w.length>3&&/s$/.test(w)&&!/ss$/.test(w)?w.slice(0,-1):w;
const STOP=new Set(['and','the','of','for','a','fresh','food','foods']);
const near1=(a,b)=>{if(Math.abs(a.length-b.length)>1)return false;let i=0;while(i<a.length&&a[i]===b[i])i++;if(a.slice(i)===b.slice(i)||a.slice(i+1)===b.slice(i)||a.slice(i)===b.slice(i+1)||a.slice(i+1)===b.slice(i+1))return true;return a[i]===b[i+1]&&a[i+1]===b[i]&&a.slice(i+2)===b.slice(i+2)};
function rank(i,qs,loose){const n=i._n??=words(i.n).map(stem),alt=i._a??=words(i.alt||'').map(stem),c=i._c??=words(CATW[i.cat]+' '+[...(i.to||'')].map(k=>FOODS[k][1]).join(' ')).map(stem);
 if(qs.length===1&&CATW[i.cat].split(' ').includes(qs[0]))return 0;
 let r=0;for(const q of qs){const hit=l=>l.some(w=>w===q||q.length>1&&w.startsWith(q)||loose&&q.length>4&&near1(w,q));if(hit(n)){const e=n[n.length-1].startsWith(q);r=Math.max(r,n.join(' ')===qs.join(' ')?0:e||n[0].startsWith(q)?1:3)}else if(hit(alt))r=Math.max(r,4);else if(hit(c))r=Math.max(r,5);else return 9}return r}
function findItems(q,all=ITEMS,strong){let qs=words(q);const k=qs.filter(w=>!STOP.has(w));qs=(k.length?k:qs).map(stem);if(!qs.length||qs.join('').length<2)return[];for(const loose of[0,1]){const l=all.map((i,x)=>[rank(i,qs,loose),x,i]).filter(x=>x[0]<9).sort((a,b)=>a[0]-b[0]||a[2].t-b[2].t||a[1]-b[1]);if(l.length)return strong?l.filter(x=>x[0]<=Math.max(1,l[0][0])).map(x=>x[2]):l.map(x=>x[2])}return[]}
// Price of one item at one shop: a price typed by the person wins, then one Claude found, then an estimate.
const priceAt=(s,i,o)=>{const own=o.own[s.id+'|'+i.id];if(own)return{p:own.p,how:'own',at:own.at};if(!i.p)return{p:0,how:'none'};const w=o.web[s.b+'|'+i.id];if(w&&(o.now||Date.now())-w.at<14*864e5)return{p:w.p,how:'web',at:w.at,u:w.u,n:w.n};const c=CHAINS[s.b],lv=c?(o.cards[s.b]&&c.card||c.lv):({butcher:1.1,fishmonger:1.15,greengrocer:.95,bakery:1.3,deli:1.4,health:1.3,world:1,budget:.95}[s.kind]||1.2);return{p:Math.round(i.p*lv*100)/100,how:c?.src&&i.ok?'est':'guess'}};
// Reads a typed amount: £20, 1.50, 1,50 and 1,000 all work. Anything else is 0.
const money=v=>{const n=parseFloat(String(v??'').replace(/[£\s]/g,'').replace(/,(?=\d{3}(\D|$))/g,'').replace(',','.'));return n>0?n:0};
const travel=(m,o)=>o.mode==='drive'?m/1609.34*o.mile:0;
// A shop's cost for the whole list. Items it does not sell are priced at 15% over average, as if bought elsewhere.
function basket(s,o){let paid=0,gap=0,n=0,may=0;const miss=[];for(const[id,q]of Object.entries(o.list)){const i=o.item(id);if(!i)continue;n++;const k=sells(s,i,o.seen,o.now);if(!has(k)){miss.push(i);gap+=i.p*1.15*q}else{if(k==='may')may++;paid+=priceAt(s,i,o).p*q}}return{paid,gap,n,miss,may,got:n-miss.length,sure:n-miss.length-may}}
function score(s,o){const t=trip(o.me,s,o.mode),b=basket(s,o),go=travel(t.m*2,o);return{...s,t,bk:b,go,all:b.paid+b.gap+go,val:b.paid+b.gap+go+t.min*2/60*o.hour+b.miss.length*.4+b.may*.3}}
const ORDER={best:(a,b)=>a.val-b.val,cheap:(a,b)=>a.all-b.all,near:(a,b)=>!a.bk.sure-!b.bk.sure||a.t.m-b.t.m,full:(a,b)=>b.bk.sure-a.bk.sure||a.bk.miss.length-b.bk.miss.length||a.val-b.val};
// Best pair of shops: each item from whichever is cheaper, with one round trip through both.
function split(L,o){let best=null;const c=[...new Set([...L.slice().sort(ORDER.best).slice(0,14),...L.slice().sort(ORDER.near).slice(0,8),...L.slice().sort(ORDER.cheap).slice(0,8)])];
 for(let x=0;x<c.length;x++)for(let y=x+1;y<c.length;y++){const a=c[x],b=c[y],m=trip(a,b,o.mode),A=[],B=[];let paid=0,gap=0,miss=[];
  for(const[id,q]of Object.entries(o.list)){const i=o.item(id);if(!i)continue;const ka=sells(a,i,o.seen,o.now),kb=sells(b,i,o.seen,o.now),pa=has(ka)?priceAt(a,i,o).p+(ka==='may'?.3:0):1/0,pb=has(kb)?priceAt(b,i,o).p+(kb==='may'?.3:0):1/0;if(pa===1/0&&pb===1/0){miss.push(i);gap+=i.p*1.15*q;continue}(pa<=pb?A:B).push(i);paid+=Math.min(pa,pb)*q}
  if(!A.length||!B.length)continue;const min=a.t.min+b.t.min+m.min,go=travel(a.t.m+b.t.m+m.m,o),val=paid+gap+go+min/60*o.hour+miss.length*.4;if(!best||val<best.val)best={a,b,A,B,paid,gap,go,min,miss,all:paid+gap+go,val}}return best}
if(typeof module!=='undefined')module.exports={money,foodsOf,stocks,findItems,has,ITEMS,brandOf,kindOf,metres,trip,openAt,sells,priceAt,basket,score,split,ORDER,MODES};
