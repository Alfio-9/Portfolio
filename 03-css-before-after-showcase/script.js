const previewDevice = document.getElementById('previewDevice');
const chromeLabel = document.getElementById('chromeLabel');

const btnBefore = document.getElementById('btnBefore');
const btnAfter = document.getElementById('btnAfter');
const btnDesktop = document.getElementById('btnDesktop');
const btnMobile = document.getElementById('btnMobile');

let currentState = 'after';
let currentViewport = 'desktop';

function updatePreview() {
  if (!previewDevice || !chromeLabel) return;

  previewDevice.classList.toggle('is-before', currentState === 'before');
  previewDevice.classList.toggle('is-after', currentState === 'after');
  previewDevice.classList.toggle('is-desktop', currentViewport === 'desktop');
  previewDevice.classList.toggle('is-mobile', currentViewport === 'mobile');

  const stateText = currentState === 'before' ? 'Before (Buggy CSS)' : 'After (Fixed CSS)';
  const viewportText = currentViewport === 'desktop' ? 'Desktop' : 'Mobile 375px';
  chromeLabel.textContent = `Showing: ${stateText} · ${viewportText}`;
}

[btnBefore, btnAfter].forEach((btn) => {
  if (!btn) return;
  btn.addEventListener('click', () => {
    currentState = btn.dataset.state;
    btnBefore.classList.toggle('active', currentState === 'before');
    btnAfter.classList.toggle('active', currentState === 'after');
    updatePreview();
  });
});

[btnDesktop, btnMobile].forEach((btn) => {
  if (!btn) return;
  btn.addEventListener('click', () => {
    currentViewport = btn.dataset.viewport;
    btnDesktop.classList.toggle('active', currentViewport === 'desktop');
    btnMobile.classList.toggle('active', currentViewport === 'mobile');
    updatePreview();
  });
});

updatePreview();
