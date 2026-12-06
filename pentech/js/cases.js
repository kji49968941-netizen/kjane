// 시공사례: 시공 대상 고르기, 영상 카드를 누르면 위 플레이어에서 재생
const player = document.getElementById('casePlayer');
const grid = document.getElementById('caseGrid');
const filter = document.querySelector('.case-filter');
const nowTitle = document.getElementById('caseNowTitle');
const nowGroup = document.getElementById('caseNowGroup');

function play(id, autoplay = true) {
  player.dataset.id = id;
  player.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=${autoplay ? 1 : 0}&rel=0&playsinline=1" title="${nowTitle.textContent.replace(/"/g, '&quot;')}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
}

function markCurrent(id) {
  grid.querySelectorAll('.vcard').forEach((c) => c.setAttribute('aria-current', String(c.dataset.id === id)));
}

// 첫 영상: 포스터를 누르면 재생
document.getElementById('casePoster').addEventListener('click', () => play(player.dataset.id));
markCurrent(player.dataset.id);

// 카드 누르면 위 플레이어에서 재생
grid.addEventListener('click', (e) => {
  const c = e.target.closest('.vcard');
  if (!c) return;
  nowTitle.textContent = c.dataset.title;
  nowGroup.textContent = c.dataset.groupName;
  play(c.dataset.id);
  markCurrent(c.dataset.id);
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelector('.case-stage').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
});

// 시공 대상 고르기
filter.addEventListener('click', (e) => {
  const b = e.target.closest('.seg-btn');
  if (!b) return;
  filter.querySelectorAll('.seg-btn').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
  const g = b.dataset.group;
  grid.querySelectorAll('li').forEach((li) => {
    const show = g === 'all' || li.dataset.group === g;
    li.hidden = !show;
    if (show) { li.style.animation = 'none'; li.offsetHeight; li.style.animation = ''; }
  });
});

// 현장 카드의 "현장 영상"을 누르면 아래 플레이어에서 재생
document.addEventListener('click', (e) => {
  const b = e.target.closest('.site-video');
  if (!b) return;
  nowTitle.textContent = b.dataset.title;
  nowGroup.textContent = b.dataset.groupName;
  play(b.dataset.id);
  markCurrent(b.dataset.id);
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelector('.case-stage').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
});
