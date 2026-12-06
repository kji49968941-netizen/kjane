// 메인 페이지: 영상 플레이어, 부위 탭, 영상 크게 보기
// 영상 제목은 옥상남TV 실제 제목에서 해시태그와 "○○편 옥상남 루프가드 by (주)펜테크" 꼬리만 뺀 것 (2026-11-29 확인)
// 공법 설명 한 줄은 pentech.kr 메인 문구 그대로

const METHODS = {
  루프가드: { desc: '5대 하자 문제를 한 번에 해결하도록 설계된 복합 방수 시스템', page: 'tech-roof.html', tech: 'roof' },
  월터가드: { desc: '고탄성 방수 페인트의 성능', page: 'tech-wall.html', tech: 'wall' },
  펜터가드: { desc: '고강도 바닥 포장 시스템', page: 'tech-floor.html', tech: 'floor' },
  로드가드: { desc: '미끄러움으로 인한 위험 요소 완벽 제거!', page: 'tech-floor.html', tech: 'floor' },
  폴리우레아: { desc: '분사 후 수십 초 내 즉시 경화', page: 'tech-floor.html', tech: 'floor' },
  에어레카: { desc: '드론과 AI로 외벽 균열을 검사하는 시스템', page: 'tech-aireka.html', tech: 'aireka' },
};

// 부위 탭 아래 공법 카드 (펼침 메뉴와 같은 묶음)
const CATS = {
  all: { methods: [] },
  roof: { methods: ['루프가드', '폴리우레아'], page: 'tech-roof.html', tech: 'roof' },
  wall: { methods: ['월터가드'], page: 'tech-wall.html', tech: 'wall' },
  floor: { methods: ['펜터가드', '로드가드', '폴리우레아'], page: 'tech-floor.html', tech: 'floor' },
  ai: { methods: ['에어레카'], page: 'tech-aireka.html', tech: 'aireka' },
  interview: { methods: [] },
};

