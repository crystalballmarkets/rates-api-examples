# n8n

A workflow that reads the rates file every 15 minutes and turns it into one
item a currency (`code`, `rate` in units per US dollar, `source`, `time`),
ready for a sheet, a database or a message node.

1. Workflows, Import from File: [`workflow.json`](workflow.json).
2. In the **Rates file** node set the two values:
   - query `site`: the page of your own site that shows the figures, with the
     link below (a domain of your own, not a free hosting address);
   - header `X-Site-Key`: a secret of your own, 16 characters or more. A
     credential of type Header Auth keeps it out of the workflow.
3. Add the node that uses the figures after **A row a currency**, and
   activate.

For gold, change the address to `gold.json`; each item of
`data.countries` has `country`, `currency`, `unit`, `purity`, `price` and
`pricePerGram24k`.

**Terms in one line:** show
`<a href="https://crystalballmarkets.com/markets">Rates by Crystal Ball Markets</a>`,
visible and unchanged, on the page you name. Full terms:
https://crystalballmarkets.com/markets/rates-api#terms
