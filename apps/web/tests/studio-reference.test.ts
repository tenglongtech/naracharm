import assert from 'node:assert/strict';
import { test } from 'node:test';
import { GET as index } from '../src/app/llms.txt/route';
import { GET as full } from '../src/app/llms-full.txt/route';
import { materialDetail } from '../src/lib/product-copy';
import { catalogProductSchema, productSchema } from '../src/lib/seo';
import { getActiveProducts } from '../src/lib/storefront';
import { shippingDestinationsLabel, shippingPreparationDays } from '../src/lib/store-policies';
import { designArticles } from '../src/lib/studio-editorial';

test('both text references use the current delivery policy and studio contact path', async () => {
  for (const route of [index, full]) {
    const response = await route();
    assert.match(response.headers.get('Content-Type') ?? '', /^text\/plain/);
    const text = await response.text();
    assert.ok(text.includes(shippingDestinationsLabel));
    assert.ok(text.includes(`${shippingPreparationDays.min}–${shippingPreparationDays.max} business days`));
    assert.match(text, /\/contact\)/);
    assert.doesNotMatch(text, /worldwide shipping|@naracharm\.com/i);
  }
});

test('the full catalog and inquiry markup use the storefront design records for every listed piece', async () => {
  const reference = await (await full()).text();
  const rows = reference.split('\n');
  for (const piece of await getActiveProducts()) {
    const row = rows.find((line) => line.includes(`/products/${piece.slug})`));
    if (piece.availability === 'preview') {
      assert.equal(Boolean(row), Boolean(designArticles[piece.slug]), piece.slug);
      continue;
    }
    assert.ok(row, piece.slug);
    const specs = piece.materials?.map(materialDetail).join(', ');
    if (specs) {
      assert.ok(row.includes(specs), piece.slug);
      const schema = catalogProductSchema(piece);
      assert.equal(schema.additionalProperty?.value, specs);
      assert.equal('material' in schema, false);
    }
    assert.equal('isSimilarTo' in productSchema(piece), false);
    assert.equal('isSimilarTo' in catalogProductSchema(piece), false);
  }
});
