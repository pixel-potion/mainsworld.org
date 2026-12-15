import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {existsSync, readFileSync} from 'node:fs';
import {test} from 'node:test';

test('publishes a country lookup with distinct claim and withdrawal guidance', () => {
  execFileSync(process.execPath, ['node_modules/@docusaurus/core/bin/docusaurus.mjs', 'build'], {
    stdio: 'pipe',
  });

  const toVisibleText = (html) =>
    html
      .replace(/<[^>]+>/g, ' ')
      .replace(/&(amp|#39|quot|lt|gt|nbsp);/g, ' ')
      .replace(/\s+/g, ' ');
  const page = toVisibleText(readFileSync('build/country-availability/index.html', 'utf8'));

  assert.match(page, /Country availability/);
  assert.match(page, /Orb verification/);
  assert.match(page, /Receive \$MAIN/);
  assert.match(page, /Swap \$MAIN/);
  assert.match(page, /Withdraw local currency/);
  assert.equal((page.match(/Withdrawal route unconfirmed/g) ?? []).length, 29);
  assert.doesNotMatch(page, /confirmed today/);
  const html = readFileSync('build/country-availability/index.html', 'utf8');
  assert.match(html, /<select\b/);
  assert.doesNotMatch(html, /<table\b/);
  assert.equal((html.match(/<option\b/g) ?? []).length, 30);
  const rows = JSON.parse(readFileSync('src/components/countries.json', 'utf8'));
  assert.deepEqual(rows.filter(row => row.ripio).map(row => row.country), ['Argentina', 'Colombia', 'Mexico']);
  for (const country of [
    'Argentina',
    'Australia',
    'Brazil',
    'Canada',
    'Chile',
    'Colombia',
    'France',
    'Germany',
    'Ghana',
    'India',
    'Indonesia',
    'Italy',
    'Japan',
    'Kenya',
    'Malaysia',
    'Mexico',
    'Nigeria',
    'Peru',
    'Philippines',
    'Poland',
    'Portugal',
    'Singapore',
    'South Africa',
    'South Korea',
    'Spain',
    'Uganda',
    'United Arab Emirates',
    'United Kingdom',
    'United States',
  ]) {
    assert.ok(page.includes(country), country);
  }
  assert.doesNotMatch(page, /WhatsApp/);
  assert.equal(existsSync('build/around-the-world/uganda/index.html'), false);
});

test('keeps the claim, transfer and pool guidance consistent in the built guide', () => {
  const html = readFileSync('build/your-main-on-chain/index.html', 'utf8');
  const text = html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
  assert.match(text, /whole amount of at least 1 earned \$MAIN/);
  assert.match(text, /Queued .*to cancel it/);
  assert.match(text, /Minted .*World Chain may still be confirming/);
  assert.match(text, /\$MAIN on World Chain .*deposit screen explicitly lists both/);
  assert.match(text, /USDC\.e/);
  assert.match(text, /0\.0375%/);
  assert.doesNotMatch(html, /0\.038%|geckoterminal\.com/);
  const fields = [...html.matchAll(/<code dir="?ltr"?>([^<]+)<\/code>/g)].map(match => match[1]);
  assert.deepEqual(fields, [
    '0xe734c938260e5E96088EE36110b0dFf1AeFF528e',
    '0x79A02482A880bCE3F13e09Da970dC34db4CD24d1',
    'https://worldchain-mainnet.g.alchemy.com/public',
    '0x3bdd52d0f613331250ebedc80746b9f42fe45e0551805443cb487efeace0c45f',
  ]);
  assert.ok(html.includes('https://app.uniswap.org/explore/pools/worldchain/' + fields[3]));
  assert.equal((html.match(/>Copy<\/span>/g) ?? []).length, fields.length);
  const messages = locale => JSON.parse(readFileSync(`src/i18n/${locale}.json`, 'utf8'));
  assert.deepEqual(Object.keys(messages('en')).sort(), Object.keys(messages('es')).sort());
});
