const result = document.getElementById('result');
for (const button of document.querySelectorAll('button[value]')) {
  button.addEventListener('click', async () => {
    result.removeAttribute('data-ready');
    result.textContent = 'Checking stock…';
    try {
      const response = await fetch('/api/stock?' + new URLSearchParams({ item: button.value }));
      const data = await response.json();
      result.textContent = response.ok ? `${data.stock} items in stock` : data.error;
    } catch {
      result.textContent = 'Stock check unavailable';
    }
    result.setAttribute('data-ready', '');
  });
}
