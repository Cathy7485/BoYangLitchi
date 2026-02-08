const goTopBtn = document.querySelector(".goTopBtn");

// window.addEventListener("scroll", () => {
//   if (window.scrollY > 200) {
//     goTopBtn.classList.remove("hide");
//   } else {
//     goTopBtn.classList.add("hide");
//   }
// });

goTopBtn.addEventListener("click", (e) => {
  e.preventDefault();
  if (e.pageY > 850) {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }
});
