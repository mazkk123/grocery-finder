# Grocery finder

Find groceries near you: the closest shops, what your list would cost at each, what they usually sell, discounts, and a plan that weighs price against distance.

- **Shops** sorts shops by best value, cheapest, nearest or which sells the most, as a list or a map. Search by shop, grocery, type or food tradition (try `okra`, `halal` or `Polish`). Quick filters cover the common choices and Filters holds the rest. Branches of one chain are grouped.
- **Map** finds any UK postcode or town. Tap it for the postcode there, move it and choose Search this area, or use the target button to follow your position as you move (website only). The website shows real streets. The Claude version shows the coast, towns and postcode districts.
- **Browse** is the home page: picture tiles for more than 400 groceries in 15 categories, with the cheapest and nearest shop for each. Search understands other names (cilantro, eggplant), types (berries, cheese, fizzy drink) and small typos. Chips narrow it to vegan, halal, Asian, African and Caribbean, Turkish, South Asian, Polish, Latin American, health food or deli. Anything missing can be added to your list by name. A running total stays in view.
- **Paste a list**, on My list, reads a note copied from anywhere: one grocery a line or commas between them, with amounts (`2 x milk`, `500g mince`, `6 eggs`), tick boxes and common Chinese names. You check the matches before anything is added.
- **Use camera**, on My list: inside Claude, photograph a handwritten list or the groceries themselves and Claude works out each one. On the website, photograph the groceries: the app names what it is sure of, and you tap anything else in the photo to name it. Or scan a barcode (looked up in Open Food Facts) or type its number. You check everything before it is added.
- **At home**, on My list: photograph your fridge and cupboards, scan barcodes (on the website), paste or type what you have. Mark things low or gone, tick what to buy, and it goes on your list with the shops that sell it. Finishing a shop puts what you bought back at home, and Browse offers it again under Buy again.
- **Nutrition**: tap Nutrition on a grocery, or scan it, to see what is in a serving next to the daily amounts for a man and a woman.
- **Labels in the shop**: photograph a nutrition table and see what it gives of a man's and a woman's day, protein first, next to the same food in up to ten other shops. Switch to fibre, sugars, salt, saturates or energy. You check the figures before they are used.
- **Theme**: Auto, Light or Dark, at the foot of every tab. Remembered on that device.
- **Local and world shops** covers Chinese, South Asian, Turkish, Polish, African and Caribbean, Latin American and other grocers, corner shops and off licences. Where a shop's food comes from is read from its name and map labels.
- **What a shop sells** goes by its kind, its name and its map labels. A halal butcher shows no pork, a Caribbean greengrocer shows yam and plantain. "Usually" means nearly every shop like it does, "may have it" means some do.
- **My list** keeps quantities and what you have already picked up.
- **Discounts** shows offers and loyalty schemes, each with its source.
- **My list** shows where to buy it (best value, cheapest, nearest, or two shops together), checks it against a budget with driving costs and the value of your time, and has a tick-off view for the shop.

There is no build step. `items.js` holds the groceries, one a line, `data.js` the chains and offers, `logic.js` the sums, `app.js` the page, `shops.json` the saved shops. `python3 tools/sheets.py` packs `photos/` into one picture per category for the page.

## Put it online

Settings > Pages > Deploy from a branch > `main` and `/ (root)` > Save. On an iPhone, open the address in Safari, tap Share, then Add to Home Screen.

The website uses your phone's location and looks up shops anywhere through OpenStreetMap. The version hosted on Claude cannot do either, but it can ask Claude to search the web for prices, discounts and shops. Lists and notes stay on your own device or Claude account, never in this repository.

## Where the numbers come from

