// 연혁: 보고 있는 시기의 버튼을 남색으로 표시, 버튼을 누르면 그 시기로 이동
const eraTabs = [...document.querySelectorAll('.era-tab')];
if (eraTabs.length) {
  const setOn = (id) => eraTabs.forEach((t) => t.classList.toggle('is-on', t.getAttribute('href') === `#${id}`));
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) setOn(en.target.id); });
  }, { rootMargin: '-40% 0px -55% 0px' });
  document.querySelectorAll('.era').forEach((s) => io.observe(s));
}
