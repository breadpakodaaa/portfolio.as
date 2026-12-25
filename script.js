const aboutSection = document.querySelector("#about");
const lastSparkle = document.querySelector(".sparkle--seven");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function scrollToAbout() {
  aboutSection?.scrollIntoView({
    behavior: reducedMotion ? "auto" : "smooth",
    block: "start",
  });
}

if (reducedMotion || !lastSparkle) {
  window.setTimeout(scrollToAbout, 500);
} else {
  lastSparkle.addEventListener("animationend", () => {
    window.setTimeout(scrollToAbout, 500);
  }, { once: true });
}