- Item prices: Office for National Statistics averages for September 2026, read through [Scanalytics](https://www.scanalytics.co.uk/cost-of-living/food-prices/). Items with a `0` in `items.js` are rough guesses.
- Chain price levels: [Which?](https://www.which.co.uk/news/article/cheapest-supermarket-of-the-month-ag3nQ4J0v6ht), 83-item basket, November 2026. Chains with `src:0` are rough guesses.
- Logged prices: real prices shoppers recorded in 2026, from [Open Prices](https://prices.openfoodfacts.org) by Open Food Facts, ODbL. The website also loads each shop's own.
- No supermarket publishes live shelf stock. "Usually sells" goes by the kind of shop.

Postcode districts in `geo.json`: [postcodes.io](https://postcodes.io), from Office for National Statistics and Ordnance Survey data, Crown copyright. Towns: [GeoNames](https://www.geonames.org/), CC BY 4.0. Coast: Natural Earth.

Shops © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), ODbL. Photo credits are in `img/credits.json`.

## Nutrition figures

`nutrition.js` is built by `python3 -I tools/nutrition.py cofid.xlsx` from the [UK Composition of Foods Integrated Dataset 2021](https://www.gov.uk/government/publications/composition-of-foods-integrated-dataset-cofid). `tools/nutrition-map.txt` says which food and serving size each grocery uses; the serving sizes are ours. Daily amounts are the Government Dietary Recommendations (2016), and low, medium and high follow the UK front-of-pack guidance (2016). All are under the Open Government Licence v3.0. Scanned products use their label from Open Food Facts (ODbL).

## Photo reader on the website

The website has no Claude, so a small image model runs in the browser and photos never leave the device. It is the image half of [SigLIP 2](https://huggingface.co/google/siglip2-base-patch16-224) by Google, Apache 2.0, in [this ONNX copy](https://huggingface.co/onnx-community/siglip2-base-patch16-224-ONNX) (63 MB). The browser fetches a fixed version from Hugging Face at the first photo, checks it and keeps it. `lib/ort/` is [ONNX Runtime Web](https://onnxruntime.ai) 1.23.2, MIT.

`lib/sight.json` says what each grocery looks like. Run `tools/sight.py` again after adding groceries to `items.js`, or the reader will not know them.

How good it is: on 200 shop photos of single fruit, vegetables and cartons ([Grocery Store Dataset](https://github.com/marcusklasson/GroceryStoreDataset)) the first guess was right for 3 in 4, and the right name was in the first three for 9 in 10. On 22 items tapped in real fridge photos it was 16, and all 22 in the first three. Looking over a full fridge by itself, on 12 fridges that were not used to tune it, it named 17 of 65 things we could see, with 11 names that were wrong or not on our list. Weaker matches are offered as questions, and a tap names the rest. It cannot read writing. Claude does better at all of this.

A photo of a fridge is looked at in six or so big overlapping squares. `lib/sight-head.onnx`, cut out of the same model by `tools/sight-head.py`, then names 77 places in each. A phone with WebGPU uses its graphics chip, after checking that it gives the right answer, and others use the processor.

## Label reader on the website

`lib/label-find.onnx` and `lib/label-read.onnx` are the PP-OCRv3 models from [PaddleOCR](https://github.com/PaddlePaddle/PaddleOCR), Apache 2.0, in the ONNX copies shipped with [RapidOCR](https://github.com/RapidAI/RapidOCR). `readPieces` in `logic.js` turns the words into figures. On 81 real labels from the [Open Food Facts label photos](https://huggingface.co/datasets/openfoodfacts/nutrition-table-detection) the energy added up on 47, which the app says, and the others ask you to check. Of 28 that added up and matched the recorded energy, protein was the same on 25.

`similar.json` holds label figures for about 2,600 products from ten chains, from [Open Food Facts](https://world.openfoodfacts.org), ODbL, December 2026. Shoppers type these in, so some are old or wrong. To rebuild it, run `tools/similar-rows.py`, then `node tools/similar.js uk.json`.

## Barcode reader

`lib/zxing.js` is [ZXing](https://github.com/zxing-js/library) 0.23.0, Apache 2.0 (`lib/zxing-LICENSE.txt`). It loads only when the camera is opened.

## Tests

`node tests/logic.js` and `node tests/smoke.js` (needs Playwright).
