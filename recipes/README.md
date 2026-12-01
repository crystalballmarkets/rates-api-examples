# Recipes

The free [Crystal Ball Markets rates API](https://crystalballmarkets.com/markets/rates-api) in tools people already use, with no package to install:

| Folder | What you get |
| --- | --- |
| [`google-sheets/`](google-sheets) | `=CBM_RATE("USD", "INR")` and `=CBM_GOLD("IN")` in any spreadsheet |
| [`excel/`](excel) | a table of exchange rates (or gold prices by country) refreshed by Power Query |
| [`home-assistant/`](home-assistant) | the gold price and an exchange rate as sensors |
| [`n8n-and-make/`](n8n-and-make) | the request for an n8n or Make automation |

**Terms in one line:** show the link “Rates by Crystal Ball Markets” (to https://crystalballmarkets.com/markets) wherever the figures appear, and name in `site` a page of your own site that shows them with that link, with a secret of your own in `X-Site-Key`. [Full terms](https://crystalballmarkets.com/markets/rates-api#terms).

`node recipes/tests/recipes.test.cjs` runs the Google Sheets functions against a copy of the API’s answer and checks the rest keep to the terms.