const VIDEOS = [
  // 지붕방수
  { id: '76DaJZ-fw68', cat: 'roof', method: '루프가드', title: '우레탄을 계속 덧바른 옥상 결국 이렇게 무너집니다' },
  { id: 'hxVWrCgLiZs', cat: 'roof', method: '루프가드', title: '지붕 모양이 이렇게 다른데 방수공법은 하나? 루프가드 어디까지 가능할까?' },
  { id: 'nZ0KKUo77Pk', cat: 'roof', method: '루프가드', title: '15년 베테랑 팀장이 알려주는 슁글지붕 누수 막는법' },
  { id: 'D3QtLHcFpRU', cat: 'roof', method: '루프가드', title: '누수해결 솔루션의 핵심단계는 함침입니다 금속기와 박공지붕 시공과정 공개' },
  { id: 'A-2iZnkZ9Fo', cat: 'roof', method: '루프가드', title: '충격현장 !! 우레탄에 다 속았습니다 옥상방수' },
  { id: 'in0DESSmnME', cat: 'roof', method: '폴리우레아', title: '옥상 방수 폴리우레아 복잡한 슬라브에서… 어떻게 관급 도막두께를 맞췄을까?' },
  // 외벽보수·방수
  { id: 'ACqCK0UZCUY', cat: 'wall', method: '월터가드', title: '재도장 1급 수성페인트 포기한 이유 | 용인 김량장동 금호어울림 재도장' },
  { id: 'w1C-nqX802c', cat: 'wall', method: '월터가드', title: '드라이비트 외벽 누수 원인 아니 이럴수가' },
  { id: 'PEEoz_IlVbM', cat: 'wall', method: '월터가드', title: '월터가드 적벽돌 방수 시공 전후 공개' },
  { id: 'BHksA9_MBwo', cat: 'wall', method: '월터가드', title: '장마철 누수 비상! ALC 외벽 더 심해지기 전에 긴급 보수했습니다' },
  { id: 'I8c4NSXKMyI', cat: 'wall', method: '월터가드', title: '충격!! 비새는 비싼 외벽 타일 어떡하죠?' },
  { id: 'i-ywfL51o1s', cat: 'wall', method: '월터가드', title: '서초래미안아파트 깔끔한 재단장, 지붕방수 + 외벽 균열보수 + 재도장 = 월가드 토탈방수' },
  // 바닥포장
  { id: 'g-7b6QnDlRQ', cat: 'floor', method: '폴리우레아', title: '폴리우레아, 왜 이렇게 문의가 많을까? 옥상·지하주차장 실제 시공현장 공개!' },
  { id: 'sOnqqD5pO6A', cat: 'floor', method: '폴리우레아', title: '폭로합니다 에폭시 추방!! 폴리우레아는 다릅니다' },
  { id: 'lHHShmBjngA', cat: 'floor', method: '펜터가드', title: '도대체 무엇에 쓰는 물건 인고?' },
  { id: 'EJSu142axtE', cat: 'floor', method: '펜터가드', title: '"주차장 끼익~ 소리가 왜 날까?"' },
  { id: 'zh4D1lxOVak', cat: 'floor', method: '펜터가드', title: '"지하주차장에 최적화 - 펜터가드" 3가지 이유는?' },
  { id: 'K12KtaUPbeA', cat: 'floor', method: '로드가드', title: '비둘기 공영주차장 "이렇게 험한 바닥이" "이렇게 깔끔하게" 미끄럼방지 바닥재(MMA)' },
  // AI 외벽 점검
  { id: '9_C5nbqkTNU', cat: 'ai', method: '에어레카', title: 'AI가 외벽 균열을 찾는다 드론·AI 건물점검 에어레카 현장 공개' },
  { id: 'gWuzqYtswSY', cat: 'ai', method: '에어레카', title: '누수 잡는 AI 실제 현장 공개' },
  { id: 'SAQTZVQ9Ebg', cat: 'ai', method: '에어레카', title: '천장에서 물이샌다 원인은 어디에 에어레카 세대 누수현장 점검' },
  { id: 'TdErX2krWJ4', cat: 'ai', method: '에어레카', title: '외벽 균열·재도장, AI가 어디까지 확인할까 | AIREKA 출범식 ‘제한초청’의 이유' },
  { id: 'n2dcunpMXis', cat: 'ai', method: '에어레카', title: '아파트 누수·균열, 이제 AI가 찾습니다 | 펜테크 10월 전시 공개' },
  { id: 'b615Dmhrm4k', cat: 'ai', method: '에어레카', title: 'AI시대 재도장 건물 유지 보수 시장 판 바꾼다' },
  // 현장 인터뷰 (관리소장 · 입주자대표회의). tech는 제목에 공법 이름이 나온 영상만
  { id: 'imZ711XMkdk', cat: 'interview', method: '현장 인터뷰', title: '아파트 외벽 재도장 후 관리소장님과 입대의회장님 그리고 아파트관리 전문기자의 생생한 증언' },
  { id: 'PdRi8xEucyI', cat: 'interview', method: '현장 인터뷰', tech: 'wall', title: '"권해주고 싶죠!" 월가드 방수페인트로 외벽도장을 마친 관리소장님 인터뷰 모음' },
  { id: 'hGkhho1R9ts', cat: 'interview', method: '현장 인터뷰', tech: 'roof', title: '부산 엘지메트로시티자이아파트 루프가드 시공 사례 입대위회장 인터뷰' },
  { id: '7aIEmvAAXcY', cat: 'interview', method: '현장 인터뷰', title: '"방수효과 진짜 최곱니다." 주안 한신휴 아파트재도장 준공후 (소장인터뷰) 1부' },
  { id: 'Nd0VSibJozE', cat: 'interview', method: '현장 인터뷰', title: '"급한 옥상만 하려다가, 파라펫, 외벽까지 시공했어요!" 신원당 태영2차 아파트(소장인터뷰)' },
  { id: 'Mp3r54e1Xho', cat: 'interview', method: '현장 인터뷰', title: '현명한 이파트 입대회장님은 다릅니다 | 현장의 목소리 생생하게 들었습니다' },
];

