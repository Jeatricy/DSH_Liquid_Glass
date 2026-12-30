import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import test from 'node:test';
import { runInNewContext } from 'node:vm';
import * as React from 'react';

const require = createRequire(import.meta.url);
const manifest = require('../package.json');

test('the release allows only the eight validated DSH builds', () => {
  assert.deepEqual(manifest.engines.dsh.split(/\s*\|\|\s*/).sort(), [
    '0.2.1-rc.5', '0.2.2-rc.1', '0.2.2-rc.3', '0.2.2-rc.5', '0.3.0-rc.1', '0.3.0-rc.2', '0.3.0-rc.3', '0.4.0-rc.2',
  ]);
});

test('the release includes exported locale metadata and the README preview', async () => {
  for (const language of ['en', 'zh']) {
    const file = `locale/${language}.json`;
    assert.ok(manifest.files.includes(file));
    const { meta } = require(`${manifest.name}/${file}`);
    assert.ok(meta.title.trim() && meta.description.trim());
  }
  assert.ok(manifest.files.includes('docs/images/preview.png'));
  for (const file of manifest.files) assert.ok((await readFile(new URL(`../${file}`, import.meta.url))).length, file);
});

test('the client bundle registers lazily and imports only shared React', async () => {
  const entries = [];
  const bundle = await readFile(require.resolve(`${manifest.name}/client`), 'utf8');
  assert.ok(bundle.startsWith(`/* ${manifest.name} ${manifest.version} `));
  runInNewContext(bundle, { window: { __ModuleLoader__: { load: entry => entries.push(entry) } } });
  assert.deepEqual(entries.map(entry => entry.id), [manifest.name]);
  const plugin = entries[0].factory(id => {
    assert.equal(id, 'react');
    return React;
  });
  assert.deepEqual([...plugin.inject], ['slots', 'theme']);
  assert.equal(typeof plugin.apply, 'function');
});
