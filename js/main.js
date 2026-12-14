// Burger menu

const burger = document.querySelector("#burger");
const burgerIcon = document.querySelector("#burger-icon");
const menu = document.querySelector("#menu");

burger.addEventListener("click", () => {
  menu.classList.toggle("hidden");
  menu.classList.toggle("flex");

  const open = menu.classList.contains("flex");
  burger.setAttribute("aria-expanded", open);
  burgerIcon.src = open ? "icons/close.svg" : "icons/burger.svg";
  burger.setAttribute("aria-label", open ? "Luk menu" : "Åbn menu");
});

// Ord skrivnings effekt

// skriv ord bogstav for bogstav
const writeWords = document.querySelectorAll("[data-word]");

function writeWord(el) {
  const letters = el.querySelectorAll("span");
  let i = 0;

  const timer = setInterval(() => {
    letters[i].style.opacity = "1";
    i++;
    if (i === letters.length) clearInterval(timer);
  }, 100);
}

const typeObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        writeWord(entry.target);
        typeObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 1 },
);

writeWords.forEach((el) => {
  el.innerHTML = [...el.textContent].map((letter) => `<span style="opacity: 0">${letter}</span>`).join("");
  typeObserver.observe(el);
});
