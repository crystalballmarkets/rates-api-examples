# n8n

A workflow that reads the rates file every 15 minutes and turns it into one
item a currency (`code`, `rate` in units per US dollar, `source`, `time`),
ready for a sheet, a database or a message node.

Works in n8n Cloud and in a self-hosted n8n (version 1.0 or later).

## Before you start: your two values

The rates API is free for websites that show the figures with a link back.
n8n calls it from a server, so you give it two values of your own:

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

1. Download [`workflow.json`](workflow.json): open the link, then press
   **Download raw file** (the arrow pointing down, top right of the file
   view). Save it anywhere.
2. In n8n, on the left, press **Overview** (or **Workflows**), then the
   **Create Workflow** button.
3. In the empty workflow, press the **⋯** menu at the top right and choose
   **Import from File…**. Pick `workflow.json`. Three boxes appear joined by
   lines: **Every 15 minutes**, **Rates file**, **A row a currency**.
4. Double-click **Rates file**.
5. Under **Query Parameters**, the row with Name `site` has the Value
   `https://your-site.com/rates`. Replace it with your page's address.
6. Under **Headers**, the row with Name `X-Site-Key` has the Value
   `a-secret-of-your-own-16-plus`. Replace it with your own key.
7. Press **Test step** (top right of the box). On the right you see one
   result with `data` › `rates`. If you see an error instead, read the table
   below.
8. Close the box (the **×** or **Back to canvas**).
9. Double-click **A row a currency** and press **Test step**. On the right
   you see one item a currency. Close the box.
10. Press **Save** (top right).
11. Add what you want to do with the figures: press the **+** at the right
    of **A row a currency** and choose, for example, **Google Sheets**,
    **Postgres** or **Slack**. In that node, the fields are `code`, `rate`,
    `source` and `time`; drag them from the left panel into the node's
    fields.
12. Turn the switch at the top from **Inactive** to **Active**. The
    workflow now runs every 15 minutes by itself.

Do not set the schedule below 15 minutes: the figures change at most every
few minutes and the API limits calls.

## Optional: keep the key out of the workflow

In **Rates file**, set **Authentication** to **Generic Credential Type**,
**Generic Auth Type** to **Header Auth**, then **Create New Credential**:
Name `X-Site-Key`, Value your key, **Save**. Then delete the `X-Site-Key`
row under **Headers** and turn **Send Headers** off.

## Gold instead of currencies

In **Rates file**, change the URL to
`https://crystalballmarkets.com/markets/api/v1/gold.json`. In **A row a
currency**, delete all the code and paste this instead:

```js
return $input.first().json.data.countries.map(c => ({ json: c }));
```

Each item then has `country`, `currency`, `unit`, `purity`, `price` and
`pricePerGram24k`.

## If something goes wrong

| What you see in step 7 | What to do |
| --- | --- |
| **403** or **Forbidden** | Your site is a free hosting address, a made-up address, or already used with another key, or the page lacks the link. Fix it and press **Test step** again |
| **400** | The site or key is missing or too short. Check steps 5 and 6 |
| **429** | Too many calls. Wait a minute |
| **Import from File** is missing | Your n8n is older than 1.0. Update it, or copy the contents of `workflow.json` and paste them (Ctrl+V, Cmd+V on a Mac) on the empty canvas |

**Terms in one line:** show
`<a href="https://crystalballmarkets.com/markets">Rates by Crystal Ball Markets</a>`,
visible and unchanged, on the page you name. Full terms:
https://crystalballmarkets.com/markets/rates-api#terms
