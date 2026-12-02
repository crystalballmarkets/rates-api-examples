# Google Sheets

Two custom functions: `=CBM_RATE("USD", "INR")` for exchange rates and
`=CBM_GOLD("IN")` for the gold price in a country's own money.

1. In your spreadsheet: Extensions, Apps Script.
2. Paste [`Code.gs`](Code.gs) in place of the empty function and set the two
   values at the top:
   - `CBM_SITE`: the page of your own site that shows the figures, with the
     link below. It must be on a domain of your own (not a free hosting
     address).
   - `CBM_KEY`: a secret of your own, 16 characters or more. The first call
     ties your site to it.
3. Save. Use the functions in any cell. The script keeps each file for 15
   minutes, so a sheet full of formulas makes one call a quarter of an hour.

`CBM_GOLD` gives the price in the unit and purity gold is usually sold in
that country (a tola of 24 karat in Pakistan, 10 grams of 24 karat in India,
a gram of 21 karat in Egypt); `CBM_GOLD("IN", "gram24k")` gives one gram of
24 karat gold.

**Terms in one line:** show
`<a href="https://crystalballmarkets.com/markets">Rates by Crystal Ball Markets</a>`,
visible and unchanged, on the page you name. Full terms:
https://crystalballmarkets.com/markets/rates-api#terms
