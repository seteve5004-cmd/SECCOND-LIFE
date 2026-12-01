// 1) 현재 보고 있는 섹션에 맞춰 네비 메뉴 강조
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

// 2) 메인 이미지 슬라이드 (좌우 화살표)
const imageSets = [
  ['images/things.jpg', 'images/typewriter.jpg', 'images/nutcracker.jpg'],
  ['images/camera.jpg', 'images/phone.jpg', 'images/typewriter2.jpg'],
];
let current = 0;
const slots = [
  document.getElementById('img0'),
  document.getElementById('img1'),
  document.getElementById('img2'),
];

function showSlide(index) {
  current = (index + imageSets.length) % imageSets.length;
  slots.forEach((img, i) => {
    img.style.opacity = 0;
    setTimeout(() => {
      img.src = imageSets[current][i];
      img.style.opacity = 1;
    }, 200);
  });
}

document.querySelector('.arrow.prev').addEventListener('click', () => showSlide(current - 1));
document.querySelector('.arrow.next').addEventListener('click', () => showSlide(current + 1));

// 3) 버튼 동작 (임시)
document.getElementById('recordBtn').addEventListener('click', () => {
  alert('물건 기록 기능은 준비 중입니다.');
});
document.getElementById('marketLink').addEventListener('click', (e) => {
  e.preventDefault();
  alert('MARKET 페이지는 준비 중입니다.');
});
