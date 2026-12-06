// 협약사 리스트: 지역 고르기, 이름·주소 검색(형광펜), 지금 보이는 목록을 CSV로 내려받기
const body = document.getElementById('ptBody');
const rows = [...body.querySelectorAll('tr')];
const chips = document.querySelector('.pt-regions');
const search = document.getElementById('ptSearch');
const count = document.getElementById('ptCount');
const empty = document.getElementById('ptEmpty');
let region = 'all';

rows.forEach((tr) => tr.querySelectorAll('.c-name, .c-addr').forEach((td) => { td.dataset.raw = td.textContent; }));
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

function render() {
  const word = search.value.trim();
  const lower = word.toLowerCase();
  let shown = 0;
  rows.forEach((tr) => {
    const name = tr.querySelector('.c-name').dataset.raw;
    const addr = tr.querySelector('.c-addr').dataset.raw;
    const show = (region === 'all' || tr.dataset.region === region) && (!word || (name + ' ' + addr).toLowerCase().includes(lower));
    tr.hidden = !show;
    if (show) shown += 1;
    tr.querySelectorAll('.c-name, .c-addr').forEach((td) => {
      if (!word) { td.textContent = td.dataset.raw; return; }
      const pattern = new RegExp(esc(word).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi');
      td.innerHTML = esc(td.dataset.raw).replace(pattern, (m) => `<mark>${m}</mark>`);
    });
  });
  const label = region === 'all' ? '전체' : region;
  count.textContent = word ? `${label}에서 '${word}' 검색 결과 ${shown}곳` : `${label} 협약사 ${shown}곳`;
  empty.hidden = shown > 0;
}

chips.addEventListener('click', (e) => {
  const b = e.target.closest('.seg-btn');
  if (!b) return;
  chips.querySelectorAll('.seg-btn').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
  region = b.dataset.region;
  render();
});
search.addEventListener('input', render);

// 지금 걸러진 목록을 엑셀에서 열 수 있는 CSV로 (pentech.kr의 '엑셀 다운로드' 대신)
document.getElementById('ptCsv').addEventListener('click', () => {
  const q = (s) => `"${String(s).replace(/"/g, '""')}"`;
  const lines = [['NO', '지역', '협약사명', '전화번호', '주소'].map(q).join(',')];
  rows.filter((tr) => !tr.hidden).forEach((tr) => {
    lines.push([...tr.cells].map((td) => q(td.dataset.raw ?? td.textContent.trim())).join(','));
  });
  const blob = new Blob(['﻿' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `펜테크_협약사_${region === 'all' ? '전체' : region}.csv`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
});

render();
