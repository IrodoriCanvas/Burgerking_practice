// ScrollToPlugin 등록 (맨 위로 부드럽게 이동)
gsap.registerPlugin(ScrollToPlugin);

/* ===== 스크롤: 맨 위로 버튼 보이기/숨기기 ===== */
const toTopEl = document.querySelector('#to-top');

window.addEventListener('scroll', _.throttle(function () {
  if (window.scrollY > 500) {
    gsap.to(toTopEl, { duration: .6, x: 0 });     // 버튼 보이기
  } else {
    gsap.to(toTopEl, { duration: .6, x: 140 });   // 버튼 숨기기
  }
}, 300));

toTopEl.addEventListener('click', function () {
  gsap.to(window, { duration: .7, scrollTo: 0 });
});

/* ===== 히어로 슬라이더 + 일시정지 버튼 ===== */
const heroSwiper = new Swiper('.hero-swiper', {
  loop: true,
  autoplay: { delay: 4000, disableOnInteraction: false },
  pagination: { el: '.hero .swiper-pagination', clickable: true }
});

const pauseBtn = document.querySelector('.hero .pause');
const pauseIcon = pauseBtn.querySelector('.material-symbols-rounded');

pauseBtn.addEventListener('click', function () {
  if (heroSwiper.autoplay.running) {
    heroSwiper.autoplay.stop();               // 멈춤
    pauseIcon.textContent = 'play_arrow';
  } else {
    heroSwiper.autoplay.start();              // 다시 재생
    pauseIcon.textContent = 'pause';
  }
});

/* ===== Why 버거킹 카드 슬라이더 ===== */
new Swiper('.why-swiper', {
  loop: true,
  autoplay: { delay: 3500, disableOnInteraction: false },
  pagination: { el: '.why-swiper .swiper-pagination', clickable: true }
});

/* ===== 스크롤 영역 감지: 도착하면 .show 붙이기 ===== */
const spyEls = document.querySelectorAll('#body_layout .scroll-spy');

spyEls.forEach(function (spyEl) {
  new ScrollMagic.Scene({
    triggerElement: spyEl,   // 감시할 요소
    triggerHook: .8          // 화면 위에서 80% 지점에 오면 실행
  })
    .setClassToggle(spyEl, 'show')
    .addTo(new ScrollMagic.Controller());
});
