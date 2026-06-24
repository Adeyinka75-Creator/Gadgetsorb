const menu = document.getElementById("menu");
const mobileMenu = document.querySelector(".mobile-menu");
const closeMenu = document.getElementById("closeMenu");



menu.addEventListener("click", () => {
  mobileMenu.classList.add("active");
});




closeMenu.addEventListener("click", () => {
  mobileMenu.classList.remove("active");
});
