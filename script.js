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
  'images/main_jpg.png',
  'images/main1_jpg.png',
  'images/main2_jpg.png',
];
const slots = [
  document.getElementById('slot0'),
  document.getElementById('slot1'),
  document.getElementById('slot2'),
];
let offset = 0;

function showSlide(direction) {
  offset = (offset + direction + images.length) % images.length;
  slots.forEach((img, i) => {
    img.style.opacity = 0;
    setTimeout(() => {
      img.src = images[(i + offset) % images.length];
      img.style.opacity = 1;
    }, 250);
  });
}

document.getElementById('prevBtn').addEventListener('click', () => showSlide(-1));
document.getElementById('nextBtn').addEventListener('click', () => showSlide(1));

// 3) 버튼 동작 (임시)
document.getElementById('recordBtn').addEventListener('click', () => {
  alert('물건 기록 기능은 준비 중입니다.');
});
document.getElementById('marketLink').addEventListener('click', (e) => {
  e.preventDefault();
  alert('MARKET 페이지는 준비 중입니다.');
});
