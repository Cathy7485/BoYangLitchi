document.addEventListener("DOMContentLoaded", function () {
  const cartList = document.querySelector(".cart-items");
  const countDisplay = document.querySelector(".cart-count"); // 頂部數字
  const totalPriceDisplay = document.querySelector(".total-price"); // 底部小計數字

  // 更新總計與數量 ---
  function updateCartTotals() {
    let total = 0;
    let items = cartList.querySelectorAll("li");

    items.forEach((item) => {
      // 抓取單價數字 (移除 NT$ 符號)
      const priceText = item.querySelector(".sale-price").textContent;
      const price = parseInt(priceText.replace(/[^0-9]/g, ""));

      // 抓取下拉選單的數量
      const qty = parseInt(item.querySelector(".qty-select").value);

      total += price * qty;
    });

    // 更新介面
    countDisplay.textContent = items.length;
    totalPriceDisplay.textContent = total.toLocaleString(); // 加上千分位
  }

  // --- 事件監聽：點擊列表區域 ---
  cartList.addEventListener("click", function (e) {
    // 1. 刪除邏輯
    // 檢查點擊的是否為垃圾桶按鈕或圖示
    if (e.target.closest(".delete-btn")) {
      const item = e.target.closest("li");
      if (confirm("確定要從購物清單移除嗎？")) {
        item.remove();
        updateCartTotals();
      }
    }
  });

  // --- 事件監聽：變更數量 ---
  cartList.addEventListener("change", function (e) {
    // 2. 數量變動邏輯
    if (e.target.classList.contains("qty-select")) {
      updateCartTotals();
    }
  });

  // 初始化計算一次
  updateCartTotals();
});

// 彈窗
function showCartAlert() {
  Swal.fire({
    title: "成功！",
    text: "商品已加入購物車",
    icon: "success",
    // confirmButtonText: "太棒了",
  });
}

// 商品頁面的數量增加、減少
const minusBtn = document.getElementById("minus");
const plusBtn = document.getElementById("plus");
const qtyInput = document.getElementById("quantity");

// 減少數量
if (minusBtn) {
  minusBtn.addEventListener("click", () => {
    let currentValue = parseInt(qtyInput.value);
    if (currentValue > 1) {
      // 確保不小於 1
      qtyInput.value = currentValue - 1;
    }
  });
}

// 增加數量
if (plusBtn) {
  plusBtn.addEventListener("click", () => {
    let currentValue = parseInt(qtyInput.value);
    qtyInput.value = currentValue + 1;
  });
}
