/**
 * Exchange rates and gold prices in Google Sheets, from the free Crystal Ball Markets rates API.
 * https://crystalballmarkets.com/markets/rates-api
 *
 * Paste this file into Extensions, Apps Script, set the two values below and save. Then, in any cell:
 *   =CBM_RATE("USD", "INR")   rupees for one US dollar
 *   =CBM_RATE("EUR", "GBP")   pounds for one euro (worked out through the US dollar)
 *   =CBM_GOLD("IN")           the gold price in India, in the country's own unit and purity
 *   =CBM_GOLD("IN", "gram")   a gram of 24 karat gold in Indian rupees
 *
 * Terms: show the link "Rates by Crystal Ball Markets" (https://crystalballmarkets.com/markets) wherever the
 * figures appear, and name in CBM_SITE a page of your own site that shows them with that link.
 */
const CBM_SITE = 'https://your-site.com/rates'; // the page of yours that shows the figures, with the link
const CBM_KEY = 'a-secret-of-your-own'; // 16 to 200 characters, the same on every call

const CBM_API = 'https://crystalballmarkets.com/markets/api/v1/';
const CBM_KEEP_SECONDS = 900; // a quarter of an hour: well inside the API's limits

/** The `data` part of one of the API's files, kept in the script's cache between calls. */
function cbmData_(file) {
  const cache = CacheService.getScriptCache();
  const name = 'cbm-' + file;
  let body = cache.get(name);
  if (!body) {
    const res = UrlFetchApp.fetch(CBM_API + file + '?site=' + encodeURIComponent(CBM_SITE), {
      headers: { 'X-Site-Key': CBM_KEY },
      muteHttpExceptions: true,
    });
    body = res.getContentText();
    if (res.getResponseCode() !== 200) {
      // The API says what is wrong in `message` (a missing link, an unknown site, too many calls).
      let message = 'HTTP ' + res.getResponseCode();
      try { message = JSON.parse(body).message || message; } catch (e) { /* not JSON */ }
      throw new Error(message);
    }
    cache.put(name, body, CBM_KEEP_SECONDS);
  }
  return JSON.parse(body).data;
}

/**
 * Units of `to` for one `from`.
 * @param {string} from Currency code, such as "USD".
 * @param {string} to Currency code, such as "INR".
 * @return {number}
 * @customfunction
 */
function CBM_RATE(from, to) {
  const rates = cbmData_('rates.json').rates; // { INR: { rate, source, time }, ... }, units a US dollar
  const perUsd = (code) => {
    const c = String(code).trim().toUpperCase();
    return c === 'USD' ? 1 : rates[c] && rates[c].rate;
  };
  if (!perUsd(from) || !perUsd(to)) throw new Error('Unknown currency code');
  return perUsd(to) / perUsd(from);
}

/**
 * The gold price in a country's money: in its usual unit and purity, or for a gram of 24 karat gold.
 * @param {string} country Two-letter country code, such as "IN".
 * @param {string} [per] "gram" for a gram of 24 karat gold; left out, the country's own unit and purity.
 * @return {number}
 * @customfunction
 */
function CBM_GOLD(country, per) {
  const code = String(country).trim().toUpperCase();
  const row = cbmData_('gold.json').countries.find((c) => c.country === code);
  if (!row) throw new Error('No gold price for ' + code);
  return String(per || '').toLowerCase() === 'gram' ? row.pricePerGram24k : row.price;
}
