for (const figure of document.querySelectorAll('.compare')) {
  const slider = figure.querySelector('input');
  const control = figure.querySelector('[hidden]');
  function update() {
    figure.style.setProperty('--split', slider.value + '%');
    slider.setAttribute('aria-valuetext', slider.value + '% stylised image visible');
  }
  slider.addEventListener('input', update);
  figure.classList.add('ready');
  control.hidden = false;
  update();
}

