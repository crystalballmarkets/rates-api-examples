# Recipes

The rates API in tools people already use, without writing an app.

| Folder | Tool | What you get |
| --- | --- | --- |
| [`google-sheets/`](google-sheets) | Google Sheets (Apps Script) | `=CBM_RATE("USD", "INR")` and `=CBM_GOLD("IN")` |
| [`excel/`](excel) | Excel (Power Query) | a ready workbook, `rates.xlsx`: a table, a row a currency |
| [`home-assistant/`](home-assistant) | Home Assistant | sensors for gold in your country and an exchange rate |
| [`n8n/`](n8n) | n8n | a workflow, an item a currency every 15 minutes |
| [`make/`](make) | Make | the HTTP module set up step by step |

All of them call from a server, so each needs two values of your own: the
page of your site that shows the figures (`site`) and a secret of 16
characters or more (`X-Site-Key`). Read each file at most every 15 minutes.

**Terms in one line:** show
`<a href="https://crystalballmarkets.com/markets">Rates by Crystal Ball Markets</a>`,
visible and unchanged, on the page you name. Full terms:
https://crystalballmarkets.com/markets/rates-api#terms
