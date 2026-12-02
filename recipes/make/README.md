# Make

A scenario that reads the rates file on a schedule.

1. Create a scenario with the **HTTP: Make a request** module.
2. URL `https://crystalballmarkets.com/markets/api/v1/rates.json`, method
   GET.
3. Query string: `site` = the page of your own site that shows the figures,
   with the link below (a domain of your own, not a free hosting address).
4. Headers: `X-Site-Key` = a secret of your own, 16 characters or more.
5. Parse response: Yes. The figures are under `data` › `rates` › the
   currency code › `rate` (units per US dollar), with `source` and `time`.
6. Schedule: every 15 minutes at most.

For gold, use `gold.json`: `data` › `countries`, an entry a country with
`country`, `currency`, `unit`, `purity`, `price` and `pricePerGram24k`.

**Terms in one line:** show
`<a href="https://crystalballmarkets.com/markets">Rates by Crystal Ball Markets</a>`,
visible and unchanged, on the page you name. Full terms:
https://crystalballmarkets.com/markets/rates-api#terms
