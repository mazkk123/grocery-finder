// Pure sums, with no page or network: tested by tests/logic.js
const plain=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f’']/g,'');
const PORK=/\b(pork|bacon|ham|gammon|sausage rolls|chorizo|prosciutto|salami|kielbasa|black pudding)\b/i,BOOZE=/^(beer|cider|red-wine|white-wine|rose-wine|prosecco|champagne|stout|vodka|gin|whisky|rum|brandy|sake|soju|baijiu|shaoxing-wine)$/;
const ITEMS=(()=>{let cat='';const l=[];for(const x of CATALOG.split('\n')){if(!x||x[0]==='#')continue;if(x[0]==='='){cat=x.slice(3);continue}const[n,pack,p,ok,w,alt,id]=x.split('|');l.push({id:id||plain(n).replace(/[^a-z0-9]+/g,'-'),n,pack,cat,p:+p,ok:+ok,t:+w[0],to:w.slice(1),alt,pork:PORK.test(n)&&!/chicken sausages/i.test(n)||n==='Pork sausages',booze:BOOZE.test(id||plain(n).replace(/[^a-z0-9]+/g,'-'))})}return l})();
const BRAND=[['aldi','aldi'],['lidl','lidl'],['asda','asda'],['tesco','tesco'],['sainsbury','sainsburys'],['morrisons','morrisons'],['waitrose','waitrose'],['little waitrose','waitrose'],['cooperative food','coop'],['luu co-op','coop'],['m&s','ms'],['marks','ms'],['co-op','coop'],['coop','coop'],['the co-op','coop'],['iceland','iceland'],['the food warehouse','iceland'],['food warehouse','iceland'],['spar','spar'],['farmfoods','farmfoods'],['budgens','budgens']];
const brandOf=n=>(BRAND.find(([s])=>{const l=n.toLowerCase();return l===s||l.startsWith(s)&&!/[a-z]/.test(l[s.length]||'')||s==='sainsbury'&&l.startsWith(s)})||[])[1]||'';
// Letters of the food traditions a shop belongs to, plus 'h' for halal, read from its name and its map labels.
const foodsOf=(n,tag='')=>{const t=n+' '+tag;let l=Object.keys(FOODS).filter(k=>FOODS[k][2].test(t)).join('');if(/hall?al|islam|makkah|madina|tariq|zam ?zam/i.test(t))l+='h';for(const k of fromOf(n,tag))if(!l.includes(FROM[k][0]))l=FROM[k][0]+l;return l};
// A name in Chinese characters with no Japanese or Korean letters counts as Chinese.
const fromOf=(n,tag='')=>{const t=n+' '+tag,l=Object.keys(FROM).filter(k=>FROM[k][1].test(t));if(/[\u4e00-\u9fff]/.test(n)&&!l.length)l.push('Chinese');return l};
const sellsBooze=s=>s.kind==='off'||s.kind==='local'&&!s.foods.includes('h')&&/off.?li[cs]en|\bwines?\b|liquor|booze|\bbeers?\b|spirits|alcohol|\bcellar/i.test(s.n);
const SMALL=/express|local|little|simply|to go|petrol|filling|daily|metro/i;
const kindOf=(b,shop,n='',foods='')=>{if(['aldi','lidl','iceland','farmfoods'].includes(b)||/^(heron|b&m)/i.test(n))return'budget';if(b)return['coop','spar','budgens'].includes(b)||SMALL.test(n)?'small':'big';if(['butcher','fishmonger','greengrocer','bakery','deli','off'].includes(shop))return shop;if(shop==='health'||/whole ?foods? market|^amazon fresh/i.test(n))return/whole ?foods? market/i.test(n)?'big':shop==='health'?'health':'big';return/[AFTIPL]/.test(foods)||foods.includes('h')||/international|continental|world|food centre/i.test(n)?'world':foods.includes('H')?'health':'local'};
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
 if(k==='off')return i.booze?t<2||mine?'yes':'may':/^(cola|lemonade|still-water|energy-drink|tonic-water|crisps|peanuts|milk-chocolate|chewing-gum|sweets)$/.test(i.id)?'yes':['drinks','snacks'].includes(c)&&CORNER.has(i.id)?'may':'no';
 if(k==='health')return i.to.includes('H')||c==='free'&&t<2?'yes':['cupboard','breakfast','snacks'].includes(c)&&!t||/eggs|milk|soap/i.test(i.id)?'may':'no';
 if(k==='world'){if(mine)return'yes';if(t)return i.to&&!/[AFTIPL]/.test(f)||f.includes('h')&&c==='meat'&&i.to?'may':'no';if(i.booze)return'may';if(f==='A')return/^(onions|garlic|ginger|spring-onions|chillies|carrots|potatoes|peppers|mushrooms|cucumber|aubergine|fresh-coriander|broccoli|table-salt|sugar|vegetable-oil)$/.test(i.id)?'yes':['fruit','veg','cupboard','drinks','snacks','home'].includes(c)?'may':'no';if(c==='veg'||c==='fruit'||c==='cupboard'&&CORNER.has(i.id))return'yes';return['fruit','cupboard','drinks','snacks','home'].includes(c)?'may':f.includes('h')&&c==='meat'?'may':CORNER.has(i.id)&&!i.pork?'may':'no'}
 if(i.booze&&!t&&sellsBooze(s))return'yes';return CORNER.has(i.id)?'yes':t?'no':'may'}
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
// ---------- reading a pasted list: one grocery a line, or split by commas, with amounts in most of the ways people write them ----------
const NUM={a:1,an:1,one:1,two:2,couple:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,twelve:12,dozen:12},UNIT={kg:['g',1000],kgs:['g',1000],kilo:['g',1000],kilos:['g',1000],g:['g',1],gr:['g',1],gram:['g',1],grams:['g',1],lb:['g',454],lbs:['g',454],oz:['g',28.35],l:['ml',1000],lt:['ml',1000],ltr:['ml',1000],ltrs:['ml',1000],litre:['ml',1000],litres:['ml',1000],liter:['ml',1000],liters:['ml',1000],ml:['ml',1],cl:['ml',10],pint:['ml',568],pints:['ml',568],pt:['ml',568]};
const SIZE=new RegExp('(?<![a-z\\d])(?:(\\d+)\\s*[x×]\\s*)?(\\d+(?:[.,]\\d+)?|half a|half|a)\\s*('+Object.keys(UNIT).sort((a,b)=>b.length-a.length).join('|')+')\\b\\.?','i');
const sizeOf=s=>{const m=s.match(SIZE);if(!m)return null;const[d,k]=UNIT[m[3].toLowerCase()],n=/half/i.test(m[2])?.5:/^a$/i.test(m[2])?1:+m[2].replace(',','.');return{d,v:(+m[1]||1)*n*k,at:m[0]}};
const PACKS='packs?|packets?|pkts?|pks?|tins?|cans?|bags?|boxe?s?|bottles?|jars?|loaf|loaves|tubs?|cartons?|bunch(?:es)?|rolls?|punnets?|sachets?|multipacks?|crates?|blocks?|heads?|bulbs?|slices?|tubes?|pots?|trays?';
// Words that describe a grocery without changing which one it is.
const FILL=new Set('some few more any extra organic large small big medium little ripe free range own brand value good nice cheap please plus size sized british uk new packet pack bit bits lots need get buy fresh the of and or for if on offer'.split(' '));
// Plain words that could mean several groceries: the one most people mean.
const USUAL={cheese:'cheddar',mayo:'mayonnaise','soy milk':'soya-milk',pepper:'black-pepper',loaf:'bread',cream:'double-cream',chilli:'chillies',salad:'salad-leaves',cereal:'cornflakes','7up':'lemonade','minced beef':'mince',water:'still-water',wine:'red-wine',fish:'cod-fillets',meat:'mince',rolls:'bread-rolls',toilet:'looroll','toilet paper':'looroll','toilet roll':'looroll','toilet rolls':'looroll',tissue:'tissues',mince:'mince','beef mince':'mince','washing up liquid':'washup',fairy:'washup',oil:'vegetable-oil',noodles:'instant-noodles',coke:'cola',pop:'cola','baked beans':'beans',spirits:'vodka',chocolate:'milk-chocolate',salt:'table-salt',flour:'flour',lager:'beer',ham:'cooked-ham',mushroom:'mushrooms',whiskey:'whisky',bleach:'bleach','soya sauce':'soy-sauce','spring onion':'spring-onions'};
// Every word is one of the grocery's own words, not just the start of one: 'mars' is not margarine.
const whole=(i,q)=>{const own=[...words(i.n),...words(i.alt||''),...words(i.id)].map(stem);return words(q).filter(x=>!STOP.has(x)).map(stem).every(w=>own.includes(w)||w.length>4&&own.some(o=>near1(o,w)))};
function matchItem(t,all=ITEMS){const zh=ZH[t.replace(/\s/g,'')];if(zh&&all.some(i=>i.id===zh))return{l:[all.find(i=>i.id===zh)],sure:1};const w=words(t),keep=w.filter(x=>!FILL.has(x)),q=(keep.length?keep:w).join(' ');if(!q)return{l:[],sure:0};
 const by=x=>all.find(i=>i.id===x),add=(a,l)=>a?[a,...l.filter(i=>i!==a)]:l;let l=findItems(q,all),hit=all.find(i=>[q,w.join(' ')].includes(words(i.n).join(' ')))||by(USUAL[q])||by(q.replace(/ /g,'-'));
 if(hit)return{l:add(hit,l).slice(0,8),sure:1};if(l.length&&!whole(l[0],q)){const f=l.find(i=>whole(i,q));if(f)l=add(f,l);else return{l:l.slice(0,8),sure:0,vague:q.length<5}}
 if(l.length)return{l:l.slice(0,8),sure:l.length>3&&Object.values(CATW).some(c=>c.split(' ').includes(stem(q)))?0:rank(l[0],words(q).filter(x=>!STOP.has(x)).map(stem),1)<5?1:0};
 // Brand names and other unknown words: drop them, from the front first.
 const a=q.split(' ');for(let n=a.length-1;n>0;n--)for(let s=a.length-n;s>=0;s--){const p=a.slice(s,s+n).join(' ');if(p.length<3)continue;const u=by(USUAL[p]),vague=s+n<a.length&&!/^\d/.test(a[a.length-1])||n===1&&/^(sauce|mix|powder|paste|juice|drink|spread|leave|food|snack|frozen|dried|fresh|free|white|red|green|black|brown|hot|sweet|baby|tinned|dish)s?$/.test(p);l=findItems(p,all).filter(i=>u||rank(i,words(p).filter(x=>!STOP.has(x)).map(stem),0)<5);if(u||l.length)return{l:add(u,l).slice(0,8),sure:0,vague}}
 return{l:[],sure:0}}
