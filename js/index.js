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



/* ===== 앱 혜택 폰 화면 세로 스크롤 + 가로 슬라이드 ===== */
(function initAppPhoneSlide() {
  const screenBox = document.querySelector('.app-sec .screen-box');
  const screen = document.querySelector('.app-sec .screen');
  if (!screenBox || !screen) return;

  const originalImages = Array.from(screen.querySelectorAll('img'));
  if (originalImages.length === 0) return;

  // 무한 루프용 첫 번째 이미지 복제
  const firstClone = originalImages[0].cloneNode(true);
  screen.appendChild(firstClone);

  const slides = Array.from(screen.querySelectorAll('img'));
  let currentIndex = 0;
  let timerId = null;

  function resetPositions() {
    screen.style.transition = 'none';
    screen.style.transform = 'translateX(0px)';
    slides.forEach(function (img) {
      img.style.transition = 'none';
      img.style.transform = 'translateY(0px)';
    });
  }

  function runStep() {
    const boxWidth = screenBox.clientWidth;
    const boxHeight = screenBox.clientHeight;
    const currentImg = slides[currentIndex];

    // 이미지가 액정보다 길면 세로로 살짝 이동(최대 120px)
    const extraHeight = Math.max(0, currentImg.clientHeight - boxHeight);
    const moveY = extraHeight > 0 ? Math.min(120, extraHeight) : 0;

    // 1. 세로 스크롤
    currentImg.style.transition = 'transform 0.8s ease';
    currentImg.style.transform = 'translateY(-' + moveY + 'px)';

    // 2. 다음 이미지로 가로 슬라이드
    setTimeout(function () {
      currentIndex += 1;
      screen.style.transition = 'transform 0.6s ease';
      screen.style.transform = 'translateX(-' + (currentIndex * boxWidth) + 'px)';

      // 복제 슬라이드까지 넘어갔으면 원위치로 리셋
      if (currentIndex === originalImages.length) {
        setTimeout(function () {
          resetPositions();
          currentIndex = 0;
        }, 650);
      }
    }, 1100);
  }

  function startLoop() {
    if (timerId) return;
    resetPositions();
    runStep();
    timerId = setInterval(runStep, 2600);
  }

  // .app-sec이 scroll-spy로 .show가 붙을 때 시작 (없으면 바로 시작)
  const appSec = document.querySelector('.app-sec');
  if (appSec && appSec.classList.contains('scroll-spy')) {
    const observer = new MutationObserver(function () {
      if (appSec.classList.contains('show')) {
        startLoop();
        observer.disconnect();
      }
    });
    observer.observe(appSec, { attributes: true, attributeFilter: ['class'] });

    // 이미 .show가 붙어있는 상태라면 즉시 실행
    if (appSec.classList.contains('show')) {
      startLoop();
      observer.disconnect();
    }
  } else {
    startLoop();
  }

  // 창 크기 변경 시 가로 위치 보정
  window.addEventListener('resize', _.throttle(function () {
    const boxWidth = screenBox.clientWidth;
    screen.style.transition = 'none';
    screen.style.transform = 'translateX(-' + (currentIndex * boxWidth) + 'px)';
  }, 200));
})();