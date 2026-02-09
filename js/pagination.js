document.addEventListener("DOMContentLoaded", function () {
  const pagination = document.querySelector(".pagination");
  const items = pagination.querySelectorAll(".page-item:not(.hide)"); // 取得所有分頁項目
  const prevBtn = pagination.querySelector(".page-item:first-child");
  const nextBtn = pagination.querySelector(".page-item:last-child");

  pagination.addEventListener("click", function (e) {
    const targetLink = e.target.closest(".link-item");
    if (!targetLink) return; // 沒點到連結就結束

    const allPages = Array.from(pagination.querySelectorAll(".page-item")).filter(
      (item) => !item.querySelector(".prev") && !item.querySelector(".next"),
    );
    let currentIndex = allPages.findIndex((item) => item.classList.contains("active"));

    // --- 處理邏輯 ---
    if (targetLink.classList.contains("prev")) {
      // 點擊上一頁
      if (currentIndex > 0) updateActive(allPages[currentIndex - 1]);
    } else if (targetLink.classList.contains("next")) {
      // 點擊下一頁
      if (currentIndex < allPages.length - 1) updateActive(allPages[currentIndex + 1]);
    } else {
      // 點擊數字頁碼
      updateActive(targetLink.parentElement);
    }
  });

  function updateActive(targetItem) {
    // 1. 移除舊的 active
    pagination.querySelector(".page-item.active").classList.remove("active");
    // 2. 加上新的 active
    targetItem.classList.add("active");

    // 3. 處理「上一頁」與「下一頁」按鈕的顯示/隱藏 (hide 邏輯)
    const allPages = Array.from(pagination.querySelectorAll(".page-item")).filter(
      (item) => !item.querySelector(".prev") && !item.querySelector(".next"),
    );
    const newIndex = allPages.indexOf(targetItem);

    // 如果是第一頁，隱藏上一頁；如果是最後一頁，隱藏下一頁
    prevBtn.classList.toggle("hide", newIndex === 0);
    nextBtn.classList.toggle("hide", newIndex === allPages.length - 1);
  }
});
