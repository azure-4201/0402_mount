const horizontal = document.querySelector("#port");
const horSection = gsap.utils.toArray(".port_item");

gsap.to(horSection, {
  xPercent: -120 * (horSection.length - 1),
  ease: "none",

  scrollTrigger: {
    trigger: horizontal,
    start: "top 56px",
    // end: "+=3000",
    end: () => "+=" + horizontal.offsetWidth - window.innerWidth,

    pin: true,
    scrub: 1,
    markers: true,

    invalidateOnRefresh: true,
    anticipatePin: 1,

    // refresh될때마다 다시 계산
    // pin 시작할때 화면 튀는 현상 방지 옵션
  },
});