// 첫 화면: 특별다큐 1부 + 다음 영상
const DOCS = [
  { id: 'p29YzqUpuSw', method: '회사소개', title: '[4K] 특별다큐 1부 - "건설보수 시장의 판을 뒤집다"' },
  { id: 'JEzi6P0wnTM', method: '회사소개', title: '[4K] 포스코이앤씨에서 추천한 방수공법. ALC판넬 보수 - 외벽을 방수하라' },
  { id: '2o7nWR2F13s', method: '회사소개', title: '[4K] 특별다큐 3부(끝) - "K-방수의 선두주자 - 새로운 길을 개척하다."' },
];
// 다음 영상은 4개: 다큐 3편 + 루프가드 대표 영상 1편
const UPNEXT = [...DOCS, VIDEOS[1]];

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const thumb = (id) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* ---------- ② 첫 화면 플레이어 ---------- */
let player = null;
let current = DOCS[0];
const soundBtn = document.getElementById('soundBtn');

function updateNow(v) {
  current = v;
  document.getElementById('nowTitle').textContent = v.title;
  document.querySelectorAll('.upnext-item').forEach((b) => {
    b.setAttribute('aria-current', String(b.dataset.id === v.id));
  });
}

function playInStage(v) {
  updateNow(v);
  if (player && player.loadVideoById) {
    player.loadVideoById(v.id);
    // 사용자가 직접 고른 영상은 소리와 함께 재생
    player.unMute();
    setSound(true);
  }
  document.querySelector('.stage').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
}

function setSound(on) {
  soundBtn.setAttribute('aria-pressed', String(on));
  soundBtn.querySelector('.sound-text').textContent = on ? '소리 끄기' : '소리 켜기';
}

soundBtn.addEventListener('click', () => {
  if (!player || !player.isMuted) return;
  if (player.isMuted()) { player.unMute(); player.playVideo(); setSound(true); }
  else { player.mute(); setSound(false); }
});

// 다음 영상 목록
document.getElementById('upnextList').innerHTML = UPNEXT.map((v) => `
  <li><button type="button" class="upnext-item" data-id="${v.id}" aria-current="${v.id === current.id}">
    <img src="${thumb(v.id)}" alt=""><span>${esc(v.title)}</span>
  </button></li>`).join('');
document.getElementById('upnextList').addEventListener('click', (e) => {
  const b = e.target.closest('.upnext-item');
  if (b) playInStage(UPNEXT.find((v) => v.id === b.dataset.id));
});

// 유튜브 IFrame API: 소리 없이 자동재생 (움직임 줄이기 설정이면 자동재생 안 함)
window.onYouTubeIframeAPIReady = function () {
  player = new YT.Player('player', {
    videoId: current.id,
    host: 'https://www.youtube-nocookie.com',
    playerVars: {
      autoplay: reduceMotion ? 0 : 1,
      mute: 1,
      rel: 0,
      playsinline: 1,
      modestbranding: 1,
    },
    events: {
      onReady: (e) => { if (!reduceMotion) e.target.playVideo(); },
    },
  });
  apiReady = true;
  if (airekaNear) createAirekaPlayer();
};

/* ---------- ⑤ 에어레카: 화면에 들어오면 드론이 날고 영상이 재생 ---------- */
const aireka = document.querySelector('.aireka');
let airekaPlayer = null;
let airekaVisible = false;
let airekaNear = false;   // 에어레카 영상은 화면 가까이 왔을 때만 불러온다 (첫 화면을 가볍게)
let apiReady = false;

function createAirekaPlayer() {
  if (airekaPlayer) return;
  airekaPlayer = new YT.Player('airekaPlayer', {
    videoId: 'klUp13QsdBg',
    host: 'https://www.youtube-nocookie.com',
    playerVars: { mute: 1, rel: 0, playsinline: 1, modestbranding: 1 },
    events: {
      onReady: () => { if (airekaVisible && !reduceMotion) airekaPlayer.playVideo(); },
      // 에어레카 영상이 재생되면 첫 화면 영상은 멈춘다 (소리 겹침 방지)
      onStateChange: (e) => {
        if (e.data === YT.PlayerState.PLAYING && player && player.pauseVideo) player.pauseVideo();
      },
    },
  });
}

