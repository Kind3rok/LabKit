import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { inflateRawSync } from 'node:zlib';
import { Script, runInNewContext } from 'node:vm';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const source = html.match(/<script>([\s\S]*?)<\/script>/)[1];

test('the browser script parses', () => {
  new Script(source);
});

// Load just the archive helpers, without the browser UI or a DOM dependency.
const helpers = source.slice(source.indexOf('const sampleData='), source.indexOf('async function read('));
const { sampleData, unzip, crc } = runInNewContext(helpers + '\n({sampleData, unzip, crc})', { TextDecoder, TextEncoder });
const archive = unzip(new Uint8Array(Buffer.from(sampleData, 'base64')));

test('the example contains the required Word parts', () => {
  for (const key of ['[Content_Types].xml', '_rels/.rels', 'word/styles.xml', 'word/document.xml']) {
    assert.ok(archive.has(key), key);
  }
});

test('the sample report decompresses with the expected size and checksum', () => {
  const part = archive.get('word/document.xml');
  const xml = inflateRawSync(part.b);
  assert.equal(xml.length, part.length);
  assert.equal(crc(xml), Buffer.from(part.c).readUInt32LE(16));
  assert.match(xml.toString(), /Измерение сопротивления/);
});
