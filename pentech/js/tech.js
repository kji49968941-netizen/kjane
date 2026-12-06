// 기술공법 페이지: 공법 탭 전환, 공정 사진 바꾸기, 영상 그 자리에서 재생

/* ---------- 공법 탭 전환 (주소 #roofguard / #polyurea 로 바로 열기) ---------- */
const tabs = [...document.querySelectorAll('.method-tab')];

function selectMethod(key, { focus = false, push = false } = {}) {
  const tab = tabs.find((t) => t.dataset.key === key) || tabs[0];
  tabs.forEach((t) => {
    const on = t === tab;
    t.setAttribute('aria-selected', String(on));
    t.tabIndex = on ? 0 : -1;
    document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
  });
  if (focus) tab.focus();
  if (push) history.replaceState(null, '', `#${tab.dataset.key}`);
  stopVideos();
}

tabs.forEach((t, i) => {
  t.addEventListener('click', () => selectMethod(t.dataset.key, { push: true }));
  t.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const next = tabs[(i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length];
    selectMethod(next.dataset.key, { focus: true, push: true });
  });
});

const fromHash = location.hash.replace('#', '');
if (fromHash) selectMethod(fromHash);

/* ---------- 공정 사진: 지붕 종류에 따라 바꾸기 ---------- */
document.querySelectorAll('.seg').forEach((seg) => {
  const list = seg.closest('.sec').querySelector('.process');
  if (!list) return;
  seg.addEventListener('click', (e) => {
    const btn = e.target.closest('.seg-btn');
    if (!btn || btn.getAttribute('aria-pressed') === 'true') return;
    seg.querySelectorAll('.seg-btn').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    list.classList.add('swap');
    setTimeout(() => {
      if (list.dataset.sets) {
        // 단계 수와 이름이 다른 세트: 목록을 새로 그림 [단계, 이름, 그림]
        const steps = JSON.parse(list.dataset.sets)[btn.dataset.set];
        list.className = list.className.replace(/cols-\d+/, `cols-${steps.length}`);
        list.innerHTML = steps.map(([st, nm, img]) =>
          `<li><img src="${list.dataset.base}${img}.webp" alt=""><span class="step">${st}</span><strong>${nm}</strong></li>`).join('');
      } else {
        // 같은 단계, 사진만 바꿈 (지붕방수)
        const names = list.dataset[btn.dataset.set].split(',');
        list.querySelectorAll('img').forEach((img, i) => { img.src = `${list.dataset.base}${names[i]}.webp`; });
      }
      list.classList.remove('swap');
    }, 250);
  });
});

/* ---------- 특허 및 인증: 분류 고르기, 크게 보기 ---------- */
const certFilter = document.querySelector('.cert-filter');
if (certFilter) {
  certFilter.addEventListener('click', (e) => {
    const btn = e.target.closest('.seg-btn');
    if (!btn) return;
    certFilter.querySelectorAll('.seg-btn').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    const cat = btn.dataset.cat;
    document.querySelectorAll('#certGrid > li').forEach((li) => { li.hidden = cat !== 'all' && li.dataset.cat !== cat; });
  });
  const modal = document.getElementById('certModal');
  document.getElementById('certGrid').addEventListener('click', (e) => {
    const b = e.target.closest('.cert');
    if (!b) return;
    document.getElementById('certModalImg').src = b.dataset.src;
    document.getElementById('certModalImg').alt = b.dataset.title;
    document.getElementById('certModalTitle').textContent = b.dataset.title;
    modal.showModal();
  });
  document.getElementById('certClose').addEventListener('click', () => modal.close());
  modal.addEventListener('click', (e) => { if (e.target === modal) modal.close(); });
}

/* ---------- 영상: 누르면 그 자리에서 재생 ---------- */
function stopVideos() {
  document.querySelectorAll('.tv.playing').forEach((b) => {
    const thumb = b.querySelector('.tv-thumb');
    thumb.innerHTML = b.dataset.thumbHtml;
    b.classList.remove('playing');
  });
}

document.addEventListener('click', (e) => {
  const b = e.target.closest('.tv');
  if (!b || b.classList.contains('playing')) return;
  stopVideos();
  const thumb = b.querySelector('.tv-thumb');
  b.dataset.thumbHtml = thumb.innerHTML;
  const title = b.querySelector('.tv-title').textContent;
  thumb.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${b.dataset.id}?autoplay=1&rel=0&playsinline=1" title="${title.replace(/"/g, '&quot;')}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
  b.classList.add('playing');
});
