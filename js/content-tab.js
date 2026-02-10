function switchTab(tabId) {
  // 1. 移除所有按鈕的 active 狀態
  const buttons = document.querySelectorAll(".tab-btn");
  buttons.forEach((btn) => btn.classList.remove("active"));

  // 2. 隱藏所有內容
  const contents = document.querySelectorAll("[data-content-panel]");
  contents.forEach((content) => content.classList.remove("active"));

  // 3. 為點擊的對象加入 active
  event.currentTarget.classList.add("active");
  document.getElementById(tabId).classList.add("active");
}
