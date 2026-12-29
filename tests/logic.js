// node tests/logic.js
const A=require('assert'),fs=require('fs'),vm=require('vm'),p=__dirname+'/../';
const c=vm.createContext({module:{exports:{}},Date,Math});vm.runInContext(fs.readFileSync(p+'data.js','utf8')+fs.readFileSync(p+'logic.js','utf8')+';globalThis.X={ITEMS,CHAINS,OFFERS,AREAS,...module.exports}',c);const X=c.X;
for(const[n,b]of[['Tesco Express','tesco'],["Sainsbury's Local",'sainsburys'],['Co-op Food','coop'],['M&S Foodhall','ms'],['The Food Warehouse','iceland'],['Aldington Stores',''],['Sparrow Deli',''],['Lidl','lidl']])A.equal(X.brandOf(n),b,n);
const at=(s,d)=>X.openAt(s,new Date(d)),std='Mo-Sa 07:00-23:00; Su 11:00-17:00'; // 2026-12-29 is a Tuesday, 27 a Sunday
A.equal(at(std,'2026-12-29T08:00').to,'23:00');A.equal(at(std,'2026-12-29T06:00').at,'07:00');A.equal(at(std,'2026-12-27T18:00').open,false);A.equal(at(std,'2026-12-27T16:30').soon,true);
A.equal(at('24/7','2026-12-29T03:00').open,true);A.equal(at('Fr,Sa 18:00-02:00','2026-12-27T01:00').open,true);A.equal(at('Mo-Sa 07:00-23:00, Su 11:00-17:00','2026-12-27T12:00').to,'17:00');A.equal(at('Mo-Sa,PH 07:00-22:00; Su 11:00-17:00','2026-12-29T12:00').to,'22:00');A.equal(at('Mo-Sa 08:00-18:00; Su off','2026-12-27T12:00').open,false);A.equal(at('Tu,Th 11:00-14:00; We 11:00-14:30','2026-12-29T12:00').to,'14:00');A.equal(at('sunrise-sunset','2026-12-29T12:00'),null);A.equal(at('','2026-12-29T12:00'),null);
const me={la:51.4627,lo:-.1145},item=i=>X.ITEMS.find(x=>x.id===i),S=(id,b,kind,la,lo)=>({id,n:id,b,kind,la,lo}),o={me,mode:'drive',list:{milk:2,chicken:1,tofu:1},own:{},seen:{},web:{},cards:{},mile:.25,hour:6,item,now:Date.now()};
const aldi=S('a','aldi','budget',51.47,-.12),butcher=S('b','','butcher',51.463,-.114);let b=X.basket(aldi,o);A.equal(b.got,3);A.ok(Math.abs(b.paid-(1.58*2+4.61+1.70))<.02,b.paid);b=X.basket(butcher,o);A.deepEqual(b.miss.map(i=>i.id).join(),'milk,tofu');
A.equal(X.priceAt(aldi,item('milk'),{...o,own:{'a|milk':{p:1}}}).p,1);A.equal(X.sells(aldi,item('milk'),{'a|milk':{v:'out',at:Date.now()}}),'out');A.equal(X.sells(aldi,item('milk'),{'a|milk':{v:'out',at:Date.now()-3*864e5}}),'yes');
const t=S('t','tesco','big',51.46,-.11);A.ok(X.priceAt(t,item('oil'),{...o,cards:{tesco:true}}).p<X.priceAt(t,item('oil'),o).p);
A.equal(X.split([X.score(aldi,o),X.score(t,o)],o),null);const o2={...o,own:{'b|chicken':{p:1}}},sp=X.split([X.score(aldi,o2),X.score(t,o2),X.score(butcher,o2)],o2);A.ok(sp.A.length&&sp.B.length&&sp.all>0);
const shops=JSON.parse(fs.readFileSync(p+'shops.json'));A.ok(shops.length>700);A.equal(new Set(shops.map(s=>s[0])).size,shops.length);for(const i of X.ITEMS)A.ok(fs.existsSync(p+'img/i-'+i.id+'.jpg'),i.id);
for(const f of X.OFFERS)A.ok(/^https:/.test(f.u)&&(!f.c||X.CHAINS[f.c]));
const oh=shops.filter(s=>s[7]);console.log('ok;',shops.length,'shops,',oh.length,'with hours,',oh.filter(s=>X.openAt(s[7])).length,'readable');console.log(oh.filter(s=>!X.openAt(s[7])).slice(0,8).map(s=>s[7]));
