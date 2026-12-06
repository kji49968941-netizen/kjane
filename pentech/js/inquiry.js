// 견적문의: 입력 확인만 하고, 어디에도 보내거나 저장하지 않는다 (디자인 시안)
const form = document.getElementById('inqForm');
const F = form.elements;   // form.name 은 폼 자체 이름이라, 칸은 elements 로 찾는다
const done = document.getElementById('inqDone');

// 다른 페이지의 "○○로 견적 문의"에서 넘어오면 공법을 미리 선택 (inquiry.html?tech=roof)
const tech = new URLSearchParams(location.search).get('tech');
if (tech && F.tech && F.tech.querySelector(`option[value="${tech}"]`)) F.tech.value = tech;   // 협약 문의 폼에는 공법 칸이 없음

const RULES = {
  name: (v) => (v.trim() ? '' : '담당자명을 입력해 주세요.'),
  company: (v) => (v.trim() ? '' : '업체명을 입력해 주세요.'),
  tel: (v) => {
    if (!v.trim()) return '연락처를 입력해 주세요.';
    const digits = v.replace(/[^0-9]/g, '');
    return /^[0-9\-\s]+$/.test(v.trim()) && digits.length >= 9 && digits.length <= 11 ? '' : '연락처를 확인해 주세요. 예: 010-1234-5678';
  },
  email: (v) => {
    if (!v.trim()) return '이메일 주소를 입력해 주세요.';
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? '' : '이메일 주소를 확인해 주세요. 예: name@example.com';
  },
  content: (v) => (v.trim() ? '' : '문의내용을 입력해 주세요.'),
};

function check(name) {
  const el = F[name];
  const msg = RULES[name](el.value);
  document.getElementById(`e-${name}`).textContent = msg;
  el.classList.toggle('is-bad', !!msg);
  el.classList.toggle('is-ok', !msg && !!el.value.trim());
  el.setAttribute('aria-invalid', String(!!msg));
  if (msg) el.setAttribute('aria-describedby', `e-${name}`); else el.removeAttribute('aria-describedby');
  return !msg;
}

function checkPrivacy() {
  const ok = F.privacy.checked;
  document.getElementById('e-privacy').textContent = ok ? '' : '개인정보 수집에 동의해야 문의할 수 있습니다.';
  F.privacy.closest('.agree-field').classList.toggle('is-bad', !ok);
  return ok;
}

// 고치는 즉시 빨간 표시를 다시 확인
Object.keys(RULES).forEach((name) => {
  F[name].addEventListener('input', () => { if (F[name].classList.contains('is-bad')) check(name); });
  F[name].addEventListener('blur', () => { if (F[name].value) check(name); });
});
F.privacy.addEventListener('change', () => { if (F.privacy.closest('.agree-field').classList.contains('is-bad')) checkPrivacy(); });

// 파일 이름 보여 주기
F.file.addEventListener('change', () => {
  const files = [...F.file.files];
  const label = F.file.closest('.file');
  label.classList.toggle('has-file', files.length > 0);
  document.getElementById('fileName').textContent = files.length
    ? (files.length === 1 ? files[0].name : `${files[0].name} 외 ${files.length - 1}개`)
    : '파일을 선택해 주세요.';
});

form.addEventListener('submit', (e) => {
  e.preventDefault();                    // 서버로 보내지 않음
  const results = Object.keys(RULES).map(check);
  const privacyOk = checkPrivacy();
  if (results.includes(false) || !privacyOk) {
    const first = form.querySelector('.is-bad, .agree-field.is-bad input');
    (first.matches('input,textarea,select') ? first : first.querySelector('input')).focus();
    return;
  }
  form.hidden = true;
  done.hidden = false;
  done.focus();
});

document.getElementById('inqReset').addEventListener('click', () => {
  form.reset();
  form.querySelectorAll('.is-ok, .is-bad').forEach((el) => el.classList.remove('is-ok', 'is-bad'));
  form.querySelectorAll('.err').forEach((el) => { el.textContent = ''; });
  F.file.dispatchEvent(new Event('change'));
  done.hidden = true;
  form.hidden = false;
  F.name.focus();
});
