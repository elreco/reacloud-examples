document.getElementById('copy').addEventListener('click', () => {
  window.notes.copy({
    text: 'Project notes\nPrepare the release notes.',
    html: '<h1>Project notes</h1><p>Prepare the release notes.</p>',
  });
});