function readLine(raw,all){let s=raw.normalize('NFKC').replace(/\u200b|\ufe0f/g,'').trim();const box=s.match(/^(?:[-*•]\s*)?(\[[ xX✓✔]?\]|[☐☑☒✅✓✔□■])\s*/),off=!!box&&/[xX✓✔☑☒✅]/.test(box[1]);if(box)s=s.slice(box[0].length);
 s=s.replace(/^(?:[-–—*•·◦‣▪●○]+\s*|\d{1,2}[.)]\s+)+/,'').replace(/[£$€]\s*\d+(?:[.,]\d+)?|\b\d+p\b/gi,' ').replace(/\bsize\s*\d+\+?/gi,' ');
 let n=0,x=0,m;const put=(v,sure)=>{n=v;x=sure};
 // 'milk (4 pints)' describes the pack, but 'milk (x2)' and 'milk (2)' are amounts
 s=s.replace(/[([]([^)\]]*)[)\]]/g,(_,t)=>/^\s*(?:[x×]\s*\d+|\d+\s*[x×]?)\s*$/i.test(t)?' x'+t.match(/\d+/)[0]+' ':' ');
 let z=sizeOf(s);if(z)s=s.replace(z.at,' ');s=s.trim();
 if(m=s.match(/^(\d{1,3})\s*[x×*]\s*(?=\D)/i)||s.match(/^[x×]\s*(\d{1,3})\b/i)){put(+m[1],1);s=s.slice(m[0].length)}
 else if(m=s.match(/\s*(?:\b[x×]\s*(\d{1,3})|\b(\d{1,3})\s*[x×])\s*$/i)){put(+(m[1]||m[2]),1);s=s.slice(0,m.index)}
 else if(m=s.match(/^(?:half a dozen|half dozen)\s+/i)){put(6,0);s=s.slice(m[0].length)}
 else if(m=s.match(/[\s-]*\b(\d{1,2})[\s-]*(?:pack|pk)\b/i)){put(+m[1],2);s=s.replace(m[0],' ')}
 else if((m=s.match(/^(?:a\s+)?(\d{1,3}|[a-z]+)\s+(?=\S)/i))&&(+m[1]||Object.hasOwn(NUM,m[1].toLowerCase()))){put(+m[1]||NUM[m[1].toLowerCase()],0);s=s.slice(m[0].length)}
 else if(m=s.match(/[\s:,-]+(\d{1,3})$/)){put(+m[1],0);s=s.slice(0,m.index)}
 if(m=s.match(new RegExp('^\\s*('+PACKS+')\\s+(?:of\\s+)?(?=\\S)','i'))){x=/^(tin|can|bottle|roll)/i.test(m[1])?3:1;s=s.slice(m[0].length)}else if(n&&(m=s.match(new RegExp('\\s+('+PACKS+')$','i')))&&!findItems(s,all).length){x=1;s=s.slice(0,m.index)}
 if(!n&&(m=s.match(/^(\d{1,3})\s+(?=\p{L})/u))){n=+m[1];x=0;s=s.slice(m[0].length)}
 s=s.replace(/^of\s+/i,'').replace(/[\s,.:;–—-]+$/,'').replace(/\s+/g,' ').trim();if(!/[\p{L}]/u.test(s))return null;
 const{l,sure,vague}=matchItem(s,all),i=vague?undefined:l[0];return{pick:i?.id||'',raw:raw.trim().slice(0,80),n:s.slice(0,40),l,sure,off,z,c:n,x,q:packs(i,n,x,z)}}
