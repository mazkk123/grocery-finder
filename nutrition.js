// Made by tools/nutrition.py. For each grocery: serving in grams, what that is, the food it is based on, then amounts in 100 g:
// kcal, fat, saturates, carbohydrate, sugars, fibre, protein, salt (g); calcium, iron, potassium, magnesium, vitamin C (mg); vitamin D, B12, folate (µg). Blank means not measured.
const NUTR=`bananas|100|1 banana|Bananas, flesh only|81,0.1,0.04,20.3,18.1,1.4,1.2,0,6,0.27,330,27,9,0,0,14
apples|130|1 apple|Apples, eating, raw, flesh and skin|51,0.5,0.12,11.6,11.6,1.2,0.6,0.003,5,0.09,100,4,6,0,0,0
cooking-apples|100|100 g|Apples, cooking, raw, flesh only, peeled|37,0.3,0.06,8.9,8.9,1.7,0.3,0.005,4,0.1,88,3,14,0,0,5
oranges|150|1 orange|Oranges, flesh only|36,0.2,0.05,8.2,8.2,1.2,0.8,0.003,24,0.11,122,8,52,0,0,33
easy-peelers|80|1 large or 2 small|Citrus fruit, soft/easy peelers, flesh only|41,0.2,0.04,9.6,9.6,1.5,0.7,0.003,25,0.09,128,9,42,0,0,19
lemons|20|a squeeze or slice|Lemons, peeled, flesh only|14,0.3,0.1,2.2,2.2,,0.8,0.007,27,0.4,140,9,53,0,0,11
limes|20|a squeeze or slice|Limes, flesh only|9,0.3,0.1,0.8,0.8,,0.7,0.005,23,0.4,130,11,46,0,0,8
grapefruit|120|half|Grapefruit, flesh only, raw|34.077,0.5,0.07,6.94,6.94,0.9,0.888,0.002,23.2,0.09,129,8.21,35,0,0,23
pears|150|1 pear|Pears, raw, flesh and skin|43,0.1,0.01,10.9,10.9,2.7,0.3,0.003,7,0.14,105,5,3,0,0,6
grapes|80|a handful|Grapes, average|65,0.2,0.06,16.1,16.1,1.3,0.7,0.003,10,0.23,215,7,2,0,0,6
strawberries|80|7 strawberries|Strawberries, raw|30,0.5,0.04,6.1,6.1,3.8,0.6,0.003,17,0.25,170,12,57,0,0,61
blueberries|80|a handful|Blueberries|40,0.2,0.02,9.1,9.1,1.5,0.9,0.005,10,0.55,66,5,6,0,0,8
raspberries|80|a handful|Raspberries, raw|25,0.3,0.1,5.1,5.1,3.7,0.8,0,16,0.41,164,16,19,0,0,55
blackberries|80|a handful|Blackberries, raw|27,0.2,0,5.6,5.6,3.4,1.1,0.003,24,0.31,154,18,7,0,0,34
cherries|80|14 cherries|Cherries, flesh and skin, raw|63.15,0.4,0.08,14.6,14.6,1.9,1.2,0,11.5,0.25,238,9.39,3,0,0,3.2
plums|110|2 plums|Plums, Victoria, flesh and skin, raw|39,0.1,0,9.6,9.6,,0.6,0.005,11,0.4,190,7,6,0,0,3
peaches|110|1 peach|Peaches, raw, flesh and skin|33,0.1,0,7.6,7.6,,1,0.003,7,0.4,160,9,31,0,0,3
apricots|105|3 apricots|Apricots, raw, flesh and skin|31,0.1,0,7.2,7.2,,0.9,0.005,15,0.5,270,11,6,0,0,5
kiwis|120|2 kiwis|Kiwi fruit, flesh only, raw|44,0.9,0.07,8.6,8.3,2.7,0.8,0.003,33,0.22,289,13,71,0,0,33
pineapple|80|1 large slice|Pineapple, flesh only, raw|45,0.1,0,11.4,11.4,1.2,0.5,0,14,0.16,121,11,53,0,0,12
mango|80|2 slices|Mangoes, ripe, flesh only, raw|48,0.6,0.15,10.7,10.4,1.1,0.7,0.01,15,0.12,150,9,26,0,0,24
papaya|80|1 slice|Papaya, flesh only, raw|44,0.6,0.19,9.5,9.5,1.8,0.7,0.035,21,0.22,215,17,68,0,0,1
melon|150|1 slice|Melon, flesh only, average|24,0.1,0,5.5,5.5,1.3,0.5,0.043,13,0.23,180,10,16,0,0,7
watermelon|200|1 slice|Melon, watermelon, flesh only|31,0.3,0.1,7.1,7.1,,0.5,0.005,7,0.3,100,8,8,0,0,2
pomegranate|80|3 tablespoons of seeds|Pomegranate, flesh and pips|51,0.2,0,11.8,11.8,,1.3,0.005,12,0.7,240,11,13,0,0,
avocados|75|half|Avocado, Hass, flesh only|171,17.4,4.15,1.8,0.4,3.1,1.8,0.018,19,0.51,583,27,1,0,0,31
figs|80|2 figs|Figs, whole green fruit, raw|43,0.3,0.1,9.5,9.5,,1.3,0.007,38,0.3,200,15,2,0,0,
dates|30|3 dates|Dates, dried, flesh and skin|235,0.6,0.3,58.7,58,7.5,2.4,0.028,68,2.21,727,55,0,0,0,13
passion-fruit|45|3 passion fruit|Passion fruit, flesh and pips|36,0.4,0.1,5.8,5.8,,2.6,0.048,11,1.3,200,29,23,0,0,
lychees|90|6 lychees|Lychees, raw, flesh only|58,0.1,0,14.3,14.3,,0.9,0.003,6,0.5,160,9,45,0,0,
coconut|30|1 piece|Coconut, flesh only, fresh|351,36,31.39,3.7,3.7,,3.2,0.043,13,2.1,370,41,3,0,0,26
rhubarb|80|2 sticks|Rhubarb, stems only, raw|7,0.1,0,0.8,0.8,,0.9,0.007,93,0.3,290,13,6,0,0,7
jackfruit|80|1 handful|Jackfruit, raw|88,0.3,,21.4,20.6,,1.3,0.007,26,0.7,350,25,10,0,0,
guava|80|1 guava|Guava, flesh only, raw|26,0.5,,5,4.9,,0.8,0.013,13,0.4,230,12,230,0,0,
tomatoes|85|1 tomato|Tomatoes, standard, raw|14,0.1,0.03,3,3,1,0.5,0.005,8,0.24,223,8,22,0,0,23
cherry-tomatoes|80|7 tomatoes|Tomatoes, cherry, raw|22,0.5,0.1,3.6,3.6,1.3,1.1,0.01,10,0.34,274,12,15,0,0,24
potatoes|175|3 egg-sized potatoes|Potatoes, old, raw, flesh only|82,0.1,0.03,19.6,0.9,2,1.9,0.005,7,0.32,443,21,14,0,0,13
sweet-potatoes|130|1 sweet potato|Sweet potato, raw, flesh only|87,0.3,0.1,21.3,5.7,,1.2,0.1,24,0.7,370,18,23,0,0,17
onions|80|1 small onion|Onions, raw|35,0.1,0,8,6.2,2.2,1,0.007,30,0.3,138,8,3,0,0,11
red-onions|80|1 small onion|Onions, raw|35,0.1,0,8,6.2,2.2,1,0.007,30,0.3,138,8,3,0,0,11
spring-onions|25|2 or 3|Spring onions, bulbs and tops, raw|23,0.5,0.1,3,2.8,,2,0.018,39,1.9,260,12,26,0,0,54
shallots|30|1 shallot|Shallots, raw|20,0.2,0,3.3,3.3,,1.5,0.025,24,0.8,180,4,13,0,0,17
garlic|4|1 clove|Garlic, raw|98,0.6,0.1,16.3,1.6,,7.9,0.01,19,1.9,620,25,17,0,0,5
ginger|5|1 teaspoon, grated|Ginger, fresh|44,0.8,0.2,8.1,1.7,2,1.8,0.033,16,0.6,415,43,5,0,0,11
carrots|80|1 carrot|Carrots, old, raw|34,0.4,0.1,7.7,7.2,3.9,0.5,0.068,26,0.23,178,7,2,0,0,8
parsnips|80|1 parsnip|Parsnip, raw|64,1.1,0.2,12.5,5.7,4.7,1.8,0.025,41,0.6,450,23,17,0,0,87
swede|80|3 tablespoons|Swede, flesh only, raw|24,0.3,0,5,4.9,,0.7,0.037,53,0.1,170,9,31,0,0,31
beetroot|80|3 small|Beetroot, raw|36,0.1,0,7.6,7,,1.7,0.165,20,1,380,11,5,0,0,150
celery|80|3 sticks|Celery, raw|9,0.1,0,1.4,1.4,1.5,0.5,0.193,41,0.06,304,6,1,0,0,11
broccoli|80|2 spears|Broccoli, green, raw|34,0.6,0.15,3.2,1.9,4,4.3,0.022,48,1.06,397,22,79,0,0,95
cauliflower|80|8 florets|Cauliflower, raw|30,0.4,0.09,4.4,2.9,1.8,2.5,0.018,17,0.42,252,12,56,0,0,55
white-cabbage|80|a sixth|Cabbage, white, raw|24,0.1,0,4.8,4.8,3,1.2,0.018,56,0.39,227,12,47,0,0,84
red-cabbage|80|a sixth|Cabbage, red, raw|21,0.3,0,3.7,3.3,2.9,1.1,0.02,60,0.4,250,9,55,0,0,39
brussels-sprouts|80|8 sprouts|Brussels sprouts, raw|42,1.4,0.3,4.1,3.1,,3.5,0.015,26,0.7,450,8,115,0,0,135
kale|80|4 tablespoons|Curly kale, raw|33,1.6,0.2,1.4,1.3,,3.4,0.107,130,1.7,450,34,110,0,0,120
spinach|80|a cereal bowl, raw|Spinach, baby, raw|16,0.6,0.08,0.2,0,1,2.6,0.075,119,1.89,682,80,29,0,0,161
peppers|80|half|Pepper, capsicum, red, raw|21,0.2,0.05,4.3,4.2,2.2,0.8,0.003,7,0.39,216,11,126,0,0,75
chillies|10|1 chilli|Peppers, capsicum, chilli, red, raw|26,0.3,0,4.2,4.2,,1.8,0.03,16,1,440,21,225,0,0,23
cucumber|80|a 5 cm piece|Cucumber, raw, flesh and skin|14,0.6,,1.2,1.2,0.7,1,0.01,21,0.3,156,10,2,0,0,14
rocket|20|a handful|Rocket, raw|18,0.4,0.07,0,0,1.7,3.6,0.075,216,1.26,326,28,20,0,0,88
radishes|80|10 radishes|Radish, red, flesh and skin, raw|12,0.4,0.2,1.4,1.4,1.1,0.7,0.052,24,0.19,209,6,17,0,0,38
mushrooms|80|4 mushrooms|Mushrooms, white, raw|7,0.2,0.04,0.3,0.3,0.7,1,0.01,3,0.21,378,10,1,0,0,40
courgettes|80|half|Courgette, raw|16,0.2,0.05,2.3,2.2,0.5,1.3,0,27,0.42,341,24,5,0,0,34
aubergine|80|a third|Aubergine, raw|15,0.4,0.1,2.2,2,,0.9,0.005,10,0.3,210,11,4,0,0,18
butternut-squash|80|3 tablespoons|Squash, butternut, raw|36,0.1,0,8.3,4.5,,1.1,0.01,48,0.7,350,34,21,0,0,27
leeks|80|1 leek|Leeks, raw|23,0.2,0.04,4.1,3.8,2.8,1.5,0,52,0.42,230,7,3.1,0,0,33
green-beans|80|4 tablespoons|Beans, green, raw|24,0.4,0.08,3.1,2.2,3.4,2.1,0,52,1.04,286,25,8,0,0,58
sugar-snap-peas|80|a handful|Peas, sugar-snap, raw|34,0.2,,5,3.7,,3.4,0.01,54,0.8,150,25,32,0,0,7
asparagus|80|5 spears|Asparagus, raw|25,0.6,0.1,2,1.9,,2.9,0.003,27,0.7,260,13,12,0,0,175
sweetcorn|80|3 tablespoons|Sweetcorn, kernels, raw|60,1.8,0.2,8.1,2,,3.4,0.003,3,0.7,260,37,8,0,0,41
chinese-leaf|80|a fifth|Cabbage, Chinese, raw|12,0.2,0,1.4,1.4,,1,0.018,54,0.6,230,7,21,0,0,77
bean-sprouts|80|2 handfuls|Beansprouts, mung, raw|31,0.5,0.1,4,2.2,,2.9,0.013,20,1.7,74,18,7,0,0,61
fennel|80|a third|Fennel, Florence, raw|12,0.2,0,1.8,1.7,,0.9,0.028,24,0.3,440,8,5,0,0,42
okra|80|16 pods|Okra, raw|31,1,0.3,3,2.5,,2.8,0.02,160,1.1,330,71,21,0,0,88
plantain|120|half|Plantain, green flesh, raw|117,0.3,0.1,29.4,5.7,,1.1,0.01,9,0.5,500,37,15,0,0,22
yam|130|1 piece|Yam, flesh only, raw|114,0.3,0.1,28.2,0.7,,1.5,0.005,15,0.7,380,15,4,0,0,8
cassava|130|1 piece|Cassava, raw|142,0.2,0.1,36.8,1.5,,0.6,0.013,18,0.5,330,21,31,0,0,19
bitter-melon|80|half|Gourd, karela, raw|11,0.2,,0.8,0,,1.6,0.003,19,1.4,330,31,185,0,0,45
mooli|80|1 piece|Radish, white/mooli, raw|15,0.1,0,2.9,2.9,,0.8,0.068,30,0.4,220,15,24,0,0,38
fresh-parsley|5|1 tablespoon|Parsley, fresh|34,1.3,,2.7,2.3,,3,0.083,200,7.7,760,23,190,0,0,170
fresh-coriander|5|1 tablespoon|Coriander leaves, fresh|18,0.5,,1.2,0.9,2.8,2.1,0.115,67,1.77,521,26,27,0,0,62
fresh-basil|5|1 tablespoon|Basil, fresh|40,0.8,,5.1,,,3.1,0.022,250,5.5,300,11,26,0,0,
fresh-mint|5|1 tablespoon|Mint, fresh|43,0.7,,5.3,,,3.8,0.037,210,9.5,260,,31,0,0,110
milk|200|1 glass|Milk, semi-skimmed, pasteurised, average|46,1.7,1.07,4.7,4.7,0,3.5,0.107,120,0.02,156,11,2,0,0.9,9
whole-milk|200|1 glass|Milk, whole, pasteurised, average|63,3.6,2.29,4.6,4.6,0,3.4,0.105,120,0.02,157,11,2,0,0.9,8
skimmed-milk|200|1 glass|Milk, skimmed, pasteurised, average|34,0.3,0.13,4.8,4.8,0,3.5,0.11,125,0.03,162,11,1,0,0.8,9
goats-milk|200|1 glass|Milk, goats, pasteurised|62,3.7,2.37,4.4,4.4,0,3.1,0.105,100,0.12,170,13,1,0.1,0.1,1
butter|10|2 teaspoons|Butter, salted|744,82.2,52.09,0.6,0.6,0,0.6,1.825,18,0,27,2,0,0.9,0.3,0
spreadable-butter|10|2 teaspoons|Butter, spreadable (75-80% fat)|715,79.1,34.15,0.5,0.5,0,0.4,1.21,11,0.04,16,1,0,0.6,0.1,0
margarine|10|2 teaspoons|Fat spread, reduced fat (62-75%), polyunsaturated|620,68.5,15,0.6,0.6,0,0.4,1.5,,0,,,0,7.5,,0
ghee|10|2 teaspoons|Ghee, butter|878,97.6,58.42,0,0,0,0.1,0.003,1,0,0,0,0,1.1,0,0
cheddar|30|a matchbox-sized piece|Cheese, Cheddar, English|416,34.9,21.68,0.1,0.1,0,25.4,1.808,739,0.3,75,29,0,0.3,2.4,31
mozzarella|30|a quarter of a ball|Cheese, Mozzarella, fresh|257,20.3,13.75,0,0,0,18.6,0.988,362,0,51,15,0,0.2,1.7,20
parmesan|15|2 tablespoons, grated|Cheese, Parmesan, fresh|415,29.7,19.25,0.9,0.9,0,36.2,1.65,1025,0.8,152,41,0,0.3,3.3,12
grated-cheese|30|a small handful|Cheese, Cheddar, English|416,34.9,21.68,0.1,0.1,0,25.4,1.808,739,0.3,75,29,0,0.3,2.4,31
feta|30|a matchbox-sized piece|Cheese, Feta|250,20.2,13.7,1.5,1.5,0,15.6,2.5,360,0.2,95,20,0,0.5,1.1,23
halloumi|60|2 slices|Cheese, Halloumi|313,23.5,16.58,1.7,1.7,0,23.9,3,794,0,88,40,0,0.2,0.5,40
paneer|50|3 cubes|Cheese, Paneer|328,24.5,15.43,0.9,0.9,0,26,0.048,537,0,69,23,0,,,25
brie|30|1 wedge|Cheese, Brie, with outer rind removed|343,29.1,18.2,0,0,0,20.3,1.39,256,0,91,15,0,0.2,0.6,55
camembert|30|1 wedge|Cheese, Camembert|290,22.7,14.2,0,0,0,21.5,1.512,235,0,104,14,0,0.1,1.1,83
goats-cheese|30|1 slice|Cheese, goats milk, full fat, soft, white rind|320,25.8,17.91,1,1,0,21.1,1.502,133,0,132,14,0,0.5,0.5,22
stilton|30|a matchbox-sized piece|Cheese, Stilton, blue|410,35,23.02,0.1,0.1,0,23.7,1.97,326,0.2,96,15,0,0.2,1.2,78
red-leicester|30|a matchbox-sized piece|Cheese, Red Leicester|403,33.6,21.1,0.1,0.1,0,25,1.663,723,0.3,76,29,0,0.3,1.2,30
cream-cheese|30|1 tablespoon|Cheese, spreadable, full fat, soft, white|252,24.4,15.97,3,3,0,5.3,0.65,76,0,89,7,0,0.1,0.3,23
cottage-cheese|75|a quarter of a tub|Cheese, cottage, plain|103,6,3.24,3.1,3.1,0,9.4,0.625,127,0,161,13,0,0,0.6,22
mascarpone|30|1 tablespoon|Cheese, Mascarpone|435,44.5,29.48,4.3,4.3,0,4.6,0.175,161,0,137,11,0,0.3,0.6,11
ricotta|50|2 tablespoons|Cheese, Ricotta|144,11,6.9,2,2,,9.4,0.25,240,0.4,110,13,0,,0.3,
yoghurt|150|1 pot|Yogurt, low fat, fruit|78,1.1,0.8,13.7,12.7,0.3,4.2,0.155,140,0.11,204,15,1,0,0.3,16
greek-yoghurt|125|a quarter of a tub|Yogurt, Greek style, plain|133,10.2,6.75,4.8,4.5,0,5.7,0.165,126,0.11,184,13,0,0.1,0.2,18
natural-yoghurt|125|a quarter of a tub|Yogurt, whole milk, plain|79,3,1.91,7.8,7.8,0,5.7,0.2,200,0.1,280,19,1,0,0.2,18
single-cream|30|2 tablespoons|Cream, fresh, single|193,19.1,12.15,2.2,2.2,0,3.3,0.072,89,0,104,8,1,0.3,0.4,5
double-cream|30|2 tablespoons|Cream, fresh, double, including Jersey cream|496,53.7,33.39,1.7,1.7,0,1.6,0.055,49,0.06,65,5,1,0.3,0.6,7
creme-fraiche|30|2 tablespoons|Creme fraiche, full fat|378,40,27.1,2.4,2.1,0,2.2,0.055,58,0.11,81,6,,0.3,0.2,3
eggs|100|2 eggs|Eggs, chicken, whole, raw|131,9,2.52,0,0,0,12.6,0.385,46,1.72,145,13,0,3.2,2.7,47
fresh-custard|120|a small bowl|Custard, ready to eat, canned and tetra-pak|98,2.9,1.89,16.3,12.8,0,2.7,0.102,91,0.05,129,9,0,0,0.2,2
bread|80|2 slices|Bread, white, sliced|219,1.6,0.29,46.1,3.4,2.5,7.9,1,177,1.6,137,23,0,0,0,25
wholemeal-bread|80|2 slices|Bread, wholemeal, average|217,2.5,0.46,42,2.8,7,9.4,1,106,2.4,253,66,0,0,0,40
seeded-bread|80|2 slices|Bread, seeded|270,7.4,1,43.8,3.8,6.2,9.9,0.9,150,2.3,226,80,0,0,,
baguette|60|a quarter|Bread, white, French stick|263,1.9,0.34,56.1,2.8,3.3,9,1,121,1.4,152,22,0,0,0,29
ciabatta|60|half|Bread, ciabatta|271,3.9,0.57,52,3.1,3.3,10.2,0.875,121,1.4,152,22,0,0,0,21
bread-rolls|50|1 roll|Bread rolls, white, soft|254,2.6,0.62,51.5,2.6,2.6,9.3,1,184,1.5,145,23,0,0,0,27
burger-buns|55|1 bun|Bread rolls, white, soft|254,2.6,0.62,51.5,2.6,2.6,9.3,1,184,1.5,145,23,0,0,0,27
hot-dog-rolls|50|1 roll|Bread rolls, white, soft|254,2.6,0.62,51.5,2.6,2.6,9.3,1,184,1.5,145,23,0,0,0,27
pitta-bread|60|1 pitta|Bread, pitta, white|255,1.3,0.2,55.1,3,2.3,9.1,1,138,1.9,178,22,0,0,0,20
naan|130|1 naan|Bread, naan, retail|285,7.3,0.97,50.2,3.1,2.9,7.8,0.9,187,1.6,172,21,0,0.1,0,15
chapatis|45|1 chapati|Chapatis, made with fat, retail|328,12.8,,48.3,1.8,,8.1,0.75,66,2.3,160,41,0,,0,15
wraps|60|1 wrap|Tortilla, wheat, soft|285,5.7,2.5,53.9,2,3.6,7.8,1.555,148,1.6,126,18,0,0,0,8
bagels|85|1 bagel|Bagels, plain|273,1.8,,57.8,4.8,3,10,1,,,,,0,0,0,
crumpets|110|2 crumpets, toasted|Crumpets, toasted|207,1,0.1,45.4,3.1,3.1,6.9,2.572,123,1.44,168,17,0,0,0,9
english-muffins|65|1 muffin|Muffins, English style, white|223,1.9,0.38,44.2,3.4,2.6,10,1.077,123,1.3,124,20,0,0,0,41
croissants|50|1 croissant|Croissants|373,19.7,9.76,43.3,5.3,3.1,8.3,0.825,75,1.1,126,19,0,0.1,0,47
doughnuts|70|1 doughnut|Doughnuts, with jam|321,13.1,4.96,48.4,20.3,1.7,5.4,1.01,72,1.15,121,15,,,0.1,21
scones|70|1 scone|Scones, fruit, retail|338,11.2,6.3,56.2,18.9,2.9,6.5,1,150,1.5,220,24,0,0,0,6
sausage-rolls|65|1 sausage roll|Sausage roll, flaky pastry, ready-to-eat, retail|352,24.1,10.36,27,1.3,3.4,8.4,1.442,61,1.16,129,14,2,0,0.2,2
baklava|40|1 piece|Pastries, Greek, baklava, retail|456,25.1,9.65,54.1,29,2,6.7,0.407,48,1.63,180,49,,,,9
cake|60|1 slice|Cake, sponge, with jam and butter cream, retail|354,14.8,6.96,55.1,37.6,1.2,3.7,0.55,72,0.68,132,8,0,0,0.4,0
cupcakes|40|1 cake|Cakes, fancy iced, individual, retail|381,16.8,5.86,57.6,44.1,1.1,3.3,0.688,72,0.92,147,10,0,0,0.2,7
chicken|150|1 breast, raw|Chicken, light meat, raw|106,1.1,0.3,0,0,0,24,0.15,5,0.5,370,29,0,0.2,0,14
chicken-thighs|120|1 thigh, no skin|Chicken, dark meat, raw|109,2.8,0.8,0,0,0,20.9,0.225,7,0.8,390,24,0,0.1,1,9
chicken-wings|100|2 wings|Chicken, wing quarter, raw, meat and skin|193,12.4,3.5,0,0,,20.3,0.15,6,0.6,320,24,0,0.6,0,11
whole-chicken|150|a sixth, with skin|Chicken, whole, raw, meat and skin|201,13.8,3.8,0,0,,19.1,0.175,7,0.7,320,22,0,0.6,0,9
duck|150|a sixth, with skin|Duck, raw, meat, fat and skin|388,37.3,10.7,0,0,,13.1,0.182,8,1.3,190,14,0,,2,7
mince|125|a quarter of a pack|Beef, mince, raw|225,16.2,6.94,0,0,0,19.7,0.2,9,1.4,260,17,0,0.7,2,14
beef-steak|225|1 steak|Beef, rump steak, raw, lean and fat|174,10.1,4.3,0,0,0,20.7,0.14,4,2.7,350,22,0,0.4,2,5
diced-beef|130|a third of a pack|Beef, stewing steak, raw, lean and fat|146,6.4,2.6,0,0,0,22.1,0.165,5,2,340,20,0,0.7,2,6
beef-joint|150|a sixth|Beef, topside, raw, lean and fat|198,12.9,5.4,0,0,,20.4,0.168,5,1.7,340,22,0,0.4,2,22
beef-burgers|113|1 burger|Burger, beef, 62-85% beef, raw|219,15.2,5.72,4.9,2.7,0.7,15.9,0.825,32,2.1,210,18,0,,2,12
oxtail|150|1 or 2 pieces|Oxtail, raw|171,10.1,4.2,0,0,,20,0.275,9,2.7,270,20,0,0,3,7
lamb-chops|130|1 or 2 chops|Lamb, loin chops, raw, lean and fat|277,23,10.8,0,0,0,17.6,0.158,13,1.3,280,19,0,0.8,1,3
lamb-mince|125|a quarter of a pack|Lamb, mince, raw|196,13.3,6.2,0,0,0,19.1,0.172,17,1.6,310,21,0,0.8,2,2
diced-lamb|130|a third of a pack|Lamb, stewing, raw, lean and fat|203,12.6,5.9,0,0,,22.5,0.165,25,1.2,270,17,0,0.4,2,2
pork-chops|165|1 chop|Pork, loin chops, raw, lean and fat|191,11.7,4.38,0,0,0,21.3,0.113,5,0.41,360,23,0,0.6,0.4,4
pork-belly|150|a quarter of a pack|Pork, belly joint/slices, raw, lean and fat|258,20.2,7.25,0,0,0,19.1,0.172,6,0.6,290,17,0,0.8,0.5,8
pork-shoulder|150|a tenth|Pork, shoulder joint (collar), raw, lean and fat|218,16.4,6,0,0,,17.6,0.152,8,0.8,320,20,0,0.8,0.5,9
gammon-joint|150|a sixth|Ham, gammon joint, raw|138,7.5,2.5,0,0,0,17.5,2.2,7,0.6,190,17,0,0.6,0,4
sausages|115|2 sausages|Sausages, pork, raw|309,25,9.15,9.6,2.8,2.8,11.9,1.175,103,0.9,160,13,7,0.9,1,13
bacon|60|2 rashers|Bacon rashers, back, raw|215,16.5,6.2,0,0,0,16.5,2.85,5,0.4,300,17,1,0.3,0,3
cooked-ham|30|1 slice|Ham|107,3.3,1.1,1,1,0.1,18.4,2,7,0.7,340,24,0,,1,19
cooked-chicken-slices|30|2 slices|Chicken slices|114,1.5,0.4,2,0.2,0.3,23.2,1.45,13,0.4,360,28,0,0.2,0,8
salami|25|5 slices|Salami|438,39.2,14.6,0.5,0.5,0.4,20.9,3.825,11,1.3,320,18,,,2,3
chorizo|30|5 slices|Chorizo|395,32.2,12,2.4,1.1,1,24,3.5,,,240,,,,,
black-pudding|60|2 slices|Black pudding, raw|277,20.6,7.7,14.8,0.2,,9.1,2.075,110,10.9,95,14,0,0.6,1,2
liver|100|1 or 2 slices|Liver, lamb, raw|137,6.2,1.7,0,0,,20.3,0.182,6,7.5,290,19,19,0.5,54,205
salmon|120|1 fillet|Salmon, farmed, flesh only, raw|217,15,2.77,0,0,0.2,20.4,0.107,10,0.33,357,26,0,4.7,4.4,5
smoked-salmon|50|2 slices|Salmon, smoked (cold-smoked)|184,10.1,2.15,0.5,0.5,0,22.8,2.96,8,0.23,442,31,0,8.9,3.2,15
cod-fillets|140|1 fillet|Cod, flesh only, raw|75,0.6,0.16,0,0,0,17.5,0.228,12,0.1,322,25,0,0,1.5,7
haddock-fillets|140|1 fillet|Haddock, flesh only, raw|75,0.4,0.09,0,0,0,17.8,0.17,11,0.12,315,25,0,0,1.9,10
sea-bass|90|1 fillet|Bass, sea, flesh only, raw|168,9.8,2.16,0,0,0,20,0.18,14,0.27,370,30,0,0,3,5
mackerel|125|1 fillet|Mackerel, flesh only, raw|233,17.9,3.85,0,0,0,18,0.383,20,0.98,335,37,0,8,8.8,1
tuna-steaks|120|1 steak|Tuna, flesh only, raw|107,0.7,0.21,0,0,0,25.2,0.165,4,0.72,444,39,0,3.2,2.2,4
trout|125|1 fillet|Trout, rainbow, flesh only, raw|127,5.3,1.21,0,0,0,19.9,0.275,21,0.28,383,26,0,7.9,2.8,9
fresh-prawns|75|half a pack|Prawns, king, raw|77,0.7,0.17,0,0,0,17.6,0.537,44,0.7,126,28,0,0,1.3,11
mussels|100|100 g, out of the shell|Mussels, raw|74,1.8,0.4,2.5,0,0,12.1,0.725,38,2.53,90,23,0,0,19,37
squid|100|a third of a pack|Squid, raw|81,1.7,0.4,1.2,0,,15.4,0.275,13,0.5,280,28,0,0,3,13
crab|50|half a pack|Crab, canned in brine, drained|77,0.5,0.1,0,0,0,18.1,1.375,120,2.8,100,32,0,0,,
tilapia|125|1 fillet|Tilapia, raw|85,1.5,0.3,0,0,,17.8,0.13,120,1.9,450,,0,0,2,
red-snapper|125|1 fillet|Red snapper, flesh only, raw|90,1.3,0.3,0,0,,19.6,0.193,40,0.3,370,27,0,2.3,1,
salt-fish|40|before soaking|White fish, dried, salted|148,1.1,,0,0,,34.5,18.825,140,0.8,300,26,0,,3,3
tofu|100|a third of a pack|Tofu, soya bean, steamed|73,4.2,0.5,0.7,0.3,,8.1,0.01,,1.2,63,23,0,0,0,15
tempeh|100|half a pack|Tempeh|166,6.4,,6.4,0.9,,20.7,0.015,120,3.6,370,70,0,0,0.1,76
vegetarian-sausages|100|2 sausages|Sausages, vegetarian, baked/grilled|179,9.4,2.33,9.2,1.3,,14.9,1.375,136,3.1,351,54,0,0,,34
soya-milk|200|1 glass|Milk, soya, non-dairy alternative to milk, sweetened, fortified|43,2.4,0.38,2.5,2.2,0.5,3.1,0.14,130,0.31,119,18,1,0.8,0.4,9
dairy-free-yoghurt|125|a quarter of a tub|Yogurt, soya, non-dairy alternative to yogurt, fruit, fortified|72,2,0.32,11,10.7,1,3.3,0.06,120,0.45,94,15,,0.8,0.4,
pasta|75|a portion, dry|Pasta, white, dried, raw|343,1.6,0.23,75.6,2.1,,11.3,0.005,24,1.59,232,47,0,0,0,19
spaghetti|75|a portion, dry|Pasta, white, dried, raw|343,1.6,0.23,75.6,2.1,,11.3,0.005,24,1.59,232,47,0,0,0,19
lasagne-sheets|75|a portion, dry|Pasta, white, dried, raw|343,1.6,0.23,75.6,2.1,,11.3,0.005,24,1.59,232,47,0,0,0,19
fresh-pasta|150|half a pack|Pasta, egg, fresh, raw|282,2.9,0.71,57,2.1,3.3,10.6,0.06,28,1.48,186,31,0,0.3,0,18
rice|75|a portion, dry|Rice, white, basmati, raw|351,0.5,0.14,83.7,0.1,1.1,8.1,0.003,10,1.73,77,21,0,0,0,12
long-grain-rice|75|a portion, dry|Rice, white, long grain, raw|355,1,0.25,85.1,0.2,1.1,6.7,0.003,16,0.26,87,25,0,0,0,14
brown-rice|75|a portion, dry|Rice, brown, wholegrain, raw|333,1.5,0.28,77,0.7,3,7.7,0,11,1.05,243,116,0,0,0,22
jasmine-rice|75|a portion, dry|Rice, Thai fragrant, raw|352,1.1,0.27,84.5,0.1,0.8,6.4,0.003,4,0.17,76,19,0,0,0,15
risotto-rice|75|a portion, dry|Rice, white, Italian Arborio risotto, raw|354,1,0.21,85.2,0.2,1.4,6.4,0.003,5,0.21,86,30,0,0,0,13
microwave-rice|125|half a pouch|Rice, white, long grain, boiled in unsalted water|131,0.4,0.09,31.1,0,0.5,2.8,0.028,9,0.04,12,5,0,0,0,4
egg-noodles|60|1 nest, dry|Noodles, egg, dried, raw|338,2,0.31,72.6,1.7,,12,1.25,73,2.65,378,49,0,0.2,0,19
couscous|60|a portion, dry|Couscous, plain, raw|364,2.1,0.3,79.2,2.3,3.7,12,0.01,28,2,287,59,0,0,0,28
bulgur-wheat|60|a portion, dry|Wheat, bulgur, raw|352,2,0.28,77.8,1.1,6.7,10.6,0.013,29,1.98,355,85,0,0,0,27
quinoa|60|a portion, dry|Quinoa, raw|309,5,0.5,55.7,6.1,7,13.8,0.152,79,7.8,780,210,0,0,0,
red-lentils|60|a portion, dry|Lentils, red, split, dried, raw|311,1.8,0.28,51.2,1.3,17.4,25.6,0,33,7,717,59,0,0,0,164
chickpeas|120|half a tin, drained|Beans, chick peas, canned, re-heated, drained|129,3,0.29,18.3,0.7,7.1,8.4,0.003,48,1.9,281,44,0,0,0,35
kidney-beans|120|half a tin, drained|Beans, red kidney, canned in water, re-heated, drained|100,1,0.2,15.1,0.8,6.8,8.6,0,38,2.26,366,40,0,0,0,45
butter-beans|120|half a tin, drained|Beans, butter, canned, re-heated, drained|77,0.5,0.1,13,1.1,,5.9,0,15,1.5,290,27,0,0,0,12
beans|200|half a tin|Baked beans, canned in tomato sauce|81,0.5,0.09,15,4.8,4.9,5,0.652,42,1.42,272,30,0,0,0,29
chopped|200|half a tin|Tomatoes, canned, whole contents|19,0.1,0.01,3.8,3.8,0.8,1.1,0.013,11,0.57,212,10,11,0,0,11
tomato-puree|15|1 tablespoon|Tomato puree|67,0.2,0.04,12.9,12.9,4.7,4.4,0.122,45,1.45,1257,57,43,0,0,39
tinned-sweetcorn|80|3 tablespoons|Sweetcorn kernels, canned in water, drained|78,1.7,0.27,13.9,7.5,3.1,2.6,0.003,3,0.34,158,16,24,0,0,45
tuna|56|half a tin, drained|Tuna, canned in brine, drained|109,1,0.3,0,0,0,24.9,0.733,10,1.51,230,27,0,1.1,3.4,3
sardines|90|1 tin, drained|Sardines, canned in olive oil, drained|220,14.1,3.33,0,0,0,23.3,1,500,2.3,410,46,0,3.6,15,8
soup|200|half a tin|Soup, cream of tomato, canned|51,2,0.27,7.8,5.5,0.6,0.9,0.613,14,0.23,179,8,1,0,0,14
coconut-milk|100|a quarter of a tin|Coconut milk, retail|169,16.9,14.64,3.3,2,0.4,1.1,0,,,,,,0,0,
tinned-peaches|120|half a tin, in juice|Peaches, canned in juice, whole contents|39,0,0,9.7,9.7,,0.6,0.03,4,0.4,170,7,6,0,0,2
flour|50|a portion in baking|Flour, wheat, white, plain, soft|352,1.4,0.44,80.9,0.6,4,9.1,0.005,96,1.94,175,23,0,0,0,16
self-raising-flour|50|a portion in baking|Flour, wheat, white, self raising|348,1.5,0.39,79.6,0.6,4,8.9,0.855,280,1.74,190,25,0,0,0,18
bread-flour|50|a portion in baking|Flour, wheat, bread/strong, white|353,1.2,0.31,79.2,0.5,3.3,11.3,0.005,134,1.92,166,26,0,0,0,16
chapati-flour|50|a portion in baking|Flour, chapati, brown|332,1.9,0.29,73,1.1,7.9,10.3,0.035,54,4.63,280,110,0,0,0,28
cornflour|10|2 teaspoons|Flour, corn|354,0.7,0.1,92,0,,0.6,0.028,2,0.1,3,2,0,0,0,2
sugar|5|1 teaspoon|Sugar, white|394,0,0,105,105,0,0,0.013,10,0.2,5,2,0,0,0,0
brown-sugar|5|1 teaspoon|Sugar, brown|380,0,0,101.3,101.3,0,0.1,0.077,56,1.7,140,17,0,0,0,0
icing-sugar|15|1 tablespoon|Sugar, icing|393,0,0,104.9,103.8,0,0,0.03,2,0.5,11,0,0,0,0,0
oil|11|1 tablespoon|Oil, olive|899,99.9,14.3,0,0,0,0,0,0,0.4,0,0,0,0,0,0
vegetable-oil|11|1 tablespoon|Oil, vegetable, average|899,99.9,6.6,0,0,0,0,0,0,0.1,0,0,0,0,0,0
sunflower-oil|11|1 tablespoon|Oil, sunflower|899,99.9,12,0,0,0,0,0,0,0.1,0,0,0,0,0,0
coconut-oil|11|1 tablespoon|Oil, coconut|899,99.9,86.5,0,0,0,0,0,0,0,0,0,0,0,0,0
sesame-oil|3|1 teaspoon|Oil, sesame|898,99.7,14.6,0,0,0,0.2,0.005,10,0.1,20,0,0,0,0,0
palm-oil|11|1 tablespoon|Oil, palm|899,99.9,47.8,0,0,0,0,0,0,0.4,0,0,0,0,0,0
table-salt|1|a large pinch|Salt|0,0,0,0,0,0,0,98.25,10,0.3,89,76,0,0,0,0
curry-powder|5|2 teaspoons|Curry powder|233,10.8,,26.1,,,9.5,1.125,640,58.3,1830,280,1,0,0,56
tomato-ketchup|15|1 tablespoon|Tomato ketchup|115,0.1,0,28.6,27.5,0.9,1.6,2,13,0.3,350,19,2,0,0,1
mayonnaise|15|1 tablespoon|Mayonnaise, standard, retail|686,74.8,5.65,2.4,2.4,0,1.1,0.328,2,0.16,4,0,0,0,0.3,9
mustard|5|1 teaspoon|Mustard, smooth|139,8.2,0.5,9.7,7.8,,7.1,7.375,70,2.9,200,82,0,0,0,0
brown-sauce|15|1 tablespoon|Brown fruity sauce|98,0.1,0,22.2,19.6,,1.2,1.275,35,1.2,330,53,0,0,0,8
soy-sauce|15|1 tablespoon|Soy sauce, light and dark varieties|79,0,0,17.9,16.4,0,3,13.75,17,2.4,180,37,0,0,0,11
pesto|45|a quarter of a jar|Pesto, green|420,42.5,6.5,3.9,2.3,,5.6,2.1,209,1.05,180,44,0,0.7,0,16
pasta-sauce|125|a quarter of a jar|Sauce, pasta, tomato based, napoletana|65,3.8,0.54,6.5,6.3,2.3,1.5,0.725,33,0.62,356,18,0,0,0,8
curry-sauce|110|a quarter of a jar|Sauce, Indian cook in, korma/tikka masala|133,9.5,4.41,10.9,7.4,2.5,1.7,0.675,34,0.84,193,17,1,0,0,6
curry-paste|30|2 tablespoons|Curry paste|253,21.3,,11.3,7,6.8,4.7,3.8,150,12.8,520,75,0,0,0,
houmous|50|a quarter of a tub|Houmous|307,26.7,,10.5,0.6,4.9,6.8,1.025,41,1.9,190,62,1,0,0,42
tahini|15|1 tablespoon|Tahini paste|607,58.9,8.4,0.9,0.4,,18.5,0.05,680,10.6,580,380,0,0,0,99
olives|30|10 olives|Olives, green, in brine, drained, flesh and skin|103,11,1.7,0,0,,0.9,3.325,61,1,91,22,0,0,0,0
gherkins|30|1 gherkin|Gherkins, pickled, drained|14,0.1,0,2.6,2.4,1.5,0.9,1.725,20,0.7,110,11,1,0,0,6
pickled-onions|30|2 onions|Onions, pickled, drained|24,0.2,0,4.9,3.5,1.6,0.9,1.125,22,0.2,93,5,0,0,0,14
sauerkraut|80|3 tablespoons|Sauerkraut|9,0,0,1.1,1.1,,1.1,1.475,50,1.2,180,10,10,0,0,16
nori-sheets|3|1 sheet|Seaweed, nori, dried, raw|136,1.5,0.4,0,0,,30.7,1.975,430,19.6,2840,12,14,0,27.5,
gari|60|a portion, dry|Flour, gari (cassava flour)|361,0.2,0.04,95.1,0,4.6,0.7,0.01,41,2.02,443,42,0,0,0,38
ackee|100|a third of a tin, drained|Ackee, canned, drained|151,15.2,,0.8,0.8,,2.9,0.6,35,0.7,270,40,30,0,0,41
oats|40|a bowl, dry|Porridge oats, unfortified|381,8.1,1.28,70.7,0.3,7.8,10.9,0.003,50,3.64,372,114,0,0,0,32
cornflakes|30|a bowl|Breakfast cereal, cornflakes, fortified|376,0.8,0.14,90.9,7.3,2.6,7.1,1.125,3,11.8,88,12,0,4.7,1.9,
wheat-biscuits|38|2 biscuits|Breakfast cereal, wheat biscuits, Weetabix type, fortified|332,1.9,0.26,72.7,3.9,9.7,10.5,0.65,30,11.9,397,83,0,0,0,170
granola|45|a bowl|Breakfast cereal, crunchy/crispy muesli type cereal, with nuts, unfortified|450,20.5,4.61,61.9,23.1,7.9,8.4,0.345,46,,290,83,0,0,0,21
muesli|45|a bowl|Muesli, Swiss style, unfortified|366,6.3,1.27,72.6,21.3,8.8,9.2,0.345,93,2.67,531,92,0,0,0,45
sugary-cereal|30|a bowl|Breakfast cereal, cornflakes, frosted, fortified|350,0.5,0.09,87,38.3,2,4.7,0.75,456,12,59,9,0,4.7,1.7,
peanut|15|1 tablespoon|Peanut butter, smooth|607,51.8,12.78,13.1,6.7,6.6,22.8,0.875,37,2.1,700,180,0,0,0,53
jam|15|1 tablespoon|Jam, fruit with edible seeds|261,0,0,69,69,,0.6,0.072,12,0.2,43,5,10,0,0,0
marmalade|15|1 tablespoon|Marmalade|261,0,0,69.5,69.5,0.5,0.1,0.16,26,0.2,35,3,10,0,0,5
honey|15|1 tablespoon|Honey|288,0,0,76.4,76.4,0,0.4,0.028,5,0.4,51,2,0,0,0,
chocolate-spread|15|1 tablespoon|Chocolate nut spread|549,33,9.34,60.5,59.7,3,6.2,0.125,130,2.2,390,65,0,0,0,
yeast-extract|4|1 thin spread|Yeast extract|180,0.4,,3.5,1.6,0,40.7,10.75,70,2.9,2100,160,0,0,14.5,2620
pancakes|60|2 pancakes|Scotch pancakes, retail|270,9.6,0.74,43,21.5,1.9,5.6,1.045,84,1,233,20,0,0.6,0,6
crisps|25|1 small bag|Potato crisps, fried in sunflower oil|493,28.8,2.48,55.8,0.9,4.4,6.2,1.51,48,1.46,1328,63,17,0,0,62
tortilla-chips|30|a handful|Tortilla chips fried in sunflower oil|504,27.4,2.89,60.8,2.5,5.9,7.2,1.59,103,1.5,285,78,0,0,0,10
popcorn|20|a small bowl|Popcorn, salted, retail|470,23.5,,59.3,0.6,9.3,9,1.825,,,,,0,0,0,
mixed-nuts|30|a small handful|Nuts, mixed|581,49.1,7.72,11.6,5.6,,23.8,0.013,94,2.93,696,222,0,0,0,93
almonds|30|a small handful|Almonds, whole kernels|554,49.9,3.8,5.3,4.5,12.5,21.2,0.003,269,3.71,733,270,0,0,0,44
cashews|30|a small handful|Cashew nuts, kernel only, plain|573,48.2,9.5,18.1,4.6,,17.7,0.037,32,6.2,710,270,0,0,0,67
peanuts|30|a small handful|Peanuts, roasted and salted|602,53,9.5,7.1,3.8,8,24.7,1,37,1.3,810,180,0,0,0,52
raisins|30|1 tablespoon|Raisins, dried|256,1,0.15,62.6,62.6,2.7,3,0.043,58,2.21,889,32,0,0,0,6
dried-apricots|30|4 apricots|Apricots, ready-to-eat, semi-dried|161,0.5,0.13,39.4,39.4,5.3,2.2,0.022,71,1.35,1039,34,1,0,0,13
biscuits|30|2 biscuits|Biscuits, digestive, plain|463,21.3,7.71,65.6,17.5,3.8,6.2,1.403,95,1.8,215,31,0,0,0,11
cookies|25|2 cookies|Biscuits, cookies, chocolate chip, standard|471,24.9,12.15,60,30,3,5.4,0.745,117,2.3,217,34,0,0,0,36
shortbread|20|1 piece|Shortbread|515,29,17.45,62.2,15.6,2.2,5.3,0.802,138,1.5,133,15,0,0.4,0,14
crackers|25|3 crackers|Cream crackers|445,16.4,7.38,69.7,1.5,3.9,8.9,0.96,93,1.97,215,22,0,0,0,19
oatcakes|30|3 oatcakes|Oatcakes, plain, retail|453,20,5.67,62.8,3.2,9.4,9.3,1.99,57,3.82,359,101,0,0,0,26
cereal-bars|30|1 bar|Cereal bars, with fruit and/or nuts, no chocolate, unfortified|354,10.7,3.85,62.9,34.3,6.2,5.6,0.163,51,1.81,308,50,2,0,0,10
milk-chocolate|25|6 small squares|Chocolate, milk|519,31.1,18.71,56,56,2.3,7.3,0.223,226,2.05,451,57,0,0,2.1,9
dark-chocolate|25|6 small squares|Chocolate, plain|510,28,16.8,63.5,62.6,,5,0.015,33,2.3,300,89,0,0,0,12
sweets|30|a small handful|Sweets, chew sweets|377,6,3.57,85.1,54.5,0,0.9,0.075,3,0.1,10,2,,0,0,0
pork-pie|110|a quarter of a large pie|Pork pie, individual|370,26,10.12,25.7,1.5,2.9,9.9,1.355,53,2.89,153,7,4,0,0.2,2
peas|80|3 tablespoons|Peas, frozen, raw|68,0.7,0.13,10.7,5.7,5.3,5.3,0.01,36,1.75,171,26,22,0,0,50
frozen-sweetcorn|80|3 tablespoons|Sweetcorn, kernels, raw|60,1.8,0.2,8.1,2,,3.4,0.003,3,0.7,260,37,8,0,0,41
chips|165|a portion, baked|Potato chips, oven ready, no batter, baked|189,4.9,0.78,35.3,1,3.5,3.2,0.077,14,0.72,641,31,1,0,0,22
potato-wedges|165|a portion, cooked|Potato wedges, retail, cooked|176,5.5,2.49,30.6,0.8,4.3,2.8,0.495,21,2.54,516,26,0,0,0,10
roast-potatoes|150|3 potatoes, cooked|Potatoes, old, roasted in rapeseed oil|161,5.7,0.4,26.4,1.2,2.7,2.6,0.007,9,0.43,597,28,13,0,0,8
fishfingers|84|3 fish fingers, grilled|Fish fingers, cod, grilled/baked|223,9.2,1.19,22,1.5,2,14.3,0.792,32,0.57,254,25,0,0,1.5,9
pizza|225|half a pizza|Pizza, cheese and tomato, retail|272,9.8,4.12,36.1,3.9,2.9,12.2,0.993,217,1.09,223,24,2,0,0.4,4
garlic-bread|50|a quarter of a baguette|Bread, garlic and herb, retail|348,16.7,8.63,45.1,2.9,2.7,7,1.19,126,1.57,149,21,0,0,0.1,11
yorkshire-puddings|40|2 small|Yorkshire pudding, made with whole milk|211,9.8,2.78,25.8,3.4,1.1,6.7,0.13,119,0.8,182,16,1,0.4,1,14
frozen-samosas|50|1 samosa|Samosas, vegetable, retail|217,9.3,1.09,30,2.7,3.5,5.1,0.975,65,1.5,150,19,,0,0,44
icecream|50|1 scoop|Ice cream, dairy, vanilla, soft scoop|169,8.2,5.19,22,22,0.2,3.2,0.158,104,0.06,163,13,1,0.5,0.5,6
ice-lollies|70|1 lolly|Lollies, with real fruit juice|73,0.3,,18.6,17.8,0,0.1,0.028,5,0,28,2,7,0,0,
puff-pastry|60|a portion, uncooked|Pastry, flaky/puff, retail, uncooked|384,26.2,12.56,33.7,1.5,2.8,5.3,0.843,77,1.14,89,10,1,0,0,0
frozen-lasagne|400|1 pack, cooked|Lasagne, retail, reheated|143,6.1,2.8,15.7,3,1.7,7.4,0.525,80,1,230,19,,,1,11
tea|250|1 mug, no milk|Tea, black, infusion, average|0,0,0,0,0,0,0.1,0,0,0,27,2,0,0,0,3
green-tea|250|1 mug|Tea, green, infusion|0,0,0,0,0,0,0.1,0.003,2,0.1,20,0,3,0,0,0
herbal-tea|250|1 mug|Tea, herbal, infusion|1,0,0,0.2,0,0,0,0,2,0.1,9,1,0,0,0,1
coffee|250|1 mug, no milk|Coffee, instant, made up with water|0,0,0,0,0,,0,0,1,0,33,3,0,0,0,0
ground-coffee|250|1 mug, no milk|Coffee, infusion, average|2,0,0,0.3,0.3,0,0.2,0,3,0.1,92,8,0,0,0,0
coffee-beans|250|1 mug, no milk|Coffee, infusion, average|2,0,0,0.3,0.3,0,0.2,0,3,0.1,92,8,0,0,0,0
hot-chocolate|18|2 heaped teaspoons of powder|Drinking chocolate, powder|377,5.8,3.41,79.7,77.7,,6.4,0.57,39,3.5,495,132,0,0,0,7
juice|150|1 small glass|Orange juice, chilled|36,0,0,8.6,8.6,0,0.9,0.003,8,0.07,158,9,40,0,0,22
apple-juice|150|1 small glass|Apple juice, clear, ambient and chilled|37,0,0,9.7,9.7,0,0.1,0.007,6,0.06,89,4,26,0,0,1
smoothie|150|1 small glass|Smoothies|49,0.1,0,12.2,11.6,1,0.5,0,,,,,,0,0,
squash|250|1 glass, diluted|Fruit juice drink/squash, diluted|7,0,0,1.8,1.8,0,0,0.02,1,0,5,0,,0,0,0
cola|330|1 can|Cola|41,0,0,10.9,10.9,0,0,0.013,6,0,1,1,0,0,0,0
lemonade|330|1 can|Lemonade|22,0,0,5.8,5.8,0,0,0.018,5,0,15,1,0,0,0,0
tonic-water|150|1 small can|Tonic water|22,0,0,5.9,5.9,0,0,0.01,1,0,0,0,0,0,0,0
energy-drink|250|1 small can|Energy drink, carbonated|42,0,0,11.1,11.1,0,0,0.15,,,,,,0,,
beer|440|1 can|Lager, standard|24,0,0,0,0,0,0.3,0.018,5,0,39,7,0,0,0,12
cider|440|1 can|Cider, dry|36,0,0,2.6,2.6,0,0,0.018,8,0.5,72,3,0,0,0,
red-wine|175|1 medium glass|Wine, red|76,0,0,0.2,0.2,0,0.1,0.018,7,0.9,110,11,0,0,0,1
white-wine|175|1 medium glass|Wine, white, medium|75,0,0,3,3,0,0.1,0.028,12,0.8,81,8,0,0,0,0
rose-wine|175|1 medium glass|Wine, rose, medium|79,0,0,2.5,2.5,0,0.1,0.01,12,1,75,7,0,0,0,0
prosecco|125|1 flute|Wine, white, sparkling|84,0,0,5.1,5.1,0,0.3,0.013,9,0.5,58,7,0,0,0,0
champagne|125|1 flute|Wine, white, sparkling|84,0,0,5.1,5.1,0,0.3,0.013,9,0.5,58,7,0,0,0,0
stout|440|1 can|Stout, Guinness|37,0,0,3.2,3.2,0,0.4,0.015,4,0.2,48,8,0,0,0,6
vodka|25|1 single|Spirits, 40% volume|222,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0
gin|25|1 single|Spirits, 40% volume|222,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0
whisky|25|1 single|Spirits, 40% volume|222,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0
rum|25|1 single|Spirits, 40% volume|222,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0
brandy|25|1 single|Spirits, 40% volume|222,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0
alcohol-free-beer|330|1 bottle|Lager, alcohol-free|7,0,0,1.5,1.2,0,0.4,0.005,3,0,44,7,0,0,0,5
frozen-prawns|75|a third of a pack|Prawns, king, raw|77,0.7,0.17,0,0,0,17.6,0.537,44,0.7,126,28,0,0,1.3,11
savoy-cabbage|80|a sixth|Cabbage, green, raw|27,0.2,0.04,4.1,4.1,4.1,2.4,0.018,56,0.52,288,14,48,0,0,45
scotch-bonnet|10|1 chilli|Peppers, capsicum, chilli, red, raw|26,0.3,0,4.2,4.2,,1.8,0.03,16,1,440,21,225,0,0,23
chicken-drumsticks|100|2 drumsticks, meat only|Chicken, dark meat, raw|109,2.8,0.8,0,0,0,20.9,0.225,7,0.8,390,24,0,0.1,1,9
leg-of-lamb|100|3 slices, roasted|Lamb, leg, whole, roasted well done, lean and fat|242,13.6,5.7,0,0,,29.8,0.16,9,2.2,340,26,0,0.6,3,3
vinegar|15|1 tablespoon|Vinegar|22,0,0,0.6,0.6,0,0.4,0.013,3,0.1,34,4,0,0,0,0
gravy-granules|10|2 teaspoons, dry|Gravy instant granules|407,16.1,10.66,65.2,5.3,1.6,4.4,13.25,22,0.5,150,15,0,0,0,0
still-water|250|1 glass|Water, distilled|0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0
sparkling-water|250|1 glass|Water, distilled|0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0
lettuce|80|a cereal bowl|Lettuce, average, raw|11,0.1,0.03,1.4,1.4,1.5,1.2,0.022,24,0.13,222,9,1,0,0,60
baby-potatoes|175|3 egg-sized potatoes|Potatoes, new and salad, flesh only, raw|68,0.1,0.04,16.1,1.3,1.8,1.7,0.007,6,0.11,320,14,7,0,0,25`;
