const elements = document.querySelectorAll('[data-changingtext]');
for (const el of elements) {
  const alternativeTexts = el.getAttribute('data-changingtext').split(',');
  const alternativeElements = alternativeTexts.map(text => text.split('').map(char => `<span>${char}</span>`).join(''))
  let nextTextIndex = 1;
  el.innerHTML = alternativeElements[0];
  setInterval(function () {
    el.classList.add('changing-text');
    const nextElement = alternativeElements[nextTextIndex];
    setTimeout(function () {
      el.innerHTML = nextElement;
      setTimeout(() => {
        el.classList.remove('changing-text');
      }, 100);
    }, 3000);
    nextTextIndex = (nextTextIndex + 1) % alternativeElements.length;
  },
    6000);
}
