# Excel

A table of exchange rates in Excel, refreshed from the free [Crystal Ball Markets rates API](https://crystalballmarkets.com/markets/rates-api) with Power Query. No add-in and no code.

**Terms in one line:** show the link “Rates by Crystal Ball Markets” (to https://crystalballmarkets.com/markets) wherever the figures appear, and name in `site` a page of your own site that shows them with that link. [Full terms](https://crystalballmarkets.com/markets/rates-api#terms).

## Set it up

1. Data, Get Data, From Other Sources, From Web, then **Advanced**.
2. URL parts: `https://crystalballmarkets.com/markets/api/v1/rates.json?site=https://your-site.com/rates`, with your own page in place of `https://your-site.com/rates`.
3. HTTP request header parameters: `X-Site-Key`, and a secret of your own (16 to 200 characters). Keep the same key: the first call reserves your site for it.
4. OK. In the Power Query editor, click **Record** next to `data`, then **Record** next to `rates`, then **Into Table**. Expand the `Value` column to `rate`, `source` and `time`.
5. Rename `Name` to `Currency` and `rate` to `Per US dollar`, then Close and Load.

Each row is a currency: how many units of it one US dollar buys, where the rate comes from and when it was priced.

## Keep it fresh

Query Properties, Refresh every **15** minutes or more. A shorter interval brings nothing new and counts against the API’s 60 requests a minute.

## Add the link

Put the link next to the table, for example in the cell above it:

```
=HYPERLINK("https://crystalballmarkets.com/markets", "Rates by Crystal Ball Markets")
```

## Gold

The same steps with `gold.json` give the gold price in 69 countries. In step 4 click **List** next to `countries`, then **To Table**, and expand the records: `price` is in the country’s own unit and purity (`unit`, `purity`), `pricePerGram24k` is a gram of 24 karat gold.

The figures are indicative, for information only. They are not dealing prices.
