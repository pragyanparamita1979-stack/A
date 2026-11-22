const loveButton = document.querySelector("#loveButton");
const letterDisclosure = document.querySelector("#babaLetter");
const toast = document.querySelector("#toast");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.16 }
  );

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("visible"));
}

const ambientLayer = document.querySelector("#hearts");
if (ambientLayer && !prefersReducedMotion) {
  for (let i = 0; i < 7; i += 1) {
    const petal = document.createElement("span");
    petal.className = "ambient-petal";
    petal.textContent = i % 2 === 0 ? "♡" : "·";
    petal.style.left = `${Math.random() * 100}%`;
    petal.style.animationDuration = `${12 + Math.random() * 10}s`;
    petal.style.animationDelay = `${Math.random() * -20}s`;
    petal.style.setProperty("--petal-drift", `${(Math.random() - 0.5) * 180}px`);
    ambientLayer.appendChild(petal);
  }
}

const siteFooter = document.querySelector(".site-footer");
if (siteFooter && !prefersReducedMotion && "IntersectionObserver" in window) {
  const heartObserver = new IntersectionObserver(
    (entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) {
        return;
      }

      heartObserver.disconnect();
      const heartColors = ["#9d5262", "#b95f6d", "#cf8791"];
      for (let i = 0; i < 36; i += 1) {
        const heart = document.createElement("span");
        heart.className = "heart-particle heart-bloom-particle";
        heart.setAttribute("aria-hidden", "true");
        heart.textContent = i % 3 === 0 ? "♡" : "♥";
        heart.style.left = `${5 + Math.random() * 90}%`;
        heart.style.bottom = `${16 + Math.random() * 100}px`;
        heart.style.fontSize = `${14 + Math.random() * 24}px`;
        heart.style.color = heartColors[i % heartColors.length];
        heart.style.setProperty("--drift", `${(Math.random() - 0.5) * 220}px`);
        heart.style.setProperty("--rise", `${-180 - Math.random() * 260}px`);
        heart.style.setProperty("--spin", `${(Math.random() - 0.5) * 90}deg`);
        heart.style.animationDelay = `${Math.random() * 0.8}s`;
        heart.style.animationDuration = `${2.4 + Math.random() * 1.6}s`;
        document.body.appendChild(heart);
        heart.addEventListener("animationend", () => heart.remove());
      }
    },
    { threshold: 0.4 }
  );

  heartObserver.observe(siteFooter);
}

let toastTimeout;
letterDisclosure.addEventListener("toggle", () => {
  const isOpen = letterDisclosure.open;
  loveButton.querySelector("span").textContent = isOpen
    ? "Close your letter"
    : "Open your letter from Baba";

  if (!isOpen) {
    return;
  }

  toast.textContent = "Your letter is ready, with all my love ♡";
  toast.classList.add("show");

  if (!prefersReducedMotion) {
    for (let i = 0; i < 12; i += 1) {
      const heart = document.createElement("span");
      heart.className = "heart-particle";
      heart.setAttribute("aria-hidden", "true");
      heart.textContent = i % 3 === 0 ? "♡" : "♥";
      heart.style.left = `${48 + (Math.random() - 0.5) * 18}%`;
      heart.style.bottom = "70px";
      heart.style.fontSize = `${14 + Math.random() * 18}px`;
      heart.style.setProperty("--drift", `${(Math.random() - 0.5) * 260}px`);
      heart.style.setProperty("--spin", `${(Math.random() - 0.5) * 90}deg`);
      heart.style.animationDelay = `${Math.random() * 0.25}s`;
      document.body.appendChild(heart);
      heart.addEventListener("animationend", () => heart.remove());
    }
  }

  window.clearTimeout(toastTimeout);
  toastTimeout = window.setTimeout(() => toast.classList.remove("show"), 2800);
});
