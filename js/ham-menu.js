document.addEventListener("DOMContentLoaded", function () {
  const hamMenu = document.querySelector(".ham-menu");
  const offScreenMenu = document.querySelector(".off-screen-menu");

  hamMenu.addEventListener("click", function () {
    this.classList.toggle("active");
    offScreenMenu.classList.toggle("active");
    this.setAttribute("aria-expanded", this.classList.contains("active"));
  });
});
