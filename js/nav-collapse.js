const collapseItem = document.querySelector(".nav-toggle");
const navList = document.querySelector(".nav");

collapseItem.addEventListener("click", () => {
  navList.classList.toggle("d-flex");
});
