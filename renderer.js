document.querySelector('#quote').addEventListener('click', async () => {
  const quantity = document.querySelector('#quantity').valueAsNumber;
  const quote = await window.orders.quote(quantity);
  document.querySelector('#total').value = `${(quote.totalCents / 100).toFixed(2)} EUR`;
});
