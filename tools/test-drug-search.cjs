// Run with node tools/test-drug-search.cjs from the repository root.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { performance } = require('node:perf_hooks');
const root = path.resolve(__dirname, '..');
const read = name => fs.readFileSync(path.join(root, 'js', name), 'utf8');
const document = {
  currentScript: { src: 'https://example.test/js/drug-lookup.js' },
  readyState: 'loading', addEventListener() {}, dispatchEvent() {},
  querySelector() { return null; }, getElementById() { return null; }
};
const context = {
  document, URL, AbortController, Event, setTimeout, clearTimeout, performance,
  location: { href: 'https://example.test/' },
  fetch: async url => ({ ok: true, json: async () => JSON.parse(read(new URL(url).pathname.split('/').pop())) })
};
context.window = context;
vm.createContext(context);
vm.runInContext(read('data.js'), context);
vm.runInContext(read('drug-lookup.js'), context);
vm.runInContext(read('search.js'), context);
(async () => {
  await context.DrugLookup.warm();
  const lookup = context.DrugLookup;
  const run = q => context.NXSearch.run(q).html;
  assert.equal(lookup.ready(), true);
  assert.ok(lookup.size() > 19000);
  assert.equal(lookup.find('Фуросемид').exactRule.cls, 'S5');
  assert.equal(lookup.find('Furosemid D').exactRule, null);
  assert.ok(lookup.find('Furosemid D').matches.length);
  assert.equal(lookup.find('Paracetamol').exactReference.id, '161');
  assert.equal(lookup.find('Mildronate').exactProduct.ingredients[0], 'Meldonium');
  assert.match(run('Mildronate'), /S4/);
  assert.match(run('Furosemid'), /S5/);
  assert.match(run('Tramadol + Morfin'), /2 Musobaqada taqiqlangan/);
  assert.match(run('Furosemid + Salbutamol'), /qo‘shimcha qoidalari/);
  assert.doesNotMatch(run('Furosemid D'), /Har doim taqiqlangan/);
  assert.doesNotMatch(run('Paracetamol'), /Har doim taqiqlangan/);
  assert.match(run('Salbutamol'), /1600 mkg/);
  assert.equal(lookup.find('A+D Original').exactRule, null);
  console.log('Drug search regression checks passed:', lookup.size(), 'entries');
})().catch(error => { console.error(error); process.exitCode = 1; });