// How many packs the note asks for: '6 eggs' is one box, '2 kg potatoes' one bag, '3 tins of tuna' three tins.
function packs(i,n,x,z){const lim=v=>Math.min(99,Math.max(1,Math.ceil(v-.05)));if(!i)return lim(n||1);const p=sizeOf(i.pack||'');if(z&&p&&p.d===z.d)return lim((n||1)*z.v/p.v);if(!n)return 1;const box=+(i.pack||'').match(/^(\d+)\s*(?:x|tins|cans|rolls|bags)\b/)?.[1]||0;if(x===3&&box>1)return lim(n/box);if(x===2)return lim(n/(parseInt(i.pack)>1&&!p?parseInt(i.pack):box||n));if(x)return lim(n);const each=/^\d+\b(?!\s*(?:x|k?g|m?l|cl|litres?|pints?|tins?|cans?)\b)/.test(i.pack||'')?parseInt(i.pack):0;if(each>1)return lim(n/each);return p?.d==='g'&&['fruit','veg'].includes(i.cat)?lim(n/6):lim(n)}
const HEADS=new Set(['shopping list','grocery list','groceries','shopping','list','my list','to buy','food shop','weekly shop','note','notes']);
function readList(text,all=ITEMS){const out=[],heads=new Set([...Object.values(CATS).map(c=>plain(c)),...HEADS]);
 for(const row of String(text||'').slice(0,2e4).split(/[\r\n;]+/)){if(!row.trim()||/:\s*$/.test(row)||heads.has(plain(row).replace(/^[^a-z]+|[^a-z]+$/g,'')))continue;
  for(let part of row.replace(/^[^:,]{0,20}(?:list|buy|shop|need):\s*/i,'').split(/,(?!\d)(?![^(]*\))|、|，/)){if(!part.trim())continue;const one=readLine(part,all);if(!one)continue;
   // 'eggs and bacon' is two groceries, 'salt and vinegar crisps' is one
   const two=/\s(?:and|&|\+)\s/i.test(part)&&(!one.sure||one.l.length&&rank(one.l[0],words(one.n).filter(w=>!STOP.has(w)).map(stem),0)>4)?part.split(/\s(?:and|&|\+)\s/i).map(p=>readLine(p,all)):[];
   if(two.length>1&&two.every(t=>t?.sure))out.push(...two.map(t=>({...t,off:one.off})));else out.push(one)}
  if(out.length>=150)break}
 return out.slice(0,150)}
