# Google Sheets

Two functions for a spreadsheet: `CBM_RATE` for exchange rates and `CBM_GOLD` for the gold price by country, from the free [Crystal Ball Markets rates API](https://crystalballmarkets.com/markets/rates-api).

**Terms in one line:** show the link “Rates by Crystal Ball Markets” (to https://crystalballmarkets.com/markets) wherever the figures appear, and name in `CBM_SITE` a page of your own site that shows them with that link. [Full terms](https://crystalballmarkets.com/markets/rates-api#terms).

## Set it up

1. In your spreadsheet: Extensions, Apps Script.
2. Paste [`cbm-rates.gs`](cbm-rates.gs) in place of the empty function and save.
3. At the top of the file set `CBM_SITE` to the page of your site that shows the figures, and `CBM_KEY` to a secret of your own (16 to 200 characters). Keep the same key: the first call reserves your site for it.
4. Put the link next to the figures, for example in a cell of its own:

   ```
   =HYPERLINK("https://crystalballmarkets.com/markets", "Rates by Crystal Ball Markets")
   ```

## Use it

| Formula | Gives |
| --- | --- |
| `=CBM_RATE("USD", "INR")` | Indian rupees for one US dollar |
| `=CBM_RATE("EUR", "GBP")` | pounds for one euro, worked out through the US dollar |
| `=CBM_GOLD("PK")` | the gold price in Pakistan, in its usual unit and purity (a tola of 24 karat) |
| `=CBM_GOLD("IN", "gram")` | a gram of 24 karat gold in Indian rupees |

Each file is fetched once and kept for a quarter of an hour, however many cells use it, which keeps you well inside the API’s 60 requests a minute. A sheet recalculates custom functions on its own schedule; to force a fresh figure, change an argument and change it back.

If the API refuses a call, the cell shows the API’s own message, which says what to fix (for example, the link missing from the page you named).

The figures are indicative, for information only. They are not dealing prices.
