# Excel (Power Query)

Exchange rates as a table that refreshes itself.

1. Data, Get Data, From Other Sources, Blank Query, Advanced Editor.
2. Paste [`rates.pq`](rates.pq) and set the two values at the top:
   - `Site`: the page of your own site that shows the figures, with the link
     below (a domain of your own, not a free hosting address).
   - `Key`: a secret of your own, 16 characters or more.
3. Done, then Close & Load. You get a row a currency: `code`, `rate` (units
   per US dollar), `source`, `time`.
4. Query Properties: refresh every 15 minutes at most.

A cross rate is one division: euros to rupees is `INR rate / EUR rate`.

**Terms in one line:** show
`<a href="https://crystalballmarkets.com/markets">Rates by Crystal Ball Markets</a>`,
visible and unchanged, on the page you name. Full terms:
https://crystalballmarkets.com/markets/rates-api#terms
