// Reserve stable filenames while keeping empty galleries out of the public view.
const localPreview = ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);
for (const slot of document.querySelectorAll('[data-capture]')) {
  showCapture(slot);
}

async function showCapture(slot) {
  const link = slot.querySelector('a');
  const video = slot.querySelector('video');
  let available = false;
  try {
    const response = await fetch(link.href, { method: 'HEAD' });
    available = response.ok && !response.headers.get('content-type')?.includes('text/html');
  } catch {
    // A direct file preview has no HTTP server to check the capture.
  }
  if (available) {
    video.src = link.href;
    slot.hidden = false;
  } else if (localPreview) {
    slot.querySelector('figure').hidden = true;
    slot.querySelector('details').hidden = false;
    slot.hidden = false;
  }
}

