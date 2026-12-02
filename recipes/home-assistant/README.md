# Home Assistant

Sensors for the gold price in a country's own money and for an exchange
rate, through Home Assistant's built-in `rest` integration.

1. Add [`configuration.yaml`](configuration.yaml)'s `rest:` block to your
   own `configuration.yaml`, and `cbm_site_key: <a secret of your own, 16
   characters or more>` to `secrets.yaml`.
2. Replace `https://your-site.com/rates` with the page of your own site that
   shows the figures with the link below (a domain of your own, not a free
   hosting address).
3. Change `IN` and `INR` to your country and currency. Restart.

`price` is one unit at the purity gold is usually sold in that country
(`unit` and `purity` in the same entry say which: 10 grams of 24 karat in
India, a tola in Pakistan, a gram of 21 karat in Egypt); `pricePerGram24k`
is one gram of 24 karat gold. `scan_interval: 900` reads each file every 15
minutes.

**Terms in one line:** show
`<a href="https://crystalballmarkets.com/markets">Rates by Crystal Ball Markets</a>`,
visible and unchanged, on the page you name. Full terms:
https://crystalballmarkets.com/markets/rates-api#terms