// A scanned product: which grocery it is, from its name first, then its Open Food Facts categories, most exact first.
function productRow(p,all=ITEMS){const n=String(p.product_name||'').trim(),b=String(p.brands||'').split(',')[0].trim(),raw=(b&&!plain(n).includes(plain(b))?b+' ':'')+n;if(!raw.trim())return null;let m=n?matchItem(n,all):{l:[]},l=m.sure?m.l:[],sure=m.sure?1:0;
 if(!l.length)for(const t of(p.categories_tags||[]).filter(t=>/^en:/.test(t)).reverse()){const c=t.slice(3).replace(/-/g,' ');for(const q of[c,c.split(/ (?:in|with|filled|without|from|based) /)[0]]){const r=matchItem(q,all);if(r.sure){l=r.l;break}}if(l.length)break}
 const pick=l[0]?.id||'';return{raw:raw.slice(0,80),n:raw.slice(0,40),l:l.length?l:m.l,pick,sure,off:false,c:0,x:1,z:null,q:1}}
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
// ---------- nutrition ----------
// Daily amounts for people aged 19 to 64: Government Dietary Recommendations, Public Health England, 2016. [key, name, unit, man, woman, 1 = a most, 0 = an aim]
// Sugars use the 90 g of total sugars on UK labels, because labels and food tables do not split out the free sugars that the 33 g and 27 g limits cover.
const DAY=[['kcal','Energy','kcal',2500,2000,1],['fat','Fat','g',97,78,1],['sat','Saturates','g',31,24,1],['sugar','Sugars','g',90,90,1],['salt','Salt','g',6,6,1],['fibre','Fibre','g',30,30,0],['prot','Protein','g',55.5,45,0],['carb','Carbohydrate','g',333,267,0],
 ['iron','Iron','mg',8.7,14.8,0],['ca','Calcium','mg',700,700,0],['k','Potassium','mg',3500,3500,0],['mg','Magnesium','mg',300,270,0],['c','Vitamin C','mg',40,40,0],['fol','Folate','µg',200,200,0],['b12','Vitamin B12','µg',1.5,1.5,0],['d','Vitamin D','µg',10,10,0]];
