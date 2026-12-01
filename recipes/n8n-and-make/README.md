# n8n and Make

Exchange rates and gold prices in an automation, from the free [Crystal Ball Markets rates API](https://crystalballmarkets.com/markets/rates-api): one HTTP request, no account and no app to install.

**Terms in one line:** show the link “Rates by Crystal Ball Markets” (to https://crystalballmarkets.com/markets) wherever the figures appear, and name in `site` a page of your own site that shows them with that link. [Full terms](https://crystalballmarkets.com/markets/rates-api#terms).

## The request

| Setting | Value |
| --- | --- |
| Method | GET |
| URL | `https://crystalballmarkets.com/markets/api/v1/rates.json` (or `gold.json`, `quotes.json`) |
| Query parameter | `site` = the page of your own site that shows the figures |
| Header | `X-Site-Key` = a secret of your own, 16 to 200 characters, the same on every call |
| Schedule | every 15 minutes at most |

The answer is JSON: `data.rates.INR.rate` is Indian rupees for one US dollar; in `gold.json`, `data.countries` lists the gold price by country (`price` in the country’s own unit and purity, `pricePerGram24k` for a gram of 24 karat gold). If the API refuses a call, its `message` says what to fix.

## n8n

1. A **Schedule Trigger** node, every 15 minutes (or slower).
2. An **HTTP Request** node: Method GET, the URL above. Turn on **Send Query Parameters** and add `site`. For the key, set Authentication to **Generic Credential Type**, **Header Auth**, with the name `X-Site-Key` and your secret as the value, so the key is kept as a credential and not in the node.
3. Read the figures in the next node with an expression, for example `{{ $json.data.rates.INR.rate }}`.

## Make

1. A scenario scheduled every 15 minutes (or slower).
2. The **HTTP** app, **Make a request**: the URL above, method GET, a header `X-Site-Key`, a query string item `site`, and **Parse response** set to Yes.
3. Map the figures in the next module, for example `data.rates.INR.rate`.

Wherever the flow shows the figures (a web page, a newsletter, a post), show the link “Rates by Crystal Ball Markets” with them.

The figures are indicative, for information only. They are not dealing prices.
