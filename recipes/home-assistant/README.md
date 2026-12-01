# Home Assistant

The gold price and an exchange rate as sensors, from the free [Crystal Ball Markets rates API](https://crystalballmarkets.com/markets/rates-api), with Home Assistant’s own RESTful integration.

**Terms in one line:** show the link “Rates by Crystal Ball Markets” (to https://crystalballmarkets.com/markets) wherever the figures appear, and name in `site` a page of your own site that shows them with that link. [Full terms](https://crystalballmarkets.com/markets/rates-api#terms). A call from Home Assistant comes from a server, so it must name such a page: a dashboard alone is not one.

## Set it up

1. Add a secret of your own (16 to 200 characters) to `secrets.yaml`:

   ```yaml
   cbm_site_key: a-secret-of-your-own
   ```

   Keep the same key: the first call reserves your site for it.
2. Copy [`configuration.yaml`](configuration.yaml) into yours, with your own page in place of `https://your-site.com/rates`.
3. Check the configuration and restart Home Assistant.

You get two sensors: `sensor.gold_price_india` and `sensor.indian_rupees_per_us_dollar`.

## Another country or currency

- Gold: change `'IN'` to the country’s two-letter code and `unit_of_measurement` to its currency. `price` is in the country’s usual unit and purity (a tola in Pakistan, 10 grams in India, a gram of 21 karat in Egypt); use `.pricePerGram24k` in place of `.price` for a gram of 24 karat gold.
- Rates: change `INR` to any currency code. Every rate is units of that currency for one US dollar.

`scan_interval: 900` asks every 15 minutes, which is plenty: the files are refreshed every minute, and the API allows 60 requests a minute an address.

The figures are indicative, for information only. They are not dealing prices.
