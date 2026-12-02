# Excel (Power Query)

Exchange rates as a table in Excel that updates when you press Refresh.

You need Excel for Windows (Microsoft 365, 2021, 2019 or 2016) or Excel for
Mac with a Microsoft 365 subscription, kept up to date (older Mac versions
have no Power Query Editor). Excel on the web can show the table but cannot
change the query.

## Before you start: your two values

The rates API is free for websites that show the figures with a link back.
Excel calls it like a server does, so you give it two values of your own:

- **Site**: the address of the page on **your own website** where the
  figures will appear, for example `https://www.example-travel.com/rates`.
  It must be on a domain you own, not a free hosting address such as
  `something.github.io` or `something.pages.dev`, and it must not be a
  made-up address.
- **Key**: a password you make up, 16 characters or more, letters and
  numbers, for example `blue7river3lamp9stone`. Use the same one every time.
  It is not a password for any account; it just proves the calls are yours.

On that page, put this link, visible and unchanged:

```html
<a href="https://crystalballmarkets.com/markets">Rates by Crystal Ball Markets</a>
```

Without the link the API warns, then refuses your calls a day later.

## Steps (Windows)

1. Download [`rates.xlsx`](rates.xlsx): open the link, then press the
   **Download raw file** button (the arrow pointing down, top right of the
   file view).
2. Open the file in Excel. If a yellow bar says **PROTECTED VIEW**, press
   **Enable Editing**. If a second bar says **SECURITY WARNING External Data
   Connections have been disabled**, press **Enable Content**.
3. On the ribbon, open the **Data** tab and press **Queries & Connections**.
   A panel opens on the right with one query called **Rates**.
4. Right-click **Rates** and choose **Edit**. The Power Query Editor opens.
5. In the editor, on the **Home** tab, press **Advanced Editor**.
6. You see the query. Change only the text between the quotation marks on
   these two lines, and keep the quotation marks and the comma at the end:

   ```
   Site = "https://your-site.com/rates",
   Key = "a-secret-of-your-own-16-plus",
   ```

   becomes, for example:

   ```
   Site = "https://www.example-travel.com/rates",
   Key = "blue7river3lamp9stone",
   ```

7. Press **Done**.
8. If a yellow bar says **Please specify how to connect**, press **Edit
   Credentials**, choose **Anonymous** on the left, then **Connect**.
9. If a yellow bar says **Information is required about data privacy**,
   press **Continue**, set the level to **Public**, then **Save**.
10. You now see a row a currency. On the **Home** tab press **Close &
    Load**. The table on the sheet fills in: `code` (the currency),
    `rate` (units of that currency per one US dollar), `source` and `time`.
11. Save the workbook.

To update the figures later: **Data** tab, **Refresh All**.

## Steps (Mac)

The same as Windows, with these names:

- Step 3: **Data** tab, **Queries & Connections**.
- Step 4: in the panel, right-click **Rates**, **Edit**.
- Step 5: in the Power Query Editor, **Advanced Editor** is on the
  **Home** tab, or under **Query** in the menu bar.
- Step 8: choose **Anonymous** and **Connect** if Excel asks how to
  connect.

## Refresh by itself (optional)

**Data** tab, **Queries & Connections**, right-click **Rates**,
**Properties**, tick **Refresh every** and type **15** minutes (no less:
the figures change at most every few minutes, and the API limits calls).
Tick **Refresh data when opening the file** if you want fresh figures on
opening. Press **OK**.

## Using the figures

The rate is per one US dollar. To convert between two other currencies,
divide one rate by the other. With the table on the sheet, euros to Indian
rupees is:

```
=XLOOKUP("INR",Rates[code],Rates[rate]) / XLOOKUP("EUR",Rates[code],Rates[rate])
```

(The table may be called `Query1`: click inside it, and the name is on the
**Table Design** tab, top left. Use that name in the formula, or rename it
to `Rates` there.)

## If something goes wrong

| What you see | What to do |
| --- | --- |
| An error that mentions **(403)** or **Forbidden** | Your Site is a free hosting address, a made-up address, or already used with another Key, or the page lacks the link. Check the Site and the link, then **Refresh All** |
| An error that mentions **(400)** | The Site or Key is missing or too short. Check step 6 |
| An error that mentions **(429)** | Too many refreshes. Wait a minute; keep automatic refresh at 15 minutes or more |
| **The column 'rate' of the table wasn't found** | The query was changed by mistake. Download `rates.xlsx` again and start from step 2 |
| The queries panel is empty | Your Excel has no Power Query (Excel 2013 or older, or Excel on the web). Use the Google Sheets recipe instead |

You can also paste [`rates.pq`](rates.pq) into a blank query of any
workbook (**Data**, **Get Data**, **From Other Sources**, **Blank Query**,
**Advanced Editor**) and follow steps 6 to 11.

**Terms in one line:** show
`<a href="https://crystalballmarkets.com/markets">Rates by Crystal Ball Markets</a>`,
visible and unchanged, on the page you name. Full terms:
https://crystalballmarkets.com/markets/rates-api#terms
