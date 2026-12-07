// The poster and project links also work without scripting.
for (const button of document.querySelectorAll('.preview-toggle')) {
  const preview = document.getElementById(button.getAttribute('aria-controls'));
  if (!preview.canPlayType('video/webm')) continue;
  button.hidden = false;
  preview.addEventListener('play', () => { button.textContent = 'Pause preview'; });
  preview.addEventListener('pause', () => { button.textContent = 'Play preview'; });
  button.addEventListener('click', async () => {
    if (preview.paused) {
      try {
        await preview.play();
      } catch {
        button.textContent = 'Preview unavailable';
        button.disabled = true;
      }
    } else {
      preview.pause();
    }
  });
}
