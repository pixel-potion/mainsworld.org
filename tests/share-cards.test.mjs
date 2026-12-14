import assert from 'node:assert/strict';
import {readFileSync, readdirSync} from 'node:fs';
import {join} from 'node:path';
import {test} from 'node:test';
import {parse} from 'parse5';

function jpegSize(bytes) {
  assert.equal(bytes.readUInt16BE(0), 0xffd8);
  for (let i = 2; i < bytes.length - 9 && bytes[i] === 0xff;) {
    if ([0xc0, 0xc1, 0xc2].includes(bytes[i + 1])) {
      return [bytes.readUInt16BE(i + 7), bytes.readUInt16BE(i + 5)];
    }
    i += bytes.readUInt16BE(i + 2) + 2;
  }
  throw new Error('No JPEG frame found');
}

for (const source of readdirSync('docs', {recursive: true})) {
  if (!source.endsWith('.md')) continue;
  const id = source.slice(0, -3);
  const file = `${id}-v1.jpg`;
  test(`built social preview for ${id}`, () => {
    const route = id.replace(/(^|\/)index$/, '');
    const doc = parse(readFileSync(join('build', route, 'index.html'), 'utf8'));
    const html = doc.childNodes.find(node => node.tagName === 'html');
    const head = html.childNodes.find(node => node.tagName === 'head');
    const tags = head.childNodes.filter(node => node.tagName === 'meta')
      .map(node => Object.fromEntries(node.attrs.map(({name, value}) => [name, value])));
    const get = key => {
      const matches = tags.filter(tag => (tag.property ?? tag.name) === key);
      assert.equal(matches.length, 1, key);
      return matches[0].content;
    };
    const url = `https://mainsworld.org/img/share/${file}`;
    assert.equal(get('og:image'), url);
    assert.equal(get('twitter:image'), url);
    assert.equal(get('twitter:card'), 'summary_large_image');
    assert.ok(get('og:image:alt').length > 0);
    assert.equal(get('twitter:image:alt'), get('og:image:alt'));
    const bytes = readFileSync(join('build/img/share', file));
    assert.ok(bytes.length < 500_000);
    assert.deepEqual(jpegSize(bytes), [1200, 630]);
    assert.equal(get('og:image:width'), '1200');
    assert.equal(get('og:image:height'), '630');
  });
}
