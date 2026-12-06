// 공통: 휴대폰 메뉴 열고 닫기
(function () {
  const toggle = document.querySelector('.menu-toggle');
  const gnb = document.getElementById('gnb');
  if (!toggle || !gnb) return;

  function setOpen(open) {
    gnb.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
    document.body.style.overflow = open ? 'hidden' : '';
  }

  toggle.addEventListener('click', () => setOpen(!gnb.classList.contains('open')));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });
  window.matchMedia('(min-width: 961px)').addEventListener('change', (e) => { if (e.matches) setOpen(false); });
})();
