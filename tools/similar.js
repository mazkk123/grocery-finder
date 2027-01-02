// Builds similar.json: real products sold in UK shops, with the figures from their labels, grouped by grocery.
// node tools/similar.js uk.json   (rows come from tools/similar-rows.py)
const fs=require('fs'),vm=require('vm'),{fork}=require('child_process'),PART=process.argv[3],D=__dirname+'/../',c=vm.createContext({module:{exports:{}},Date,Math,console});
vm.runInContext(['items','data','nutrition','logic'].map(f=>fs.readFileSync(D+f+'.js','utf8')).join('\n')+';globalThis.X={...module.exports,CHAINS}',c);
const{productRow,NUT,CHAINS,ITEMS}=c.X,now=Date.now()/1e3,key=s=>String(s).toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g,'');
// Shops as shoppers write them, and the own brands that only one shop sells.
const SHOP={tesco:'tesco',tescoexpress:'tesco',tescoextra:'tesco',sainsburys:'sainsburys',sainsbury:'sainsburys',asda:'asda',morrisons:'morrisons',aldi:'aldi',lidl:'lidl',waitrose:'waitrose',waitrosepartners:'waitrose',marksspencer:'ms',marksandspencer:'ms',marksandspencers:'ms',marksspencers:'ms',ms:'ms',msfood:'ms',mands:'ms',coop:'coop',thecooperative:'coop',thecooperativefood:'coop',cooperative:'coop',cooperativefood:'coop',iceland:'iceland',bysainsburys:'sainsburys',tescofinest:'tesco',tastethedifference:'sainsburys',essentialwaitrose:'waitrose'};
for(const[s,l]of Object.entries({aldi:'speciallyselected everydayessentials brooklea emporium villagebakery thefoodiemarket plantmenu harvestmorn cowbelle bramwells ashfields jamescondiments countrychoice',lidl:'vemondo milbona deluxe simplylidl simply birchwood birchwoodfarm freeway combino italiamo alesto crownfield rowanhill rowanhillbakery dairymanor chefselect favorina belbake kania baresa newgate oaklands harvestbasket oceansea sondey snackday solevita',tesco:'stockwellco creamfields heartyfoodco theheartyfoodco plantchef wickedkitchen growersharvest thegrowersharvest willowfarms boswellfarms redmerefarms nightingalefarms eastmans suntrailfarms rosedenefarms',sainsburys:'hubbards hubbardsfoodstore stamfordstreet stamfordstreetco',asda:'justessentials justessentialsbyasda extraspecial smartprice farmstores',morrisons:'thebest savers marketstreet',coop:'irresistible honestvalue',waitrose:'duchyorganic waitroseduchyorganic waitroseduchy essential',ms:'remarkablevalue'}))for(const b of l.split(' '))SHOP[b]=s;
for(const k of Object.values(SHOP))if(!CHAINS[k])throw Error('no chain '+k);
// Some are typed in capitals.
const tidy=s=>{s=s.replace(/\s+/g,' ').trim().slice(0,60);return s===s.toUpperCase()||s===s.toLowerCase()?s.toLowerCase().replace(/(^|[\s(&-])(\p{L})/gu,(m,a,b)=>a+b.toUpperCase()):s};
const got={};let n=0;
if(PART===undefined)return void Promise.all([0,1,2,3].map(i=>new Promise((ok,no)=>{let r;const c=fork(__filename,[process.argv[2],i]);c.on('message',m=>{r=m});c.on('exit',x=>x||!r?no(Error('part '+i)):ok(r))}))).then(l=>{for(const r of l){n+=r.n;for(const i in r.got)for(const s in r.got[i])((got[i]??={})[s]??=[]).push(...r.got[i][s])}finish()});
let row=0;for(const[code,name,brands,cats,stores,text,v,qty,scans,at]of JSON.parse(fs.readFileSync(process.argv[2],'utf8'))){
 if(row++%4!==+PART)continue;if(!name||name.length>70||v.prot===undefined||v.kcal>905||v.prot>95)continue;
 const own=String(brands||'').split(',').map(key).map(b=>SHOP[b]).filter(Boolean),b=new Set(own.length?own:[...(stores||[]),...String(text||'').split(',')].map(s=>SHOP[key(String(s).replace(/^\w\w:/,''))]).filter(Boolean));if(!b.size)continue;
 // Energy has to agree with the rest of the label, or something was typed in wrongly.
 if(v.fat!==undefined&&v.carb!==undefined&&v.kcal>20){const e=4*v.prot+4*v.carb+9*v.fat+2*(v.fibre||0);if(e<v.kcal*.75||e>v.kcal*1.3)continue}
 const r=productRow({product_name:name,brands,categories_tags:cats||[]});if(!r||!r.sure||!r.pick||!NUT[r.pick])continue;
 const t=NUT[r.pick].v;if(v.kcal>t.kcal*2+15||v.kcal<t.kcal*.5-15||v.prot>t.prot*2.5+3||v.prot<t.prot*.4-1)continue;n++;
 for(const s of b)((got[r.pick]??={})[s]??=[]).push({code,n:tidy(r.raw),v,w:(own.length?3:0)+Math.log2(1+scans)+Math.max(0,3-(now-at)/3.15e7)+(['kcal','fat','sat','sugar','fibre','prot','salt'].filter(k=>v[k]!==undefined).length)})}
process.send({n,got});
function finish(){const F=['kcal','fat','sat','sugar','fibre','prot','salt'],out={};let kept=0;
for(const i of ITEMS){const g=got[i.id];if(!g||Object.keys(g).length<2)continue;const l=[],seen=new Set();for(const s of Object.keys(g)){const names=new Set();let k=0;for(const p of g[s].sort((a,b)=>b.w-a.w)){const m=key(p.n);if(names.has(m)||k>=3)continue;names.add(m);k++;const old=l.find(x=>x.c===p.code);if(old){old.s.push(s);continue}l.push({c:p.code,s:[s],n:p.n,v:F.map(f=>p.v[f]??null)})}}out[i.id]=l.map(x=>[x.c,x.s.join(' '),x.n,...x.v]);kept+=l.length}
fs.writeFileSync(D+'similar.json',JSON.stringify({f:F,at:'2026-12-28',p:out}).replace(/\]\],/g,']],\n'));
console.log(n,'matched;',Object.keys(out).length,'groceries,',kept,'products');for(const i of['milk','greek-yoghurt','bread','beans','chicken','peanut','cheddar','tofu','oats'])console.log(i,(out[i]||[]).slice(0,7).map(x=>x[1]+': '+x[2]+' '+x[8]));}
