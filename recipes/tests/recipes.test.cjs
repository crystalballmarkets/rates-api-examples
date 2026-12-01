// Runs the Google Sheets recipe with stand-ins for Apps Script's UrlFetchApp and CacheService, against the rates
// packed with the JavaScript package (a real rates.json `data` of 19 Nov 2026) and a gold.json in the API's shape,
// and checks the Home Assistant recipe keeps to the API's terms. `node recipes/tests/recipes.test.cjs`
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const root = path.join(__dirname, '..', '..');
const sampleSource = fs.readFileSync(path.join(root, 'javascript', 'sample.js'), 'utf8');
const SAMPLE = JSON.parse(sampleSource.slice(sampleSource.indexOf('{'), sampleSource.lastIndexOf('}') + 1));
const envelope = (data) => JSON.stringify({ attribution: { required: true, text: 'Rates by Crystal Ball Markets', url: 'https://crystalballmarkets.com/markets' }, terms: 'https://crystalballmarkets.com/markets/rates-api#terms', notice: '', updated: '2026-11-19T15:53:27.851Z', data });
const RATES = envelope({ base: 'USD', rates: SAMPLE.rates });
const GOLD = envelope({
  usdPerOunce: 3639.23,
  time: '2026-12-01T14:27:26.365Z',
  countries: [
    { country: 'PK', currency: 'PKR', unit: 'tola', unitGrams: 11.6638, purity: 'k24', fineness: 1, price: 378297.96, pricePerGram24k: 32433.498, rateSource: 'central-bank', url: 'https://crystalballmarkets.com/markets/gold-price/pakistan' },
    { country: 'IN', currency: 'INR', unit: 'tenGrams', unitGrams: 10, purity: 'k24', fineness: 1, price: 107000.5, pricePerGram24k: 10700.05, rateSource: 'crystalballmarkets', url: 'https://crystalballmarkets.com/markets/gold-price/india' },
  ],
});

/** A fresh copy of the recipe with its own cache and a record of every fetch. */
function sheet(answer = (url) => ({ code: 200, body: url.includes('gold.json') ? GOLD : RATES })) {
  const store = new Map();
  const fetches = [];
  const context = {
    CacheService: { getScriptCache: () => ({ get: (k) => store.get(k) ?? null, put: (k, v, s) => { assert.ok(s >= 60, 'kept at least 60 seconds'); store.set(k, v); } }) },
    UrlFetchApp: {
      fetch: (url, options) => {
        fetches.push({ url, options });
        const { code, body } = answer(url);
        return { getResponseCode: () => code, getContentText: () => body };
      },
    },
  };
  vm.createContext(context);
  vm.runInContext(fs.readFileSync(path.join(root, 'recipes', 'google-sheets', 'cbm-rates.gs'), 'utf8'), context);
  return { context, fetches, store };
}

test('CBM_RATE reads rates.json once, names the site and sends the key', () => {
  const { context, fetches } = sheet();
  assert.equal(context.CBM_RATE('USD', 'INR'), SAMPLE.rates.INR.rate);
  assert.equal(context.CBM_RATE('usd', ' inr '), SAMPLE.rates.INR.rate);
  assert.equal(context.CBM_RATE('INR', 'USD'), 1 / SAMPLE.rates.INR.rate);
  assert.equal(context.CBM_RATE('EUR', 'GBP'), SAMPLE.rates.GBP.rate / SAMPLE.rates.EUR.rate);
  assert.equal(fetches.length, 1, 'one fetch, then the cache');
  assert.equal(fetches[0].url, 'https://crystalballmarkets.com/markets/api/v1/rates.json?site=https%3A%2F%2Fyour-site.com%2Frates');
  assert.equal(fetches[0].options.headers['X-Site-Key'], 'a-secret-of-your-own');
  assert.ok(fetches[0].options.headers['X-Site-Key'].length >= 16, 'the key the API asks for is 16 characters or more');
  assert.throws(() => context.CBM_RATE('USD', 'XYZ'), /Unknown currency code/);
});

test('CBM_GOLD gives the country’s own unit and purity, or a gram of 24 karat', () => {
  const { context } = sheet();
  assert.equal(context.CBM_GOLD('PK'), 378297.96);
  assert.equal(context.CBM_GOLD('in', 'gram'), 10700.05);
  assert.throws(() => context.CBM_GOLD('ZZ'), /No gold price for ZZ/);
});

test('a refusal shows the API’s own message and is not kept', () => {
  const message = 'Requests from your-site.com are refused because there is no link to crystalballmarkets.com.';
  const { context, store } = sheet(() => ({ code: 403, body: JSON.stringify({ error: 'attribution required', message }) }));
  assert.throws(() => context.CBM_RATE('USD', 'INR'), (e) => e.message === message);
  assert.equal(store.size, 0);
});

test('the Home Assistant recipe asks at most every 15 minutes and keeps the key a secret', () => {
  const yaml = fs.readFileSync(path.join(root, 'recipes', 'home-assistant', 'configuration.yaml'), 'utf8');
  for (const [, seconds] of yaml.matchAll(/scan_interval:\s*(\d+)/g)) assert.ok(Number(seconds) >= 900);
  assert.match(yaml, /X-Site-Key: !secret cbm_site_key/);
  assert.match(yaml, /\?site=https:\/\/your-site\.com\/rates/);
});

test('every recipe repeats the terms and links the docs', () => {
  for (const dir of ['google-sheets', 'excel', 'home-assistant', 'n8n-and-make']) {
    const readme = fs.readFileSync(path.join(root, 'recipes', dir, 'README.md'), 'utf8');
    assert.match(readme, /Rates by Crystal Ball Markets/, dir);
    assert.match(readme, /https:\/\/crystalballmarkets\.com\/markets\/rates-api/, dir);
    assert.doesNotMatch(readme, / [–—] |[–—]/, `${dir}: no dashes as punctuation`);
  }
});
