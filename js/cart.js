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

// 彈窗狀態
function showAlert(type, onConfirm = null) {
  const config = {
    // 成功與失敗
    paySuccess: { title: "付款成功", icon: "success", text: "" },
    payError: { title: "付款失敗", icon: "error", text: "請檢查您的信用卡資訊或餘額。" },
    cartSuccess: { title: "已加入購物車", icon: "success", text: "" },
    formSuccess: { title: "已送出表單", icon: "success", text: "請注意您的手機簡訊" },
    memberSuccess: { title: "已送出表單", icon: "success", text: "" },

    // 1. 提醒
    notice: { title: "溫馨小提醒", icon: "info", text: "荔枝產季即將結束，請把握最後訂購機會！" },

    // 2. 處理中 (通常會關閉按鈕，避免重複點擊)
    processing: {
      title: "訂單處理中",
      icon: "info",
      text: "請稍候，正在為您連線至金流系統...",
      showConfirmButton: false,
      allowOutsideClick: false,
    },

    // 3. 確定要取消嗎
    confirmCancel: {
      title: "確定要取消嗎？",
      icon: "warning",
      text: "取消後，購物車內的商品將不會被保存。",
      showCancelButton: true,
      confirmButtonText: "確認",
      cancelButtonText: "返回",
      confirmButtonColor: "#00373a",
      cancelButtonColor: "#a6a6a6",
    },
  };

  const selected = config[type];

  // 執行 SweetAlert
  Swal.fire({
    title: selected.title,
    text: selected.text,
    icon: selected.icon,
    showCancelButton: selected.showCancelButton || false,
    confirmButtonText: selected.confirmButtonText || "確定",
    cancelButtonText: selected.cancelButtonText || "取消",
    confirmButtonColor: selected.confirmButtonColor || "#00373a", // 預設綠色
    cancelButtonColor: selected.cancelButtonColor || "#aaa",
    showConfirmButton: selected.showConfirmButton ?? true,
    allowOutsideClick: selected.allowOutsideClick ?? true,
  }).then((result) => {
    // 如果有傳入確認後要執行的 function (例如取消訂單)
    if (result.isConfirmed && onConfirm) {
      onConfirm();
    }
  });
}
