// 1) 스크롤 위치에 맞춰 네비 메뉴 강조
const sections = document.querySelectorAll('.section');
const menuLinks = document.querySelectorAll('.menu a[href^="#"]:not([href="#"])');

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      menuLinks.forEach((a) => {
        a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id);
      });
    }
  });
}, { threshold: 0.5 });

sections.forEach((sec) => observer.observe(sec));

// 2) 메인 이미지 슬라이드 (좌우 화살표: 3장이 자리를 돌아가며 바뀜)
const images = [
  'main.jpg.png',
  'main1.jpg.png',
  'main2.jpg.png',
];
const slots = [
  document.getElementById('slot0'),
  document.getElementById('slot1'),
  document.getElementById('slot2'),
];
let offset = 0;
const dots = document.querySelectorAll('#sliderDots .dot');

function showSlide(direction) {
  offset = (offset + direction + images.length) % images.length;
  slots.forEach((img, i) => {
    img.style.opacity = 0;
    setTimeout(() => {
      img.src = images[(i + offset) % images.length];
      img.style.opacity = 1;
    }, 250);
  });
  dots.forEach((d, i) => d.classList.toggle('active', i === offset));
}

document.getElementById('prevBtn').addEventListener('click', () => showSlide(-1));
document.getElementById('nextBtn').addEventListener('click', () => showSlide(1));

// 3) 버튼 동작 (임시)
document.getElementById('recordBtn').addEventListener('click', () => {
  alert('물건 기록 기능은 준비 중입니다.');
});

// 4) 검색창 열고 닫기 + 전시물 검색
const searchBtn = document.getElementById('searchBtn');
const searchWrap = document.getElementById('searchWrap');
const searchInput = document.getElementById('searchInput');
const exGrid = document.getElementById('exGrid');
const noResult = document.getElementById('noResult');
const cards = exGrid ? Array.from(exGrid.querySelectorAll('.card')) : [];

function toggleSearch(forceOpen) {
  const open = forceOpen !== undefined ? forceOpen : !searchWrap.classList.contains('open');
  searchWrap.classList.toggle('open', open);
  searchBtn.classList.toggle('active', open);
  if (open) {
    searchInput.focus();
  } else {
    searchInput.value = '';
    filterCards('');
  }
}

function filterCards(query) {
  const q = query.trim().toLowerCase();
  let anyVisible = false;
  cards.forEach((card) => {
    const text = card.textContent.toLowerCase();
    const match = q === '' || text.includes(q);
    card.style.display = match ? '' : 'none';
    if (match) anyVisible = true;
  });
  if (noResult) noResult.hidden = anyVisible;
}

if (searchBtn) {
  searchBtn.addEventListener('click', () => toggleSearch());
  searchInput.addEventListener('input', () => filterCards(searchInput.value));
  searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      document.getElementById('exhibition').scrollIntoView({ behavior: 'smooth' });
    } else if (e.key === 'Escape') {
      toggleSearch(false);
    }
  });
  document.addEventListener('click', (e) => {
    if (!searchWrap.contains(e.target) && e.target !== searchBtn && !searchBtn.contains(e.target)) {
      if (searchWrap.classList.contains('open') && searchInput.value === '') {
        toggleSearch(false);
      }
    }
  });
}

// 5) 스크롤하면 네비게이션에 그림자 추가
const nav = document.querySelector('.nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('is-scrolled', window.scrollY > 10);
}, { passive: true });

// 6) 스크롤에 맞춰 콘텐츠가 서서히 나타나는 효과
const revealTargets = document.querySelectorAll(
  '.card, .about-text, .upload-box, .ex-head'
);
revealTargets.forEach((el) => el.classList.add('reveal'));

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealTargets.forEach((el) => revealObserver.observe(el));
