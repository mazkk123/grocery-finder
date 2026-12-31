const CATALOG=`# Every grocery the app knows. One a line, under its category. Add a line to add a grocery.
# name | pack | price £ | 1 official ONS average, 0 rough guess | who stocks it | other words to find it by | id, if it is not just the name in lower case
# who stocks it: 0 everyday, 1 larger supermarkets and the right specialist, 2 specialists only. Letters add shops: A Asian, F African and Caribbean, T Turkish and Middle Eastern, I Indian and South Asian, P Polish and East European, L Latin American, H health food, D deli
== fruit
Bananas|1 kg|1.13|1|0||bananas
Apples|1 kg|2.26|1|0|gala braeburn pink lady|apples
Cooking apples|1 kg|2.30|0|1|bramley
Oranges|4|2.08|1|0|citrus|oranges
Easy peelers|600 g|1.60|0|0|satsumas clementines tangerines mandarins citrus
Lemons|4|1.48|1|0|citrus
Limes|4|1.10|0|0|citrus
Grapefruit|1|.70|0|1|citrus
Pears|1 kg|2.46|1|0|conference
Grapes|500 g|2.33|1|0|seedless red green
Strawberries|400 g|3.77|1|0|berries
Blueberries|200 g|2.20|0|0|berries
Raspberries|200 g|2.40|0|1|berries
Blackberries|200 g|2.40|0|1|berries
Cherries|300 g|3.00|0|1|
Plums|400 g|1.80|0|1|
Peaches|4|2.00|0|1|nectarines stone fruit
Apricots|320 g|2.20|0|1|stone fruit
Kiwis|6|1.60|0|0|kiwi fruit
Pineapple|1|1.40|0|0|tropical
Mango|1|1.10|0|0|tropical alphonso
Papaya|1|2.20|0|2AFIL|tropical pawpaw
Melon|1|2.20|0|0|galia honeydew cantaloupe
Watermelon|1|3.50|0|1AFTI|melon
Pomegranate|1|1.10|0|1TI|
Avocados|2|2.10|1|0|avocado
Figs|4|2.00|0|1T|
Dates|200 g|1.90|0|1TI|medjool ramadan
Passion fruit|3|1.50|0|1|tropical
Lychees|250 g|2.80|0|2A|tropical
Coconut|1|1.20|0|1AFI|tropical
Rhubarb|400 g|2.20|0|1|
Dragon fruit|1|3.00|0|2A|pitaya tropical
Jackfruit|1 kg|6.00|0|2AFI|tropical
Guava|500 g|3.50|0|2AFIL|tropical
== veg
Tomatoes|330 g|1.32|1|0|salad|tomatoes
Cherry tomatoes|250 g|1.00|0|0|salad
Potatoes|2 kg|1.98|1|0|white maris piper king edward|potatoes
Baby potatoes|1 kg|1.30|0|0|new salad potatoes
Sweet potatoes|1 kg|1.40|0|0|
Onions|1 kg|1.14|1|0|brown|onions
Red onions|1 kg|1.20|0|0|
Spring onions|1 bunch|.65|0|0|scallions salad
Shallots|400 g|1.20|0|1|
Garlic|4 bulbs|1.00|0|0|
Ginger|150 g|.65|0|0|root spice
Carrots|1 kg|.89|1|0||carrots
Parsnips|500 g|.80|0|1|roast root
Swede|1|.90|0|1|turnip root
Beetroot|500 g|.80|0|1|salad root
Celery|1|.80|0|0|salad
Broccoli|1 head|.90|0|0||broccoli
Cauliflower|1|1.40|1|0|
White cabbage|1|1.01|1|0|
Red cabbage|1|1.10|0|1|
Savoy cabbage|1|.95|0|0|greens
Brussels sprouts|500 g|1.20|0|1|greens christmas
Kale|250 g|1.10|0|1|greens cavolo nero
Spinach|250 g|1.30|0|0|greens leaves
Peppers|3|1.75|0|0|bell red yellow green capsicum|peppers
Chillies|65 g|.65|0|0|chilli hot pepper
Scotch bonnet|100 g|1.20|0|1FI|chilli hot pepper
Cucumber|1|1.04|1|0|salad
Lettuce|1|1.02|1|0|iceberg romaine gem salad|lettuce
Salad leaves|120 g|1.20|0|0|bag rocket mixed
Rocket|80 g|1.00|0|1|salad arugula
Radishes|240 g|.70|0|1|salad
Mushrooms|250 g|.98|1|0|button chestnut|mushrooms
Shiitake mushrooms|125 g|1.90|0|1A|
Courgettes|3|1.40|0|0|zucchini
Aubergine|1|.90|0|0|eggplant brinjal
Butternut squash|1|1.60|0|1|pumpkin
Leeks|3|1.50|0|0|
Green beans|220 g|1.20|0|0|fine
Sugar snap peas|160 g|1.40|0|1|mangetout
Asparagus|220 g|2.20|0|1|
Sweetcorn|2 cobs|1.40|0|1|corn on the cob
Pak choi|250 g|1.20|0|1A|bok choy greens
Chinese leaf|1|1.40|0|1A|napa cabbage
Bean sprouts|300 g|1.00|0|1A|chinese stir fry beansprouts
Enoki mushrooms|100 g|1.20|0|2A|chinese japanese
Fennel|1|1.00|0|1|
Okra|200 g|1.60|0|1AFTI|ladies fingers bhindi
Plantain|1|.60|0|1AFIL|green banana yellow
Yam|1 kg|3.20|0|2AF|root
Cassava|1 kg|2.80|0|2AFL|yuca mandioca root
Bitter melon|500 g|2.50|0|2AI|karela
Mooli|1|1.50|0|2AFI|daikon white radish
Fresh parsley|30 g|.65|0|0|herbs
Fresh coriander|30 g|.65|0|0|herbs cilantro dhania
Fresh basil|30 g|.75|0|0|herbs
Fresh mint|30 g|.65|0|0|herbs
Fresh thyme|20 g|.65|0|1|herbs
Fresh rosemary|20 g|.65|0|1|herbs
Curry leaves|1 bunch|.90|0|2I|herbs
== dairy
Semi-skimmed milk|4 pints|1.86|0|0|fresh green|milk
Whole milk|4 pints|1.86|1|0|full fat blue
Skimmed milk|4 pints|1.86|0|0|red
Lactose-free milk|1 litre|1.70|0|1|free from
Goat’s milk|1 litre|2.30|0|1|
Kefir|500 ml|1.80|0|1TPH|fermented
Butter|250 g|2.25|1|0|salted unsalted|butter
Spreadable butter|500 g|3.80|0|0|lurpak
Margarine|500 g|2.12|1|0|spread flora
Ghee|500 g|6.00|0|1ATI|clarified butter
Cheddar|400 g|3.43|1|0|cheese mature mild|cheddar
Mozzarella|125 g|.90|0|0|cheese
Grated cheese|250 g|2.40|0|0|
Parmesan|200 g|4.00|0|1D|cheese italian grana padano
Feta|200 g|2.00|0|0TD|cheese greek
Halloumi|225 g|2.70|0|0TD|cheese grilling
Paneer|225 g|2.20|0|1I|cheese indian
Brie|200 g|1.90|0|1D|cheese french
Camembert|250 g|2.30|0|1D|cheese french
Goat’s cheese|100 g|1.80|0|1D|cheese
Stilton|200 g|2.30|0|1D|blue cheese
Red Leicester|400 g|3.40|0|1D|cheese
Cream cheese|200 g|1.40|0|0|soft philadelphia
Cottage cheese|300 g|1.40|0|0|
Mascarpone|250 g|1.80|0|1D|cheese italian
Ricotta|250 g|1.60|0|1D|cheese italian
Yoghurt|150 g pot|.77|1|0|yogurt fruit|yoghurt
Greek yoghurt|500 g|1.90|0|0|yogurt natural strained
Natural yoghurt|500 g|1.10|0|0|yogurt plain
Single cream|300 ml|1.71|1|0|pouring
Double cream|300 ml|1.90|0|0|whipping
Crème fraîche|300 ml|1.50|0|0|sour cream
Soured cream|300 ml|1.05|0|0|sour
Free-range eggs|12|3.95|1|0||eggs
Fresh custard|500 g|1.50|0|1|dessert
== bakery
Sliced white bread|800 g loaf|1.33|1|0|bread toast|bread
Wholemeal bread|800 g loaf|1.29|1|0|brown
Sourdough|400 g|2.60|0|1|bread loaf artisan
Seeded bread|800 g loaf|1.70|0|0|granary
Rye bread|500 g|1.90|0|1P|dark
Baguette|1|.90|0|0|french stick bread
Ciabatta|2|1.10|0|1|italian bread
Focaccia|1|2.20|0|1D|italian bread
Bread rolls|6|1.10|0|0|baps cobs buns
Burger buns|6|1.20|0|0|brioche
Hot dog rolls|6|1.10|0|0|finger
Pitta bread|6|.75|0|0T|pita
Naan|2|1.30|0|0I|bread indian
Chapatis|8|1.50|0|1I|roti flatbread
Tortilla wraps|8|1.30|0|0L|flatbread|wraps
Turkish bread|1|1.40|0|2T|pide bazlama flatbread
Bagels|5|1.40|0|0|new york|bagels
Crumpets|6|.85|0|0|
English muffins|4|1.00|0|0|breakfast
Croissants|4|1.60|0|0|pastry
Pains au chocolat|4|1.80|0|0|pastry
Cinnamon buns|2|2.60|0|1|pastry roll
Doughnuts|5|1.20|0|0|donuts
Scones|4|1.40|0|1|cream tea
Sausage rolls|4|2.20|0|0|savoury pastry
Cake|1|3.50|0|0|victoria sponge birthday
Cupcakes|4|2.80|0|1|cake muffins fairy
Hard dough bread|800 g loaf|2.40|0|2F|hardo jamaican caribbean
Baklava|250 g|3.50|0|2T|pastry sweet
== meat
Chicken breast fillets|600 g|5.42|1|0|poultry halal|chicken
Chicken thighs|1 kg|3.20|0|0|poultry halal
Chicken drumsticks|1 kg|2.60|0|0|poultry halal legs
Chicken wings|1 kg|2.80|0|1|poultry halal
Whole chicken|1.5 kg|6.77|1|0|poultry roast halal
Turkey mince|500 g|3.60|0|1|poultry
Duck|1|14.00|0|1A|poultry whole breast
Beef mince|500 g|5.44|1|0|ground halal|mince
Beef steak|225 g|5.19|1|0|sirloin rump ribeye halal
Diced beef|400 g|5.80|0|0|stewing casserole halal
Beef joint|1 kg|14.00|0|1|roast topside silverside
Beef burgers|4|3.80|0|0|patties
Oxtail|1 kg|13.00|0|1F|beef stew caribbean halal
Lamb chops|400 g|8.42|1|1TI|halal cutlets
Lamb mince|500 g|6.80|0|1TI|halal ground
Diced lamb|400 g|7.80|0|1TI|halal curry
Leg of lamb|2 kg|26.00|0|1TI|halal roast joint
Goat meat|1 kg|13.00|0|2FI|halal mutton curry
Pork chops|500 g|4.00|0|0|
Pork belly|600 g|5.00|0|1A|
Pork shoulder|1.5 kg|8.00|0|1|roast joint pulled
Gammon joint|1 kg|8.89|1|1|ham pork roast
Pork sausages|400 g|2.78|1|0|cumberland lincolnshire bangers|sausages
Chicken sausages|400 g|3.20|0|1T|halal
Bacon|300 g|2.57|1|0|rashers back smoked streaky pork|bacon
Cooked ham|120 g|2.00|0|0|sliced sandwich pork
Cooked chicken slices|150 g|2.20|0|0|sandwich poultry
Salami|100 g|1.80|0|0DP|sliced continental
Chorizo|225 g|2.80|0|0D|spanish sausage
Prosciutto|80 g|2.60|0|1D|parma ham italian
Kielbasa|400 g|4.50|0|1P|polish sausage smoked
Sucuk|250 g|4.50|0|2T|turkish sausage halal
Black pudding|230 g|1.30|0|1|
Liver|300 g|1.40|0|1|lamb chicken offal halal
== fish
Salmon fillets|240 g|5.30|1|0||salmon
Smoked salmon|100 g|3.60|0|0|
Cod fillets|280 g|7.16|1|1|white fish
Haddock fillets|280 g|6.00|0|1|white fish smoked
Sea bass|2 fillets|4.50|0|1T|whole
Mackerel|250 g|3.00|0|0|smoked
Tuna steaks|240 g|5.50|0|1|
Trout|250 g|4.50|0|1|
Fresh prawns|150 g|3.40|0|0|shrimp king seafood shellfish
Mussels|1 kg|4.50|0|1|seafood shellfish
Squid|300 g|5.00|0|1A|calamari seafood
Crab|100 g|4.50|0|1A|seafood shellfish
Tilapia|1 kg|7.00|0|2AFI|whole fish
Red snapper|1 kg|12.00|0|2AF|whole fish
Salt fish|300 g|5.00|0|2F|dried cod saltfish bacalhau
== free
Tofu|280 g|2.00|0|1A|soya vegan vegetarian protein|tofu
Tempeh|200 g|2.60|0|1AH|soya vegan vegetarian
Vegetarian sausages|300 g|2.60|0|0|meat free vegan veggie
Vegetarian mince|300 g|2.60|0|1|meat free vegan veggie quorn
Veggie burgers|4|2.70|0|0|meat free vegan
Falafel|200 g|2.00|0|0T|vegan vegetarian
Oat milk|1 litre|1.60|0|0|vegan plant dairy free|oatmilk
Soya milk|1 litre|1.10|0|0A|vegan plant dairy free
Almond milk|1 litre|1.50|0|0|vegan plant dairy free
Coconut milk drink|1 litre|1.60|0|1|vegan plant dairy free
Vegan cheese|200 g|2.50|0|1H|dairy free
Dairy-free yoghurt|500 g|2.00|0|1H|vegan soya coconut
Gluten-free bread|500 g|3.00|0|1H|free from coeliac
Gluten-free pasta|500 g|1.40|0|1H|free from coeliac corn
Nutritional yeast|125 g|3.20|0|1H|vegan
== cupboard
Dried pasta|500 g|.99|1|0|penne fusilli|pasta
Spaghetti|500 g|.99|1|0|pasta
Lasagne sheets|500 g|1.10|0|0|pasta
Fresh pasta|300 g|1.90|0|1D|ravioli tortellini
Basmati rice|750 g|1.90|1|0AI|white long grain|rice
Long grain rice|1 kg|1.10|0|0A|white
Brown rice|1 kg|2.20|0|1H|wholegrain
Jasmine rice|1 kg|2.60|0|1A|thai fragrant
Risotto rice|500 g|1.60|0|1D|arborio
Microwave rice|250 g|1.10|0|0|pouch
Egg noodles|250 g|1.10|0|0A|chinese
Rice noodles|250 g|1.50|0|1A|vermicelli
Udon noodles|200 g|1.60|0|1A|japanese
Rice paper|400 g|3.00|0|2A|vietnamese summer roll wrappers
Instant noodles|5 packs|2.60|0|0A|ramen indomie pot
Couscous|500 g|1.20|0|0T|
Bulgur wheat|500 g|1.40|0|1T|
Quinoa|300 g|2.00|0|1H|
Red lentils|500 g|1.30|0|0TI|pulses dal
Chickpeas|400 g tin|.50|0|0TI|pulses garbanzo
Kidney beans|400 g tin|.60|0|0FL|pulses
Black beans|400 g tin|.75|0|1L|pulses
Butter beans|400 g tin|.75|0|0|pulses lima
Baked beans|400 g tin|.80|0|0|heinz|beans
Tinned tomatoes|400 g tin|.65|1|0|chopped plum|chopped
Passata|500 g|.80|0|0|tomato
Tomato purée|200 g|.80|0|0|paste
Tinned sweetcorn|325 g tin|.80|0|0|corn
Tinned tuna|150 g tin|1.09|1|0|fish|tuna
Sardines|120 g tin|.75|0|0|fish tinned
Soup|400 g tin|1.10|0|0|tomato chicken
Coconut milk|400 ml tin|1.10|0|0AFI|tinned curry
Tinned peaches|400 g tin|1.00|0|0|fruit
Plain flour|1.5 kg|.95|0|0|baking|flour
Self-raising flour|1.5 kg|.95|0|0|baking
Bread flour|1.5 kg|1.35|0|0|baking strong
Chapati flour|1.5 kg|2.20|0|1I|atta
Cornflour|250 g|1.10|0|0|starch
White sugar|1 kg|1.15|1|0|granulated caster|sugar
Brown sugar|500 g|1.50|0|0|demerara muscovado
Icing sugar|500 g|1.40|0|0|baking
Baking powder|170 g|1.20|0|0|raising
Dried yeast|56 g|1.10|0|0|baking
Olive oil|750 ml|6.65|1|0TD|extra virgin|oil
Vegetable oil|1 litre|2.00|0|0|rapeseed cooking
Sunflower oil|1 litre|2.10|0|0TP|cooking
Coconut oil|300 ml|3.00|0|1H|
Sesame oil|250 ml|2.60|0|1A|
Palm oil|500 ml|3.80|0|2F|red
Vinegar|568 ml|.70|0|0|malt
Balsamic vinegar|250 ml|1.60|0|0D|
Table salt|750 g|.75|0|0|sea
Black pepper|50 g|1.40|0|0|peppercorns
Stock cubes|10|1.50|0|0|oxo knorr bouillon
Gravy granules|200 g|1.60|0|0|bisto
Curry powder|80 g|1.20|0|0I|spice masala
Turmeric|50 g|1.00|0|0I|spice haldi
Cumin|40 g|1.00|0|0TI|spice jeera
Paprika|45 g|1.00|0|0T|spice smoked
Cinnamon|40 g|1.10|0|0|spice
Mixed herbs|15 g|.90|0|0|dried oregano
Tomato ketchup|460 g|1.60|0|0|sauce heinz
Mayonnaise|400 g|1.30|0|0|sauce hellmanns
Mustard|185 g|1.00|0|0|sauce dijon english
Brown sauce|450 g|1.90|0|0|hp
Soy sauce|150 ml|1.20|0|0A|dark light
Oyster sauce|250 ml|2.00|0|1A|
Hoisin sauce|250 ml|2.00|0|1A|chinese duck
Black bean sauce|350 g|2.40|0|1A|chinese fermented
Chilli oil|210 g|3.50|0|1A|chinese chilli crisp lao gan ma
Doubanjiang|368 g|3.20|0|2A|chinese chilli bean paste sichuan
Shaoxing wine|640 ml|4.50|0|2A|chinese cooking rice wine alcohol
Rice vinegar|150 ml|1.80|0|1A|chinese japanese sushi
Sichuan peppercorns|50 g|2.50|0|2A|chinese spice szechuan
Star anise|50 g|2.00|0|1A|chinese spice
Five spice|40 g|1.20|0|0A|chinese spice powder
Fish sauce|200 ml|2.00|0|1A|thai
Sweet chilli sauce|300 ml|1.50|0|0A|
Sriracha|435 ml|3.50|0|1A|hot chilli sauce
Miso paste|300 g|3.50|0|1A|japanese
Nori sheets|10|3.00|0|1A|seaweed sushi
Kimchi|300 g|3.50|0|1A|korean fermented
Gochujang|500 g|4.00|0|1A|korean chilli paste
Pesto|190 g|1.40|0|0D|basil green red
Pasta sauce|500 g|1.50|0|0|bolognese dolmio
Curry sauce|440 g|1.60|0|0I|jar korma tikka
Curry paste|180 g|1.90|0|0AI|thai red green
Houmous|200 g|1.30|0|0T|hummus dip chickpea
Tahini|300 g|3.00|0|1TH|sesame
Olives|330 g|1.80|0|0TD|green black
Gherkins|680 g|1.70|0|0P|pickled cucumber
Pickled onions|440 g|1.50|0|0|
Sauerkraut|680 g|1.90|0|1P|pickled cabbage
Gari|1 kg|3.50|0|2F|cassava garri african
Fufu flour|680 g|4.00|0|2F|pounded yam african
Ackee|540 g tin|7.00|0|2F|jamaican caribbean
Vine leaves|400 g|3.00|0|2T|dolma stuffed
Pierogi|400 g|3.00|0|2P|dumplings polish
Tortilla chips and salsa|1|2.60|0|0L|nachos dip
== breakfast
Porridge oats|1 kg|1.10|0|0|oatmeal rolled|oats
Cornflakes|500 g|2.20|1|0|cereal
Wheat biscuits|24|2.40|0|0|weetabix cereal
Granola|500 g|2.00|0|0H|cereal
Muesli|750 g|1.90|0|0H|cereal
Sugary cereal|500 g|2.44|1|0|frosted chocolate kids
Peanut butter|340 g|1.60|0|0|spread|peanut
Jam|400 g|1.64|1|0|strawberry raspberry conserve
Marmalade|454 g|1.50|0|0|orange
Honey|340 g|1.60|0|0H|
Chocolate spread|400 g|2.60|0|0|nutella hazelnut
Yeast extract|125 g|2.60|0|0H|marmite vegemite
Maple syrup|250 ml|3.80|0|1|
Pancakes|6|1.10|0|0|scotch
== snacks
Crisps|150 g|1.84|1|0|potato multipack walkers
Tortilla chips|200 g|.90|0|0L|nachos doritos
Popcorn|100 g|1.20|0|0|
Mixed nuts|200 g|2.60|0|0H|cashews almonds
Almonds|200 g|2.40|0|0HT|nuts
Cashews|200 g|2.60|0|0HI|nuts
Peanuts|200 g|1.00|0|0|nuts salted
Raisins|500 g|1.80|0|0|dried fruit sultanas
Dried apricots|250 g|1.90|0|0HT|fruit
Biscuits|250 g|1.27|1|0|digestives hobnobs
Cookies|200 g|1.40|0|0|chocolate chip
Shortbread|160 g|1.70|0|0|biscuits scottish
Crackers|300 g|1.30|0|0|cream jacobs cheese
Rice cakes|130 g|1.10|0|0H|snack
Oatcakes|250 g|1.40|0|0H|scottish crackers
Cereal bars|6|1.80|0|0H|granola snack
Milk chocolate|150 g|2.47|1|0|bar cadbury
Dark chocolate|100 g|1.50|0|0|bar
Sweets|160 g|1.40|0|0|haribo candy gummy
Chewing gum|10|.70|0|0|mint
Pork pie|440 g|3.00|0|1D|savoury
== frozen
Frozen peas|900 g|1.75|0|0|vegetables|peas
Frozen mixed vegetables|1 kg|1.60|0|0|veg
Frozen sweetcorn|1 kg|1.70|0|0|corn
Frozen berries|350 g|2.40|0|0|fruit smoothie
Frozen chips|1.2 kg|2.68|1|0|fries oven|chips
Potato wedges|750 g|1.90|0|0|chips
Hash browns|700 g|2.20|0|0|potato breakfast
Roast potatoes|1 kg|2.00|0|0|
Fish fingers|300 g|3.19|1|0|breaded|fishfingers
Breaded fish|4|4.00|0|0|battered cod haddock
Chicken nuggets|450 g|2.50|0|0|breaded kids
Chicken kievs|2|2.80|0|0|breaded garlic
Frozen prawns|250 g|5.18|1|0A|shrimp seafood
Pizza|450 g|3.63|1|0|margherita pepperoni|pizza
Garlic bread|2|1.40|0|0|baguette
Yorkshire puddings|12|1.30|0|0|roast
Frozen samosas|12|2.50|0|1I|indian snack
Dumplings|400 g|3.50|0|1A|gyoza dim sum
Spring rolls|12|2.50|0|1A|chinese snack
Prawn crackers|60 g|1.20|0|0A|chinese snack
Bao buns|6|3.50|0|1A|chinese steamed mantou
Wonton wrappers|250 g|2.50|0|2A|chinese pastry dumpling skins
Vanilla ice cream|1 litre|2.20|0|0|dessert|icecream
Ice lollies|6|1.80|0|0|dessert
Puff pastry|500 g|1.90|0|0|baking
Frozen lasagne|400 g|2.40|0|0|ready meal
== drinks
Tea bags|240 g|2.53|1|0|black yorkshire pg|tea
Green tea|20 bags|1.40|0|0AH|
Jasmine tea|100 g|3.00|0|1A|chinese loose leaf
Herbal tea|20 bags|1.60|0|0H|peppermint chamomile
Instant coffee|100 g jar|3.49|1|0|nescafe|coffee
Ground coffee|227 g|4.00|0|0D|cafetiere filter
Coffee beans|1 kg|13.00|0|1D|whole
Hot chocolate|300 g|2.60|0|0|cocoa cadbury
Orange juice|1 litre|1.70|0|0|smooth|juice
Apple juice|1 litre|1.40|0|0|
Smoothie|750 ml|3.00|0|1|innocent fruit
Squash|1 litre|1.50|0|0|cordial robinsons dilute
Cola|2 litres|1.40|0|0|coke pepsi fizzy
Lemonade|2 litres|.80|0|0|fizzy sprite
Tonic water|1 litre|1.10|0|0|mixer
Still water|6 x 500 ml|1.60|0|0|bottled mineral
Sparkling water|2 litres|.65|0|0|fizzy mineral
Energy drink|500 ml|1.50|0|0|red bull monster
Coconut water|1 litre|2.60|0|1AFH|
Beer|4 x 440 ml|5.00|0|0|lager ale cans alcohol
Cider|4 x 440 ml|5.00|0|0|alcohol
Red wine|75 cl|7.50|0|0D|alcohol bottle
White wine|75 cl|7.50|0|0D|alcohol bottle
Rosé wine|75 cl|7.50|0|0D|alcohol bottle pink|rose-wine
Prosecco|75 cl|8.00|0|0D|alcohol sparkling wine fizz bottle
Champagne|75 cl|25.00|0|1D|alcohol sparkling wine fizz bottle
Stout|4 x 440 ml|5.80|0|0|alcohol guinness beer cans
Vodka|70 cl|16.00|0|0|alcohol spirit smirnoff bottle
Gin|70 cl|17.00|0|0|alcohol spirit gordons bottle
Whisky|70 cl|18.00|0|0|alcohol spirit scotch whiskey bourbon bottle
Rum|70 cl|17.00|0|0|alcohol spirit white dark spiced bottle
Brandy|70 cl|17.00|0|0|alcohol spirit cognac bottle
Sake|72 cl|14.00|0|2A|alcohol japanese rice wine
Soju|350 ml|5.00|0|2A|alcohol korean spirit
Baijiu|50 cl|18.00|0|2A|alcohol chinese spirit
Alcohol-free beer|4 x 330 ml|3.80|0|1|lager
== home
Toilet roll|9 rolls|4.50|0|0|loo paper tissue andrex|looroll
Kitchen roll|2 rolls|1.90|0|0|paper towels
Tissues|1 box|1.10|0|0|kleenex
Washing-up liquid|500 ml|.95|0|0|fairy dish|washup
Dishwasher tablets|30|4.00|0|0|finish
Laundry capsules|20 washes|4.50|0|0|washing detergent pods|laundry
Washing powder|22 washes|4.50|0|0|laundry detergent persil
Fabric softener|1 litre|2.20|0|0|conditioner comfort laundry
Bleach|750 ml|.80|0|0|domestos toilet
Surface cleaner|750 ml|1.40|0|0|spray antibacterial
Sponges|6|1.00|0|0|scourers
Bin bags|20|2.00|0|0|refuse sacks
Kitchen foil|10 m|1.60|0|0|aluminium tin
Cling film|50 m|1.60|0|0|plastic wrap
Batteries|4 AA|3.00|0|0|
Light bulbs|1|2.50|0|1|led
== care
Shampoo|400 ml|2.20|0|0|hair
Conditioner|400 ml|2.20|0|0|hair
Shower gel|250 ml|1.30|0|0|body wash
Bar soap|4|1.60|0|0|hand
Hand wash|250 ml|1.00|0|0|soap liquid
Toothpaste|75 ml|1.50|0|0|colgate
Toothbrushes|2|1.80|0|0|
Deodorant|150 ml|2.00|0|0|antiperspirant
Razors|5|2.20|0|0|shaving
Sanitary towels|14|1.20|0|0|pads period
Tampons|20|1.90|0|0|period
Plasters|20|1.20|0|0|first aid
Paracetamol|16|.45|0|0|painkillers tablets
Moisturiser|200 ml|2.50|0|0|cream lotion
Sun cream|200 ml|4.50|0|1|sunscreen spf
Vitamins|30|2.20|0|0H|supplements multivitamin
== baby
Nappies|40|4.50|0|0|diapers pampers
Baby wipes|60|.90|0|0|
Baby formula|800 g|10.50|0|0|infant milk aptamil
Baby food|1 pouch|1.00|0|0|puree weaning
Dog food|12 tins|8.50|0|0|pet
Cat food|12 pouches|4.80|0|0|pet
Cat litter|10 litres|4.00|0|0|pet`;