const NKEY=['kcal','fat','sat','carb','sugar','fibre','prot','salt','ca','iron','k','mg','c','d','b12','fol'];
const NUT=(()=>{const o=Object.create(null);for(const l of NUTR.split('\n')){const[id,g,lab,from,v]=l.split('|'),n={};v.split(',').forEach((x,i)=>{if(x!=='')n[NKEY[i]]=+x});o[id]={v:n,g:+g,lab,from}}return o})();
const drinks=i=>i.cat==='drinks'&&i.id!=='hot-chocolate'||/milk$/i.test(i.n)&&['dairy','free'].includes(i.cat)||i.id==='coconut-milk-drink';
// Low, medium and high in 100 g or 100 ml, and high in a large serving: Department of Health front-of-pack guidance, 2016.
const LIM={fat:[3,17.5,21,1.5,8.75,10.5],sat:[1.5,5,6,.75,2.5,3],sugar:[5,22.5,27,2.5,11.25,13.5],salt:[.3,1.5,1.8,.3,.75,.9]};
const level=(k,v,g,wet)=>{const l=LIM[k];if(!l||v===undefined)return'';const[a,b,c]=wet?l.slice(3):l;return v>b||g>(wet?150:100)&&v*g/100>c?'High':v>a?'Medium':'Low'};
// A nutrition label, from a barcode lookup or read off a photo. Figures that cannot be right are thrown out.
function cleanLabel(v){const o={};for(const[k,,u]of DAY){const x=v[k];if(x===null||x===undefined||x===''||!Number.isFinite(+x)||+x<0||+x>(k==='kcal'?950:u==='g'?100:1e5))continue;o[k]=+x}
 if(o.kcal===undefined||o.sat>o.fat+.5||o.sugar>o.carb+.5||(o.fat||0)+(o.carb||0)+(o.prot||0)+(o.salt||0)>105)return null;const e=(o.fat||0)*9+(o.carb||0)*4+(o.prot||0)*4+(o.fibre||0)*2;return e>o.kcal*1.3+25||Object.keys(o).length<3?null:o}
