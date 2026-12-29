// Saved prices and shop facts. Edit this file to change them; app.js holds the logic.
// The groceries themselves are in items.js. Official prices are UK averages from the ONS for September 2026 (bananas and coffee October 2026), read through scanalytics.co.uk and scaled to the pack size.
const CATS={fruit:'Fruit',veg:'Vegetables and herbs',dairy:'Dairy and eggs',bakery:'Bakery',meat:'Meat',fish:'Fish and seafood',free:'Vegan and free from',cupboard:'Cupboard',breakfast:'Breakfast',snacks:'Snacks and sweets',frozen:'Frozen',drinks:'Drinks',home:'Household',care:'Toiletries',baby:'Baby and pets',other:'Added by you'};
// Typing one of these words in the search brings up the whole category.
const CATW={fruit:'fruit',veg:'vegetable veg veggy herb',dairy:'dairy',bakery:'bakery baked',meat:'meat',fish:'fish seafood',free:'vegan vegetarian plant dairy free',cupboard:'cupboard tin tinned',breakfast:'breakfast cereal',snacks:'snack sweet',frozen:'frozen',drinks:'drink',home:'household cleaning',care:'toiletry',baby:'baby pet',other:''};
// Food traditions: [name, words to search by, shop names and map labels that show a shop belongs to it]
const FOODS={
A:['Asian','asian oriental chinese japanese korean thai vietnamese',/asia|orient|chin(a|ese)|japan|korea|seoul|tokyo|thai|viet|wing (yip|fat|hong)|loon fung|see ?woo|tian tian|wah |hong\b|chung|oseyo|h ?mart|hiyou|yip\b|tsang|blue whale|jia jia|tu qu?y|thu cuc|day in|misu|tsubaki|ejoy|annam|lee foods|panda|hoo hing|[\u3040-\u30ff\u4e00-\u9fff\uac00-\ud7af]/i],
F:['African and Caribbean','african caribbean jamaican nigerian ghanaian',/africa|caribb|jamaic|nigeria|ghana|west.indian|glory|aseda|exotic|banana boat|tropical/i],
T:['Turkish and Middle Eastern','turkish middle eastern arabic lebanese iranian persian greek mediterranean',/turk|istanbul|anatol|ozmen|emin\b|baris|simge|murat|sultan|arab|leban|iran|persia|syria|kurd|greek|cypr|mediterr|middle.east|al[ -](madina|medina|baraka|amir|zahir|hayat|noor|naseem|makkah)|madina|medina|baraka|sahara|zam ?zam|black sea|halabja|zana|turkish food/i],
I:['South Asian','indian pakistani bangladeshi sri lankan punjabi desi',/india|pakist|\bpak\b|bangl|lanka|kerala|punjab|kashmir|desi|masala|spice village|spicy|bazaa?r|khan|sweet mart|nilgiris|rajah|maqbool|malik|haji|vaigai|ellalan|patel|singh|asia food|asian supermarket|cash & carry/i],
P:['Polish and East European','polish eastern european romanian ukrainian lithuanian',/pol(ish|ka|ita|o ?market)|roman(ia|ea)|lviv|ukrain|lithuan|baltic|euro ?(mix|international)|eastern.europe|russia|bulgar/i],
L:['Latin American','latin american brazilian mexican colombian',/brazil|brasil|latin|mexic|mestizo|colomb|carniceria|los andes|la ruca/i],
H:['Health food','organic wholefoods health food',/whole ?foods?|organic|health|natural|holland|better food|roots|harvest|wild oats|eco fresh/i],
D:['Deli','deli delicatessen italian french spanish cheese',/deli\b|delicat|ital|french|spanish|cheese|fromag|fruttiv/i]};
// How each chain's prices compare with the average of the eight that Which? tracks: its 83-item basket, November 2026.
// lv = price level without a card, card = price level with the loyalty card, src 1 = from Which?, 0 = our rough guess.
const W=177.7,CHAINS={
aldi:{n:'Aldi',lv:151.14/W,src:1,buy:'https://www.aldi.co.uk/results?q='},
lidl:{n:'Lidl',lv:151.88/W,src:1,cn:'Lidl Plus',buy:'https://www.lidl.co.uk/q/search?q='},
asda:{n:'Asda',lv:174.62/W,src:1,cn:'Asda Rewards',buy:'https://www.asda.com/groceries/search/'},
tesco:{n:'Tesco',lv:182.07/W,card:177.29/W,src:1,cn:'Clubcard',buy:'https://www.tesco.com/shop/en-GB/search?query='},
sainsburys:{n:'Sainsbury’s',lv:187.19/W,card:178.19/W,src:1,cn:'Nectar',buy:'https://www.sainsburys.co.uk/groceries/search?searchTerm='},
morrisons:{n:'Morrisons',lv:179.33/W,card:178.78/W,src:1,cn:'More Card',buy:'https://groceries.morrisons.com/search?q='},
waitrose:{n:'Waitrose',lv:212.48/W,src:1,cn:'myWaitrose',buy:'https://www.waitrose.com/ecom/shop/search?searchTerm='},
iceland:{n:'Iceland',lv:1,src:0,cn:'Bonus Card',buy:'https://www.iceland.co.uk/search?q='},
farmfoods:{n:'Farmfoods',lv:.95,src:0},coop:{n:'Co-op',lv:1.2,src:0,cn:'Membership'},ms:{n:'M&S Food',lv:1.2,src:0},
spar:{n:'Spar',lv:1.25,src:0},budgens:{n:'Budgens',lv:1.25,src:0}};
const TYPES={big:'Supermarkets',small:'Small supermarkets',budget:'Budget',world:'World food',local:'Corner shops and independents',butcher:'Butchers',fishmonger:'Fishmongers',greengrocer:'Greengrocers',bakery:'Bakeries',deli:'Delis',health:'Health food'};
// What a corner shop nearly always has. Other everyday groceries there are marked "may have it".
const CORNER=new Set('milk whole-milk butter cheddar eggs yoghurt bread wholemeal-bread bread-rolls bananas apples onions potatoes tomatoes bacon cooked-ham pasta beans chopped tuna rice sugar flour vegetable-oil table-salt soup instant-noodles tomato-ketchup mayonnaise cornflakes jam crisps biscuits milk-chocolate sweets chewing-gum peanuts pizza icecream chips tea coffee juice squash cola lemonade still-water energy-drink beer cider red-wine white-wine looroll kitchen-roll washup washing-powder bin-bags batteries toothpaste shampoo paracetamol sanitary-towels nappies baby-wipes dog-food cat-food'.split(' '));
// Discounts found on the web. until = last day, or empty when it has no end date.
const OFFERS=[
{c:'tesco',t:'3 for 2 on frozen party food',d:'With a Clubcard, on chosen packs.',k:'deal',until:'2027-01-02',u:'https://www.tesco.com/shop/en-GB/browse/groceries-and-essentials/new-year-party/all',s:'Tesco'},
{c:'asda',t:'7 for £10 on party food',d:'On chosen packs. No card needed.',k:'deal',until:'2026-12-31',u:'https://www.thinkmoney.co.uk/blog/christmas-party-food-on-a-budget-what-can-pound10-get-you-at-asda-iceland-tesco-a/',s:'thinkmoney'},
{c:'iceland',t:'10% off for over-60s, every Tuesday',d:'Scan a registered Bonus Card in store and show ID. Alcohol and carrier bags are left out. Food Warehouse too.',k:'who',day:2,u:'https://mybonuscard.iceland.co.uk/',s:'Iceland'},
{c:'sainsburys',t:'Nectar Prices',d:'Saved £9.00 on an 83-item shop in November 2026, the most of any supermarket card Which? tested.',k:'card',u:'https://www.which.co.uk/news/article/cheapest-supermarket-of-the-month-ag3nQ4J0v6ht',s:'Which?'},
{c:'tesco',t:'Clubcard Prices',d:'Saved £4.78 on the same 83-item shop.',k:'card',u:'https://www.which.co.uk/news/article/cheapest-supermarket-of-the-month-ag3nQ4J0v6ht',s:'Which?'},
{c:'tesco',t:'Heinz ketchup and mayonnaise, 2 for £6 or 4 for £10',d:'With a Clubcard. The listing gave no end date, so check the shelf label.',k:'deal',u:'https://www.lovemoney.com/news/47996/supermarket-bargains-deals',s:'lovemoney'},
{c:'morrisons',t:'More Card prices',d:'Saved 55p on the same 83-item shop, so choose Morrisons for its shelf prices, not the card.',k:'card',u:'https://www.which.co.uk/news/article/cheapest-supermarket-of-the-month-ag3nQ4J0v6ht',s:'Which?'},
{c:'lidl',t:'Lidl Plus weekly offers and points',d:'The same weekly offers for every member, and 1 point for each £1 spent.',k:'card',u:'https://www.lidl.co.uk/c/store/lidl-plus-offers-current/a10053222',s:'Lidl'},
{c:'aldi',t:'Super 6 fruit and veg',d:'Six fruit and veg at low prices, changed every two weeks. No card needed.',k:'deal',u:'https://www.aldi.co.uk/super-6',s:'Aldi'},
{c:'asda',t:'Asda Rewards',d:'No members-only prices. You earn Asda Pounds on chosen products, to spend later.',k:'card',u:'https://www.which.co.uk/reviews/supermarkets/article/loyalty-schemes-compared-a4ERY9a5NFJd',s:'Which?'},
{c:'coop',t:'Member Prices',d:'Taken off at the till when you scan your membership, which costs £1 to join. Not at independent co-operatives or franchise shops.',k:'card',u:'https://www.coop.co.uk/membership',s:'Co-op'},
{c:'coop',t:'10% off for students',d:'With TOTUM, or a Young Scot card in Scotland. The details we found are a few years old, so ask in store.',k:'who',u:'https://www.coop.co.uk/in-store-services/student-discount',s:'Co-op'},
{c:'',t:'NHS Healthy Start card',d:'Money every four weeks for milk, fruit, veg and pulses, for families on a low income who are pregnant or have young children.',k:'who',u:'https://www.healthystart.nhs.uk/how-to-apply/',s:'the NHS'},
{c:'',t:'Yellow sticker reductions',d:'There is no fixed time. At Aldi and M&S they tend to be near closing. Elsewhere each shop decides.',k:'deal',u:'https://www.which.co.uk/news/article/best-times-of-day-to-get-yellow-sticker-supermarket-bargains-revealed-aRzv22f0s7Lt',s:'Which?'}];
const AREAS={"Central London":[51.5145,-.127],"Brixton, London":[51.4627,-.1145],"Stratford, London":[51.5416,-.0035],"Croydon":[51.3745,-.099],"Birmingham":[52.4796,-1.9026],"Manchester":[53.4808,-2.2426],"Leeds":[53.7975,-1.5437],"Liverpool":[53.407,-2.985],"Bristol":[51.4553,-2.592],"Bournemouth":[50.7205,-1.8795],"Nottingham":[52.954,-1.15],"Sheffield":[53.3805,-1.4702],"Newcastle":[54.9738,-1.6131],"Glasgow":[55.8609,-4.2514],"Edinburgh":[55.95,-3.19],"Cardiff":[51.48,-3.178],"Belfast":[54.597,-5.93]};
