# Make

A scenario that reads the rates file every 15 minutes and passes the figures
to any other app in Make (Google Sheets, Airtable, Slack, email...).

Works on Make's free plan.

## Before you start: your two values

The rates API is free for websites that show the figures with a link back.
Make calls it from a server, so you give it two values of your own:

- **site**: the address of the page on **your own website** where the
  figures will appear, for example `https://www.example-travel.com/rates`.
  A domain you own, not a free hosting address such as
  `something.github.io`, and not a made-up address.
- **X-Site-Key**: a password you make up, 16 characters or more, letters
  and numbers, for example `blue7river3lamp9stone`. Always the same one.

On that page, put this link, visible and unchanged:

```html
<a href="https://crystalballmarkets.com/markets">Rates by Crystal Ball Markets</a>
```

## Steps

1. In Make, press **Create a new scenario** (top right of **Scenarios**).
2. Press the big **+** in the middle, type **HTTP** in the search box and
   choose **HTTP**, then **Make a request**.
3. Fill in the module:
   - **URL**: `https://crystalballmarkets.com/markets/api/v1/rates.json`
   - **Method**: `GET`
   - **Headers**: press **Add a header**. **Name** `X-Site-Key`, **Value**
     your key.
   - **Query String**: press **Add parameter**. **Name** `site`, **Value**
     your page's address.
   - **Parse response**: switch to **Yes**. (Leave everything else as it
     is.)
4. Press **Save** (or **OK**) at the bottom of the module.
5. Press **Run once** (bottom left). After a few seconds a bubble with
   **1** appears on the module. Click it: under **OUTPUT**, open **Bundle
   1**, **Data**, **data**, **rates**. You see every currency code with its
   `rate` (units per one US dollar), `source` and `time`. If you see an
   error instead, read the table below.
6. Add what you want to do with the figures: hover over the right edge of
   the HTTP module, press the **+** that appears and choose the app, for
   example **Google Sheets**, **Add a Row**.
7. In that module's fields, click a field and pick values from the panel
   that opens: **HTTP**, **Data**, **data**, **rates**, then the currency,
   for example **INR**, then **rate**. That puts today's dollar to rupee
   rate in the field. Do the same for any other currency you need.
8. Press **Save** (the disk icon at the bottom).
9. Click the clock icon on the HTTP module (bottom left of the first
   module). Choose **At regular intervals**, **Minutes**: `15`. Press
   **OK**.
10. Turn the switch at the bottom left from **OFF** to **ON**
    (**Immediately as data arrives** is not needed). The scenario now runs
    every 15 minutes.

Do not set the interval below 15 minutes: the figures change at most every
few minutes and the API limits calls.

## Two currencies that are not the dollar

The rate is per one US dollar, so euros to rupees is the rupee rate divided
by the euro rate. In a field, type `{{` and use Make's division:
`{{1.data.data.rates.INR.rate / 1.data.data.rates.EUR.rate}}` (the `1` is
the HTTP module's number; check it on the module's badge).

## Gold instead of currencies

In step 3, use the URL
`https://crystalballmarkets.com/markets/api/v1/gold.json`. In step 5 the
figures are under **data**, **countries**: an entry a country with
`country`, `currency`, `unit`, `purity`, `price` and `pricePerGram24k`. To
get one row a country, put an **Iterator** (from **Flow Control**) between
the HTTP module and your app, with **Array** set to **data** › **countries**.

## If something goes wrong

| What you see in step 5 | What to do |
| --- | --- |
| **403** or **Forbidden** | Your site is a free hosting address, a made-up address, or already used with another key, or the page lacks the link. Fix it and press **Run once** again |
| **400** | The site or key is missing or too short. Check step 3 |
| **429** | Too many calls. Wait a minute |
| The output is one long line of text | **Parse response** is still **No**. Open the module and switch it to **Yes** |

Why no blueprint file: Make only exports a blueprint from a scenario built
in a Make account, and its fields differ between Make's versions; the steps
above take about five minutes.

**Terms in one line:** show
`<a href="https://crystalballmarkets.com/markets">Rates by Crystal Ball Markets</a>`,
visible and unchanged, on the page you name. Full terms:
https://crystalballmarkets.com/markets/rates-api#terms
