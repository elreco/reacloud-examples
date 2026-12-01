const { test } = require('node:test');
const assert = require('node:assert/strict');
const { quoteOrder } = require('./quote.cjs');

test('adding a fifth item activates the discount and free shipping', () => {
  assert.deepEqual(quoteOrder(4), {
    subtotalCents: 4800, discountCents: 0, shippingCents: 490, totalCents: 5290,
  });
  assert.deepEqual(quoteOrder(5), {
    subtotalCents: 6000, discountCents: 600, shippingCents: 0, totalCents: 5400,
  });
  assert.equal(quoteOrder(5).totalCents - quoteOrder(4).totalCents, 110);
});
