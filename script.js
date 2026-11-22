const loveButton = document.querySelector("#loveButton");
const toast = document.querySelector("#toast");

const revealItems = document.querySelectorAll(".reveal");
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

const ambientLayer = document.querySelector("#hearts");
for (let i = 0; i < 10; i += 1) {
  const petal = document.createElement("span");
  petal.className = "ambient-petal";
  petal.textContent = i % 2 === 0 ? "♡" : "·";
  petal.style.left = `${Math.random() * 100}%`;
  petal.style.animationDuration = `${12 + Math.random() * 10}s`;
  petal.style.animationDelay = `${Math.random() * -20}s`;
  petal.style.setProperty("--petal-drift", `${(Math.random() - 0.5) * 180}px`);
  ambientLayer.appendChild(petal);
}

loveButton.addEventListener("click", () => {
  toast.classList.add("show");

  for (let i = 0; i < 18; i += 1) {
    const heart = document.createElement("span");
    heart.className = "heart-particle";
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

  window.setTimeout(() => toast.classList.remove("show"), 2800);
});
