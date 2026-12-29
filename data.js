// Saved prices and shop facts. Edit this file to change them; app.js holds the logic.
// Items: [id, name, pack, category, average price in pounds, 1 if the price is official or 0 if it is a rough guess]
// Official prices are UK averages from the ONS for September 2026 (bananas and coffee October 2026), read through scanalytics.co.uk and scaled to the pack size.
const ITEMS=[
['milk','Semi-skimmed milk','4 pints','dairy',1.86,1],['butter','Butter','250 g','dairy',2.25,1],['cheddar','Cheddar','400 g','dairy',3.43,1],['eggs','Free-range eggs','12','dairy',3.95,1],['yoghurt','Yoghurt','150 g pot','dairy',.77,1],
['bread','Sliced bread','800 g loaf','bakery',1.33,1],['wraps','Tortilla wraps','8','bakery',1.30,0],['bagels','Bagels','5','bakery',1.40,0],
['bananas','Bananas','1 kg','veg',1.13,1],['apples','Apples','1 kg','veg',2.26,1],['oranges','Oranges','4','veg',2.08,1],['tomatoes','Tomatoes','330 g','veg',1.32,1],['potatoes','Potatoes','2 kg','veg',1.98,1],['onions','Onions','1 kg','veg',.99,0],['carrots','Carrots','1 kg','veg',.75,0],['broccoli','Broccoli','1 head','veg',.90,0],['peppers','Peppers','3','veg',1.75,0],['lettuce','Lettuce','1','veg',.85,0],['mushrooms','Mushrooms','250 g','veg',1.10,0],
['chicken','Chicken breast fillets','600 g','meat',5.42,1],['mince','Beef mince','500 g','meat',5.44,1],['bacon','Bacon','300 g','meat',2.57,1],['sausages','Pork sausages','400 g','meat',2.78,1],['salmon','Salmon fillets','240 g','meat',5.30,1],['tofu','Tofu','280 g','meat',2.00,0],
['pasta','Dried pasta','500 g','cupboard',.99,1],['rice','Basmati rice','750 g','cupboard',1.90,1],['beans','Baked beans','400 g tin','cupboard',.80,0],['chopped','Tinned tomatoes','400 g tin','cupboard',.65,1],['tuna','Tinned tuna','150 g tin','cupboard',1.09,1],['oil','Olive oil','750 ml','cupboard',6.65,1],['flour','Plain flour','1.5 kg','cupboard',.95,0],['sugar','White sugar','1 kg','cupboard',1.15,1],['oats','Porridge oats','1 kg','cupboard',1.35,0],['peanut','Peanut butter','340 g','cupboard',1.60,0],
['peas','Frozen peas','900 g','frozen',1.75,0],['chips','Frozen chips','1.2 kg','frozen',2.68,1],['fishfingers','Fish fingers','300 g','frozen',3.19,1],['pizza','Pizza','450 g','frozen',3.63,1],['icecream','Vanilla ice cream','1 litre','frozen',2.20,0],
['tea','Tea bags','240 g','drinks',2.53,1],['coffee','Instant coffee','100 g jar','drinks',3.49,1],['juice','Orange juice','1 litre','drinks',1.70,0],['oatmilk','Oat milk','1 litre','drinks',1.60,0],
['looroll','Toilet roll','9 rolls','home',4.50,0],['washup','Washing-up liquid','500 ml','home',.95,0],['laundry','Laundry capsules','20 washes','home',4.50,0]
].map(([id,n,pack,cat,p,ok])=>({id,n,pack,cat,p,ok}));
const CATS={veg:'Fruit and veg',dairy:'Dairy and eggs',bakery:'Bakery',meat:'Meat and fish',cupboard:'Cupboard',frozen:'Frozen',drinks:'Drinks',home:'Household'};
// How each chain's prices compare with the average of the eight that Which? tracks: its 83-item basket, November 2026.
// lv = price level without a card, card = price level with the loyalty card, src 1 = from Which?, 0 = our rough guess.
const W=177.7,CHAINS={
aldi:{n:'Aldi',lv:151.14/W,src:1,buy:'https://www.aldi.co.uk/results?q='},
lidl:{n:'Lidl',lv:151.88/W,src:1,cn:'Lidl Plus',buy:'https://www.lidl.co.uk/q/search?q='},
asda:{n:'Asda',lv:174.62/W,src:1,cn:'Asda Rewards',buy:'https://www.asda.com/groceries/search/'},
tesco:{n:'Tesco',lv:182.07/W,card:177.29/W,src:1,cn:'Clubcard',buy:'https://www.tesco.com/groceries/en-GB/search?query='},
sainsburys:{n:'Sainsbury’s',lv:187.19/W,card:178.19/W,src:1,cn:'Nectar',buy:'https://www.sainsburys.co.uk/gol-ui/SearchResults/'},
morrisons:{n:'Morrisons',lv:179.33/W,card:178.78/W,src:1,cn:'More Card',buy:'https://groceries.morrisons.com/search?q='},
waitrose:{n:'Waitrose',lv:212.48/W,src:1,cn:'myWaitrose',buy:'https://www.waitrose.com/ecom/shop/search?searchTerm='},
iceland:{n:'Iceland',lv:1,src:0,cn:'Bonus Card',buy:'https://www.iceland.co.uk/search?q='},
farmfoods:{n:'Farmfoods',lv:.95,src:0},coop:{n:'Co-op',lv:1.2,src:0,cn:'Membership'},ms:{n:'M&S Food',lv:1.2,src:0},
spar:{n:'Spar',lv:1.25,src:0},budgens:{n:'Budgens',lv:1.25,src:0}};
const TYPES={big:'Supermarkets',budget:'Budget',local:'Independent and world food',butcher:'Butchers',greengrocer:'Greengrocers',bakery:'Bakeries'};
const ALL=Object.keys(CATS),SELLS={big:ALL,budget:ALL,local:['veg','dairy','bakery','cupboard','drinks','home'],butcher:['meat'],greengrocer:['veg'],bakery:['bakery']};
const NOT={butcher:['tofu','salmon'],bakery:['wraps'],local:['bagels','laundry']};
// Discounts found on the web. until = last day, or empty when it has no end date.
const OFFERS=[
{c:'iceland',t:'10% off for over-60s, every Tuesday',d:'Scan a registered Bonus Card in store and show ID. Alcohol and carrier bags are left out. Food Warehouse too.',k:'who',day:2,u:'https://iceland.co.uk/bonus-card-prizes',s:'Iceland'},
{c:'sainsburys',t:'Nectar Prices',d:'Saved £9.00 on an 83-item shop in November 2026, the most of any supermarket card Which? tested.',k:'card',u:'https://www.which.co.uk/news/article/cheapest-supermarket-of-the-month-ag3nQ4J0v6ht',s:'Which?'},
{c:'tesco',t:'Clubcard Prices',d:'Saved £4.78 on the same 83-item shop.',k:'card',u:'https://www.which.co.uk/news/article/cheapest-supermarket-of-the-month-ag3nQ4J0v6ht',s:'Which?'},
{c:'tesco',t:'Heinz ketchup and mayonnaise, 2 for £6 or 4 for £10',d:'With a Clubcard. The listing gave no end date, so check the shelf label.',k:'deal',u:'https://www.lovemoney.com/news/47996/supermarket-bargains-deals',s:'lovemoney'},
{c:'morrisons',t:'More Card prices',d:'Saved 55p on the same 83-item shop, so choose Morrisons for its shelf prices, not the card.',k:'card',u:'https://www.which.co.uk/news/article/cheapest-supermarket-of-the-month-ag3nQ4J0v6ht',s:'Which?'},
{c:'lidl',t:'Lidl Plus weekly offers and points',d:'The same weekly offers for every member, and 1 point for each £1 spent.',k:'card',u:'https://www.retailgazette.co.uk/blog/2026/05/lidl-loyalty-shake-up-shopper-backlash/',s:'Retail Gazette'},
{c:'aldi',t:'Super 6 fruit and veg',d:'Six fruit and veg at low prices, changed every two weeks. No card needed.',k:'deal',cat:'veg',u:'https://www.aldi.co.uk/super-6',s:'Aldi'},
{c:'asda',t:'Asda Rewards',d:'No members-only prices. You earn Asda Pounds on chosen products, to spend later.',k:'card',u:'https://www.which.co.uk/reviews/supermarkets/article/loyalty-schemes-compared-a4ERY9a5NFJd',s:'Which?'},
{c:'coop',t:'Member Prices',d:'Taken off at the till when you scan your membership.',k:'card',u:'https://www.coop.co.uk/in-store-services/student-discount',s:'Co-op'},
{c:'coop',t:'10% off for students',d:'With TOTUM, or a Young Scot card in Scotland. The details we found are a few years old, so ask in store.',k:'who',u:'https://www.coop.co.uk/in-store-services/student-discount',s:'Co-op'},
{c:'',t:'NHS Healthy Start card',d:'Money every four weeks for milk, fruit, veg and pulses, for families on a low income who are pregnant or have young children.',k:'who',u:'https://lidl.co.uk/about-us/healthy-start',s:'Lidl'},
{c:'',t:'Yellow sticker reductions',d:'There is no fixed time. At Aldi and M&S they tend to be near closing. Elsewhere each shop decides.',k:'deal',u:'https://which.co.uk/news/article/best-times-of-day-to-get-yellow-sticker-supermarket-bargains-revealed-aRzv22f0s7Lt',s:'Which?'}];
const AREAS={"Central London":[51.5145,-.127],"Brixton, London":[51.4627,-.1145],"Stratford, London":[51.5416,-.0035],"Croydon":[51.3745,-.099],"Birmingham":[52.4796,-1.9026],"Manchester":[53.4808,-2.2426],"Leeds":[53.7975,-1.5437],"Liverpool":[53.407,-2.985],"Bristol":[51.4553,-2.592],"Bournemouth":[50.7205,-1.8795],"Nottingham":[52.954,-1.15],"Sheffield":[53.3805,-1.4702],"Newcastle":[54.9738,-1.6131],"Glasgow":[55.8609,-4.2514],"Edinburgh":[55.95,-3.19],"Cardiff":[51.48,-3.178],"Belfast":[54.597,-5.93]};
