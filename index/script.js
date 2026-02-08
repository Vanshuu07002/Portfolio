document.addEventListener("DOMContentLoaded", () => {
  const letters = document.querySelectorAll(".char");
  const subtitle = document.querySelector(".subtitle");
  const loader = document.getElementById("loader");

  // loader letter animation
  letters.forEach((letter, index) => {
    setTimeout(() => {
      letter.classList.add("show");
    }, index * 250);
  });

  setTimeout(() => {
    subtitle.classList.add("show");
  }, 1600);

  setTimeout(() => {
    loader.style.opacity = "0";
  }, 3200);

  setTimeout(() => {
    loader.remove();
  }, 4200);

  // smooth scroll to top
  document.getElementById("homeLogo").addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

 const words = [
  "Script Writer",
  "Developer",
  "YouTuber",
  "Video Editor",
  "Coder"
];

const typingEl = document.getElementById("typing");
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
  const currentWord = words[wordIndex];

  if (!isDeleting) {
    charIndex++;
  } else {
    charIndex--;
  }

  // text + cursor ALWAYS together
  typingEl.innerHTML =
    currentWord.substring(0, charIndex) +
    '<span class="cursor">|</span>';

  let speed = isDeleting ? 60 : 100;

  if (!isDeleting && charIndex === currentWord.length) {
    speed = 1400;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    wordIndex = (wordIndex + 1) % words.length;
    speed = 400;
  }

  setTimeout(typeEffect, speed);
}

typeEffect();


  type();
});
// SCROLL REVEAL
const reveals = document.querySelectorAll(".reveal");

const revealOnScroll = () => {
  const windowHeight = window.innerHeight;

  reveals.forEach(el => {
    const elementTop = el.getBoundingClientRect().top;
    const revealPoint = 120;

    if (elementTop < windowHeight - revealPoint) {
      el.classList.add("show");
    }
  });
};
const imageReveal = document.querySelector(".image-reveal");

setTimeout(() => {
  imageReveal.classList.add("show");
}, 4400);

// run on scroll
window.addEventListener("scroll", revealOnScroll);

// run once on load (after loader)
setTimeout(() => {
  revealOnScroll();
}, 4200);