new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    airekaVisible = en.isIntersecting;
    aireka.classList.toggle('in-view', en.isIntersecting);
    if (!airekaPlayer || !airekaPlayer.playVideo) return;
    if (en.isIntersecting && !reduceMotion) airekaPlayer.playVideo();
    else if (!en.isIntersecting) airekaPlayer.pauseVideo();
  });
}, { threshold: 0.4 }).observe(aireka);
const nearObserver = new IntersectionObserver((entries) => {
  if (!entries.some((en) => en.isIntersecting)) return;
  airekaNear = true;
  nearObserver.disconnect();
  if (apiReady) createAirekaPlayer();
}, { rootMargin: '400px 0px' });
nearObserver.observe(aireka);
const api = document.createElement('script');
api.src = 'https://www.youtube.com/iframe_api';
document.head.appendChild(api);

/* ---------- ④ 부위 탭 ---------- */
const tabs = [...document.querySelectorAll('.tab')];
const grid = document.getElementById('videoGrid');
const methodsBox = document.getElementById('methods');

function card(v) {
  return `<li><button type="button" class="video-card" data-id="${v.id}">
    <span class="thumb"><img src="${thumb(v.id)}" alt="" loading="lazy"><span class="play" aria-hidden="true"></span></span>
    <span class="video-meta"><span class="chip">${v.method}</span></span>
    <span class="video-title">${esc(v.title)}</span>
  </button></li>`;
}

function renderCat(cat) {
  const c = CATS[cat];
  methodsBox.innerHTML = c.methods.map((name) => `
    <div class="method">
      <div><p class="method-name">${name}</p><p class="method-desc">${METHODS[name].desc}</p></div>
      <p class="method-links"><a href="${c.page}">공법 자세히</a><a href="inquiry.html?tech=${c.tech}">견적 문의</a></p>
    </div>`).join('');
  // 한 번에 최대 8개: 전체는 부위별 2개씩, 부위 탭은 최대 8개
  const MAX = 8;
  const list = cat === 'all'
    ? ['roof', 'wall', 'floor', 'ai'].flatMap((k) => VIDEOS.filter((v) => v.cat === k).slice(0, 2))
    : VIDEOS.filter((v) => v.cat === cat).slice(0, MAX);
  grid.innerHTML = list.map(card).join('');
}

function selectTab(tab, focus) {
  tabs.forEach((t) => {
    const on = t === tab;
    t.setAttribute('aria-selected', String(on));
    t.tabIndex = on ? 0 : -1;
  });
  if (focus) tab.focus();
  renderCat(tab.dataset.cat);
}

tabs.forEach((t, i) => {
  t.addEventListener('click', () => selectTab(t));
  t.addEventListener('keydown', (e) => {
    const k = e.key;
    if (k !== 'ArrowRight' && k !== 'ArrowLeft') return;
    const next = tabs[(i + (k === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length];
    selectTab(next, true);
  });
});

grid.addEventListener('click', (e) => {
  const b = e.target.closest('.video-card');
  if (b) playInStage(VIDEOS.find((v) => v.id === b.dataset.id));
});

renderCat('all');

/* ---------- ③ 숫자 올라가기 (화면에 보일 때 한 번) ---------- */
const counts = document.querySelectorAll('.count');
if (!reduceMotion) {
  counts.forEach((el) => { el.textContent = '0'; });
  const countObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      obs.unobserve(en.target);
      const el = en.target;
      const to = Number(el.dataset.to);
      const start = performance.now();
      const dur = 1400;
      const step = (now) => {
        const t = Math.min((now - start) / dur, 1);
        el.textContent = String(Math.round(to * (1 - Math.pow(1 - t, 3))));
        if (t < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }, { threshold: 0.6 });
  counts.forEach((el) => countObserver.observe(el));
}