function offLabel(p){const n=p?.nutriments||{},g=(k,m=1)=>typeof n[k+'_100g']==='number'?n[k+'_100g']*m:undefined,v=cleanLabel({kcal:g('energy-kcal')??g('energy-kj',1/4.184),fat:g('fat'),sat:g('saturated-fat'),carb:g('carbohydrates'),sugar:g('sugars'),fibre:g('fiber'),prot:g('proteins'),salt:g('salt'),ca:g('calcium',1e3),iron:g('iron',1e3),k:g('potassium',1e3),mg:g('magnesium',1e3),c:g('vitamin-c',1e3),d:g('vitamin-d',1e6),b12:g('vitamin-b12',1e6),fol:g('vitamin-b9',1e6)});if(!v)return null;
 const ok=(x,m)=>{x=Math.round(+x);return x>0&&x<=m?x:0};return{v,g:ok(p.serving_quantity,1000),pk:ok(p.product_quantity,5000)}}
const share=(k,v,g)=>{const d=DAY.find(x=>x[0]===k),a=v*g/100;return{a,m:a/d[3]*100,w:a/d[4]*100}};
const amount=(a,u)=>u==='kcal'?Math.round(a)+' kcal':(a===0?'0':a<.05?'under 0.1':a<10?String(+a.toFixed(1)):String(Math.round(a)))+' '+u;
const pct=x=>x>0&&x<.5?'under 1%':Math.round(x)+'%';
// How a scanned product differs from the usual version of that food, where the gap is worth knowing.
function versus(v,t){const l=[];for(const[k,min]of[['kcal',25],['sat',1],['sugar',2],['salt',.15],['fibre',1]]){const a=v[k],b=t[k];if(a===undefined||b===undefined||Math.abs(a-b)<min||Math.abs(a-b)<b*.2)continue;const d=DAY.find(x=>x[0]===k);l.push(`${a>b?'more':'less'} ${d[1].toLowerCase()} (${amount(a,d[2])}, not ${amount(b,d[2])})`)}return l}
// ---------- reading a nutrition label from a photo ----------
// Reads the text of a UK label. Names come in any order and any layout, and the figure for 100 g follows its name.
const LROWS=[['kcal',/\benergy\b|\bcalories\b/],['sat',/saturat|\bsaturés/],['mono',/mono|poly|trans fat|omega|starch|polyol|of which [^s]*unsat/],['sugar',/sugars?\b/],['carb',/carboh\w*|carbs\b/],['fat',/\bfat\b/],['fibre',/\bfib(?:re|er)\b/],['prot',/\bprote[iln1]+n?/],['salt',/\bsalt\b/],['end',/reference intake|vitamin|sodium|typical values per (?!100)|ingredients/]];
// Puts pieces of text found in a photo back into lines, left to right, for a label that is tilted or curved. Each piece is [x,y,w,h,slope,text].
function inLines(l){const m=l.filter(b=>b[2]>b[3]*3).map(b=>b[4]).sort((a,b)=>a-b),k=m.length?m[m.length>>1]:0,p=l.map(([x,y,w,h,,t])=>({x,w,h,t,y:y+h/2-k*(x+w/2)})).sort((a,b)=>a.x-b.x),rows=[];
 // Each piece joins the line whose nearest piece on its left sits at the same height.
 for(const b of p){let best=null,d=1e9;for(const r of rows){const e=r.at(-1);if(e.x+e.w*.7>b.x+b.w*.3)continue;const g=Math.abs(e.y-b.y);if(g<Math.min(e.h,b.h)*.6&&g<d){d=g;best=r}}best?best.push(b):rows.push([b])}
 return rows.sort((a,b)=>a[0].y-b[0].y).map(r=>r.map(b=>b.t).join('  ')).join('\n')}
