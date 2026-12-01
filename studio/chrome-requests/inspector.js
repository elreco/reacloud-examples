const records = await fetch('/capture.json').then(response => response.json());
const results = document.getElementById('results');
const filter = document.getElementById('failures');
const count = document.getElementById('count');

function render() {
  const visible = records.filter(record => !filter.checked || record.status >= 400);
  const rows = visible.map(record => {
    const row = document.createElement('tr');
    row.toggleAttribute('data-failed', record.status >= 400);
    for (const value of [record.action, record.method + ' ' + record.path, record.status, record.result]) {
      const cell = document.createElement('td');
      cell.textContent = value;
      row.append(cell);
    }
    return row;
  });
  results.replaceChildren(...rows);
  count.textContent = `${visible.length} of ${records.length} requests`;
}

filter.addEventListener('change', render);
render();
