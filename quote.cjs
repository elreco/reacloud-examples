function quoteOrder(quantity) {
  const subtotalCents = quantity * 1200;
  const discountCents = quantity >= 5 ? Math.floor(subtotalCents * 0.1) : 0;
  const shippingCents = subtotalCents >= 6000 ? 0 : 490;
  return { subtotalCents, discountCents, shippingCents, totalCents: subtotalCents - discountCents + shippingCents };
}

module.exports = { quoteOrder };