function readLabel(text){const t=String(text).toLowerCase().replace(/of\s*which/g,' of which ').replace(/energy(?=[a-z])/g,'energy ').replace(/(fat|protein|salt|fib(?:re|er)|carbohydrates?|sugars)(?=(?:per|of|typ)[a-z ])/g,'$1 ').replace(/([a-z])(\d)/g,'$1 $2').replace(/(\d\s*(?:mg|g|ml|kj|kcal))(?=[a-z])/g,'$1 ').replace(/\b(?:per|pro)(?=100)/g,'per ').replace(/(\d)\s*[,·]\s*(\d)/g,'$1.$2').replace(/[oq](?=[.]\d)|(?<=\d[.]|<)[oq]/g,'0').replace(/\b(?:nil|trace|negligible)\b/g,' 0g ').replace(/[|\[\]{}]/g,' ');
 // Which column is for 100 g: the first, unless another amount is named before it.
 const h=t.search(/(?:per|pro|\/)?\s*100\s*(?:g|9|m[li1])/),head=h<0?'':t.slice(t.lastIndexOf('\n',h)+1,h),col=/per\s+(?!100)[^\n]*$|\bserving\b[^\n]*$|per\s+\d+\s*(?:g|ml)[^\n]*$/.test(head)&&!/energy|protein|\bfat\b/.test(head)?1:0;
 const at=[];for(const[k,re]of LROWS)for(const m of t.matchAll(new RegExp(re,'g')))at.push({k,i:m.index,e:m.index+m[0].length});at.sort((a,b)=>a.i-b.i);
 const o={},nums=s=>[...s.matchAll(/(\d+(?:\.\d+)?)\s*(mg|g|%|kj|kcal)?/g)].filter(m=>m[2]!=='%').map(m=>{let d=m[1];
   // A g is often read as a 9.
   if(m[2]!=='g'&&/9$/.test(d)&&(/\.\d+9$/.test(d)&&!/^0\.\d9$/.test(d)||/^\d\d+9$/.test(d)&&+d>100))d=d.slice(0,-1);return m[2]==='mg'?+d/1e3:+d}).filter(Number.isFinite);
 const pick=l=>l.length>col?l[col]:l[0];
 for(let n=0;n<at.length;n++){const{k,e}=at[n];if(k==='mono'||k==='end'||o[k]!==undefined)continue;let j=n+1;while(j<at.length&&at[j].k==='kcal'&&k==='kcal')j++;const s=t.slice(e,at[j]?.i??e+160).slice(0,160);
  if(k==='kcal'){const kc=[...s.matchAll(/(\d{1,4}(?:\.\d+)?)\s*(?:kcal|kca|cal)/g)].map(m=>+m[1]),kj=[...s.matchAll(/(\d{2,5}(?:\.\d+)?)\s*k(?:[jil]|(?![a-z]))/g)].map(m=>+m[1]),a=pick(kc),b=pick(kj)/4.184,l=nums(s).filter(x=>x>4);let v=a??(kj.length?b:undefined);if(v===undefined&&l.length)v=l.find(x=>l.some(y=>Math.abs(y/x-4.184)<.15))??l[0];if(a&&b&&Math.abs(a/b-1)>.12){const near=x=>[x,x%1e3,x%100,x/10];v=near(a).find(x=>x&&Math.abs(x/b-1)<.05)??a;o.kj=b}if(v!==undefined)o.kcal=Math.round(v);continue}
  const v=pick(nums(s.split(/\n/).slice(0,3).join('\n')));if(v!==undefined)o[k]=v}
 for(const k in o)if(!['kcal','kj'].includes(k)&&o[k]>100)o[k]/=10;if(o.salt>=10)o.salt/=100;if(o.fibre>=30&&Number.isInteger(o.fibre))o.fibre/=10;
 // A lost decimal point shows up as energy that does not add up. Put one back if that settles it.
 const en=x=>(x.fat||0)*9+(x.carb||0)*4+(x.prot||0)*4+(x.fibre||0)*2,off=(x,q)=>Math.abs(en(x)-q)/Math.max(q,20),full=['fat','carb','prot'].every(k=>o[k]!==undefined);let sure=false;
 if(full&&(o.kcal||o.kj)){let best={d:1e9};for(const q of[o.kcal,o.kj].filter(Boolean))for(let b=0;b<8;b++){const x={...o,kcal:Math.round(q)};if(['fat','carb','prot'].some((k,i)=>b>>i&1&&(x[k]<10||!Number.isInteger(x[k]))))continue;['fat','carb','prot'].forEach((k,i)=>{if(b>>i&1)x[k]=+(x[k]/10).toFixed(2)});const d=off(x,q)+.06*[0,1,2].filter(i=>b>>i&1).length;if(d<best.d)best={d,x}}Object.assign(o,best.x);sure=off(o,o.kcal)<.15||Math.abs(en(o)-o.kcal)<6}
 delete o.kj;for(const[a,b]of[['sat','fat'],['sugar','carb']])if(o[a]>o[b]+.05&&o[a]/10<=o[b])o[a]=+(o[a]/10).toFixed(2);
 return{v:o,sure,per100:h>=0}}
