/**
 * Crystal Ball Markets rates in Google Sheets (Extensions, Apps Script).
 *
 *   =CBM_RATE("USD", "INR")        rupees for one US dollar
 *   =CBM_GOLD("IN")                gold in India, in rupees, in the unit and purity sold there
 *   =CBM_GOLD("IN", "gram24k")     one gram of 24 karat gold, in rupees
 *
 * Terms: show <a href="https://crystalballmarkets.com/markets">Rates by Crystal Ball Markets</a>,
 * visible and unchanged, on the page of your site named in CBM_SITE.
 * Full terms: https://crystalballmarkets.com/markets/rates-api#terms
 */
const CBM_SITE = 'https://your-site.com/rates'; // the page of your own site that shows the figures, with the link
const CBM_KEY = 'a-secret-of-your-own-16-plus'; // any secret of your own, 16 characters or more
const CBM_API = 'https://crystalballmarkets.com/markets/api/v1/';

function cbmFile_(name) {
  const cache = CacheService.getScriptCache();
  const hit = cache.get('cbm-' + name);
  if (hit) return JSON.parse(hit);
  const res = UrlFetchApp.fetch(CBM_API + name + '?site=' + encodeURIComponent(CBM_SITE), {
    headers: { 'X-Site-Key': CBM_KEY },
    muteHttpExceptions: true,
  });
  const body = res.getContentText();
  const json = JSON.parse(body);
  if (res.getResponseCode() !== 200) throw new Error(json.message || json.error || 'HTTP ' + res.getResponseCode());
  cache.put('cbm-' + name, body, 900); // a quarter of an hour: well inside the API's limits
  return json;
}

/** Units of `to` for one unit of `from`. */
function CBM_RATE(from, to) {
  const rates = cbmFile_('rates.json').data.rates; // { INR: { rate, source, time }, ... }, units per US dollar
  const perUsd = (code) => (code === 'USD' ? 1 : rates[code] && rates[code].rate);
  const a = perUsd(String(from).toUpperCase());
  const b = perUsd(String(to).toUpperCase());
  if (!a || !b) throw new Error('Unknown currency code');
  return b / a;
}

/** Gold in a country's own money: its usual unit and purity, or "gram24k". */
function CBM_GOLD(country, what) {
  const list = cbmFile_('gold.json').data.countries;
  const row = list.find((c) => c.country === String(country).toUpperCase());
  if (!row) throw new Error('No gold price for ' + country);
  return what === 'gram24k' ? row.pricePerGram24k : row.price;
}
