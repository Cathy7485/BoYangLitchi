const collapseItem = document.querySelector(".nav-toggle");
const navList = document.querySelector(".nav");

collapseItem.addEventListener("click", () => {
  navList.classList.toggle("d-flex");
});

// 根據當前路徑，在nav上顯示active
document.addEventListener("DOMContentLoaded", function () {
  // 取得麵包屑最後一項的文字
  const breadcrumbItems = document.querySelectorAll(".breadcrumb-block li");
  if (breadcrumbItems.length === 0) return;

  const lastBreadcrumbText = breadcrumbItems[breadcrumbItems.length - 1].textContent.trim();

  // 遍歷導覽列中的每一個 nav-link
  const navLinks = document.querySelectorAll(".nav .nav-link");

  navLinks.forEach((link) => {
    // 3. 比對連結的 title 或 文字內容是否包含麵包屑的關鍵字
    const linkTitle = link.getAttribute("title");
    const linkText = link.textContent.trim();

    if (linkTitle === lastBreadcrumbText || linkText === lastBreadcrumbText) {
      // 4. 加上 active class
      link.classList.add("active");
    }
  });

  // 會員選單
  const sidebarLink = document.querySelectorAll(".sidebar-list .link");
  sidebarLink.forEach((link) => {
    const linkText = link.textContent.trim();
    if (linkText === lastBreadcrumbText) {
      // 4. 加上 active class
      link.classList.add("active");
    }
  });
});
