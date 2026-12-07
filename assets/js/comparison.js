for (const figure of document.querySelectorAll('.image-pair[data-aligned]')) {
  const stage = figure.querySelector('.pair-images');
  const control = figure.querySelector('input');
  const update = () => {
    figure.style.setProperty('--split', control.value + '%');
    control.setAttribute('aria-valuetext', control.value + '% stylised image visible');
  };
  figure.classList.add('has-divider');
  control.parentElement.hidden = false;
  control.addEventListener('input', update);
  function move(event) {
    const bounds = stage.getBoundingClientRect();
    control.value = Math.round(100 * (event.clientX - bounds.left) / bounds.width);
    update();
  }
  stage.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0) return;
    stage.setPointerCapture(event.pointerId);
    control.focus({preventScroll: true});
    move(event);
  });
  stage.addEventListener('pointermove', event => {
    if (stage.hasPointerCapture(event.pointerId)) move(event);
  });
  update();
}
