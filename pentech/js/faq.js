// 자주 묻는 질문: 질문 열고 닫기, 분류 고르기, 검색(찾은 단어 형광펜)
const list = document.getElementById('faqList');
const items = [...list.querySelectorAll('.qa')];
const tabs = document.querySelector('.faq-tabs');
const search = document.getElementById('faqSearch');
const count = document.getElementById('faqCount');
const empty = document.getElementById('faqEmpty');
let cat = 'all';

// 원래 글을 기억해 두고 형광펜만 다시 칠한다
items.forEach((li) => {
  li.querySelectorAll('.qa-title, .qa-body p').forEach((el) => { el.dataset.raw = el.textContent; });
});

function toggle(li, open) {
  const btn = li.querySelector('.qa-q');
  const panel = li.querySelector('.qa-a');
  const next = open ?? btn.getAttribute('aria-expanded') !== 'true';
  btn.setAttribute('aria-expanded', String(next));
  panel.hidden = !next;
  li.classList.toggle('open', next);
}

list.addEventListener('click', (e) => {
  const btn = e.target.closest('.qa-q');
  if (!btn) return;
  const li = btn.closest('.qa');
  delete li.dataset.auto;   // 직접 연 질문은 검색어를 지워도 그대로 둠
  toggle(li);
});

const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
function highlight(el, word) {
  const raw = el.dataset.raw;
  if (!word) { el.textContent = raw; return; }
  const pattern = new RegExp(esc(word).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi');
  el.innerHTML = esc(raw).replace(pattern, (m) => `<mark>${m}</mark>`);
}

function render() {
  const word = search.value.trim();
  let shown = 0;
  items.forEach((li) => {
    const inCat = cat === 'all' || li.dataset.cat === cat;
    const text = (li.querySelector('.qa-title').dataset.raw + ' ' + li.querySelector('.qa-body p').dataset.raw).toLowerCase();
    const hit = !word || text.includes(word.toLowerCase());
    const show = inCat && hit;
    li.hidden = !show;
    if (show) shown += 1;
    li.querySelectorAll('.qa-title, .qa-body p').forEach((el) => highlight(el, word));
    // 검색하면 답에서 찾은 질문을 펼쳐서 보여 주고, 검색어를 지우면 검색이 펼친 질문만 다시 접는다
    const inAnswer = !!word && li.querySelector('.qa-body p').dataset.raw.toLowerCase().includes(word.toLowerCase());
    if (show && inAnswer) {
      if (!li.classList.contains('open')) li.dataset.auto = '1';
      toggle(li, true);
    } else if (li.dataset.auto) {
      delete li.dataset.auto;
      toggle(li, false);
    }
  });
  count.textContent = word ? `'${word}' 검색 결과 ${shown}개` : `질문 ${shown}개`;
  empty.hidden = shown > 0;
}

tabs.addEventListener('click', (e) => {
  const b = e.target.closest('.seg-btn');
  if (!b) return;
  tabs.querySelectorAll('.seg-btn').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
  cat = b.dataset.cat;
  render();
});
search.addEventListener('input', render);
render();
