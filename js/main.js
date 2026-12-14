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
