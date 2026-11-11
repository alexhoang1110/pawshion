import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import ts from 'typescript';

const compile = file => ts.transpileModule(readFileSync(file, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020 },
}).outputText;
const moduleUrl = code => 'data:text/javascript;base64,' + Buffer.from(code).toString('base64');
const productsUrl = moduleUrl(compile('data/products.ts'));
const { products } = await import(productsUrl);
const { getChristmasLooks } = await import(moduleUrl(
  compile('data/collections.ts').replace('from "./products"', `from ${JSON.stringify(productsUrl)}`),
));

test('all three Christmas looks resolve to their actual catalog products', () => {
  const looks = getChristmasLooks();
  assert.deepEqual(looks.map(look => look.product.id), ['16', '17', '18']);
  for (const look of looks) {
    assert.equal(look.product, products.find(product => product.id === look.productId));
    assert.ok(readFileSync('public' + look.product.modelImage).length > 0);
    assert.ok(readFileSync('public' + look.product.image).length > 0);
  }
});

test('a missing product leaves the other looks usable without undefined entries', () => {
  const looks = getChristmasLooks(products.filter(product => product.id !== '16'));
  assert.deepEqual(looks.map(look => look.product.id), ['17', '18']);
  assert.ok(looks.every(look => look.product.modelImage));
});

test('a product removed from the collection is omitted from its looks and links', () => {
  const catalog = products.map(product => product.id === '17' ? { ...product, collection: undefined } : product);
  assert.deepEqual(getChristmasLooks(catalog).map(look => look.product.id), ['16', '18']);
});

test('empty or older catalogs do not crash either lookbook consumer', () => {
  assert.deepEqual(getChristmasLooks([]), []);
  assert.deepEqual(getChristmasLooks(products.filter(product => !product.collection)), []);
});
