# Grocery finder

Find groceries near you: the closest shops, what your list would cost at each, what they usually sell, discounts, and a plan that weighs price against distance.

- **Shops** ranks shops by a priority (best overall, cheapest, nearest, most of my list, open now), as a list, a map or best picks. Filters cover travel time, opening, kind of shop, categories, chain, cost and stock.
- **Map** finds any UK postcode or town. Tap it for the postcode there, move it and choose Search this area, or use the target button to follow your position as you move (website only). The website shows real streets. The Claude version shows the coast, towns and postcode districts.
- **Groceries** is a photo grid of 47 everyday items by category, with the cheapest and nearest shop for each.
- **My list** keeps quantities and what you have already picked up.
- **Discounts** shows offers and loyalty schemes, each with its source.
- **Plan** compares one shop with two against a budget, with driving costs and the value of your time.

There is no build step. `data.js` holds prices and offers, `logic.js` the sums, `app.js` the page, `shops.json` the saved shops.

## Put it online

Settings > Pages > Deploy from a branch > `main` and `/ (root)` > Save. On an iPhone, open the address in Safari, tap Share, then Add to Home Screen.

The website uses your phone's location and looks up shops anywhere through OpenStreetMap. The version hosted on Claude cannot do either, but it can ask Claude to search the web for prices, discounts and shops. Lists and notes stay on your own device or Claude account, never in this repository.

## Where the numbers come from

- Item prices: Office for National Statistics averages for September 2026, read through [Scanalytics](https://www.scanalytics.co.uk/cost-of-living/food-prices/). Items with a `0` in `data.js` are rough guesses.
- Chain price levels: [Which?](https://www.which.co.uk/news/article/cheapest-supermarket-of-the-month-ag3nQ4J0v6ht), 83-item basket, November 2026. Chains with `src:0` are rough guesses.
- Logged prices: real prices shoppers recorded in 2026, from [Open Prices](https://prices.openfoodfacts.org) by Open Food Facts, ODbL. The website also loads each shop's own.
- No supermarket publishes live shelf stock. "Usually sells" goes by the kind of shop.

Postcode districts in `geo.json`: [postcodes.io](https://postcodes.io), from Office for National Statistics and Ordnance Survey data, Crown copyright. Towns: [GeoNames](https://www.geonames.org/), CC BY 4.0. Coast: Natural Earth.

Shops © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), ODbL. Photo credits are in `img/credits.json`.

## Tests

`node tests/logic.js` and `node tests/smoke.js` (needs Playwright).