// On a curved tin the figures can sit a line above or below their names. Then the n-th figure in the 100 g column goes with the n-th name.
function readPieces(l){const a=readLabel(inLines(l));if(a.sure)return a;const key=t=>{t=t.toLowerCase();for(const[k,re]of LROWS)if(re.test(t.replace(/of\s*which/,'of which ')))return k},m=l.filter(b=>b[2]>b[3]*3).map(b=>b[4]).sort((x,y)=>x-y),sl=m.length?m[m.length>>1]:0,y=b=>b[1]+b[3]/2-sl*(b[0]+b[2]/2),top=l.find(b=>/100\s*(g|9|ml)/i.test(b[5]))||null;
 const names=l.filter(b=>/^[^\d]{3,}$/.test(b[5])&&key(b[5])&&!['end','mono'].includes(key(b[5]))).sort((p,q)=>y(p)-y(q)),vals=l.filter(b=>/^[<~]?\s*\d[\d.,]*\s*(g|9)?$|k[jcil]|^(nil|trace)/i.test(b[5])&&!/%/.test(b[5])).sort((p,q)=>p[0]-q[0]),cols=[];
 for(const b of vals){const c=cols.find(c=>Math.abs(c[0][0]+c[0][2]/2-b[0]-b[2]/2)<Math.max(c[0][2],b[2])*.7);c?c.push(b):cols.push([b])}
 let best=a;for(const c of cols.filter(c=>c.length>=5).sort((p,q)=>top?Math.abs(p[0][0]-top[0])-Math.abs(q[0][0]-top[0]):p[0][0]-q[0][0])){const v=c.sort((p,q)=>y(p)-y(q)),e=names.filter(n=>key(n[5])==='kcal').length,kc=v.filter(b=>/k/i.test(b[5])).length,N=names.filter((n,i)=>key(n[5])!=='kcal'||i===0),V=[v.slice(0,Math.max(1,kc)).map(b=>b[5]).join(' '),...v.slice(Math.max(1,kc)).map(b=>b[5])];if(!e||N.length<4||V.length<N.length)continue;
  const g=readLabel('per 100g\n'+N.map((n,i)=>n[5]+'  '+V[i]).join('\n'));if(g.sure&&!best.sure)best={...g,per100:a.per100}}
 return best}
if(typeof module!=='undefined')module.exports={readLabel,inLines,readPieces,DAY,NUT,level,cleanLabel,offLabel,share,amount,pct,versus,drinks,productRow,readList,packs,fromOf,sellsBooze,money,foodsOf,stocks,findItems,has,ITEMS,brandOf,kindOf,metres,trip,openAt,sells,priceAt,basket,score,split,ORDER,MODES};
