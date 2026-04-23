const data = window.invitationData;

const setText = (selector, value) => {
  document.querySelectorAll(`[data-field="${selector}"]`).forEach((node) => {
    node.textContent = value;
  });
};

const setImage = (key, src) => {
  document.querySelectorAll(`[data-image="${key}"]`).forEach((img) => {
    img.src = src;
  });
};

const spreads = Array.from(document.querySelectorAll('.spread'));
const dotRoot = document.getElementById('spreadDots');
let currentSpread = 0;

const spreadNames = ['Cover spread', 'Program spread', 'Guide spread'];

function renderTimeline() {
  const root = document.getElementById('timelineList');
  root.innerHTML = data.timeline.map((item) => `
    <article class="timeline-item">
      <div class="timeline-time">${item.time}</div>
      <div class="timeline-label">${item.label}</div>
    </article>
  `).join('');
}

function renderSwatches() {
  const root = document.getElementById('dressSwatches');
  root.innerHTML = data.dressCode.colors.map((item) => `
    <div class="swatch">
      <div class="swatch-chip" style="background:${item.hex}"></div>
      <span>${item.name}</span>
    </div>
  `).join('');
}

function updateSpread(index) {
  currentSpread = (index + spreads.length) % spreads.length;
  spreads.forEach((spread, spreadIndex) => {
    spread.classList.toggle('is-active', spreadIndex === currentSpread);
  });
  Array.from(dotRoot.querySelectorAll('.spread-dot')).forEach((dot, dotIndex) => {
    dot.setAttribute('aria-current', String(dotIndex === currentSpread));
  });
}

function renderDots() {
  dotRoot.innerHTML = spreadNames.map((name, index) => `
    <button class="spread-dot" type="button" data-index="${index}" aria-current="${index === 0}">${name}</button>
  `).join('');
  dotRoot.addEventListener('click', (event) => {
    const target = event.target.closest('.spread-dot');
    if (!target) return;
    updateSpread(Number(target.dataset.index));
  });
}

function populate() {
  document.title = data.pageTitle + ' | Booklet Theme';
  setText('heroTag', data.heroTag);
  setText('coupleDisplay', data.couple.display);
  setText('introCopy', data.introCopy);
  setText('dateLabel', data.date.label);
  setText('dateTime', data.date.time);
  setText('dateDay', data.date.dayOfWeek);
  setText('ceremonyName', data.venues.ceremony.name);
  setText('ceremonyAddress', data.venues.ceremony.address);
  setText('receptionName', data.venues.reception.name);
  setText('receptionAddress', data.venues.reception.address);
  setText('familyNames', data.couple.families);
  setText('dressCodeLabel', data.dressCode.label);
  setText('dressCodeNote', data.dressCode.note);

  setImage('cover', data.images.cover);
  setImage('invitation', data.images.invitation);
  setImage('entourage', data.images.entourage);
  setImage('guide', data.images.guide);

  ['topInviteLink', 'spreadInviteLink'].forEach((id) => {
    const link = document.getElementById(id);
    link.href = data.invitationLink;
  });
}

document.querySelector('.prev').addEventListener('click', () => updateSpread(currentSpread - 1));
document.querySelector('.next').addEventListener('click', () => updateSpread(currentSpread + 1));

document.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft') updateSpread(currentSpread - 1);
  if (event.key === 'ArrowRight') updateSpread(currentSpread + 1);
});

populate();
renderTimeline();
renderSwatches();
renderDots();
updateSpread(0);
