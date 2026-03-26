// 彈窗狀態
function showAlert(type, onConfirm = null) {
  const config = {
    // 成功與失敗
    paySuccess: { title: "付款成功", icon: "success", text: "" },
    payError: { title: "付款失敗", icon: "error", text: "請檢查您的信用卡資訊或餘額。" },
    cartSuccess: { title: "已加入購物車", icon: "success", text: "" },
    formSuccess: { title: "已送出表單", icon: "success", text: "請注意您的手機簡訊" },
    memberSuccess: { title: "已送出表單", icon: "success", text: "" },
    deleteSuccess: { title: "已刪除成功", icon: "success", text: "" },
    couponSuccess: { title: "已套用優惠", icon: "success", text: "" },
    couponError: { title: "優惠套用失敗", icon: "error", text: "請確認優惠券代碼" },
    updateSuccess: { title: "會員資料已更新", icon: "success", text: "" },
    logoutSuccess: { title: "已登出", icon: "success", text: "" },

    deleteCheck: {
      title: "確定要刪除嗎？",
      icon: "question",
      text: "",
      showCancelButton: true,
      confirmButtonText: "確認",
      cancelButtonText: "取消",
    },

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

// ---------------------------------------

// 購物車頁面的邏輯
// 1. 選取必要的元素
const tableBody = document.querySelector("table tbody");
const totalCountDisplay = document.getElementById("cart-total-count");

// 更新數量的函式
function updateCartCount() {
  const currentItems = tableBody.querySelectorAll("tr").length;
  totalCountDisplay.textContent = currentItems;
}
if (tableBody) {
  // 2. 監聽點擊事件
  tableBody.addEventListener("click", function (e) {
    // 檢查點擊的是否為刪除按鈕 (請確保按鈕有 class="btn-delete")
    if (e.target && e.target.closest(".btn-delete")) {
      const targetRow = e.target.closest("tr");

      // 步驟一：呼叫「詢問確認」彈窗
      showAlert("deleteCheck", function () {
        // 使用者點擊確認後執行：
        // 1. 移除該列資料
        targetRow.remove();

        // 2. 更新上方顯示的總數量
        updateCartCount();

        // 3. 步驟二：顯示「已刪除成功」彈窗
        // 注意：這裡不傳入第二個參數，因為成功提示後通常不需再做額外動作
        showAlert("deleteSuccess");
      });
    }
  });
}

const updateDeliveryUI = () => {
  const activeRadio = document.querySelector('input[name="delivery-method"]:checked');
  if (!activeRadio) return;

  const timeSection = document.getElementById("delivery-time-section");
  const addressSection = document.getElementById("address-section");

  // 購物車頁面 - 同訂購人選項邏輯
  const sharedCheckbox = document.getElementById("shared-checkbox");
  const slotCheckboxDelivery = document.querySelector(".slot-checkbox.delivery");
  const slotCheckboxAddress = document.querySelector(".slot-checkbox.address");

  if (activeRadio.value === "自行取貨" && sharedCheckbox) {
    // 顯示地址，隱藏時段
    timeSection.style.display = "none";
    addressSection.style.display = "flex";

    sharedCheckbox.style.display = "block"; // 顯示同訂購人選項
    slotCheckboxAddress.appendChild(sharedCheckbox);
  } else {
    // 顯示時段，隱藏地址
    timeSection.style.display = "flex";
    addressSection.style.display = "none";

    sharedCheckbox.style.display = "block"; // 顯示同訂購人選項
    slotCheckboxDelivery.appendChild(sharedCheckbox);
  }
};

document.querySelectorAll('input[name="delivery-method"]').forEach((radio) => {
  radio.addEventListener("change", updateDeliveryUI);
});

// 初始化 顯示同訂購人選項
document.addEventListener("DOMContentLoaded", updateDeliveryUI);

// --------------------------------

// 顯示轉帳/匯款的注意文字
function handlePaymentChange() {
  const selectedPayment = document.querySelector('input[name="payment-method"]:checked');
  const noticeText = document.querySelector(".notice-text.payment");

  if (!noticeText) return;

  // 如果選轉帳/匯款，要顯示注意文字
  if (selectedPayment && selectedPayment.value === "轉帳/匯款") {
    noticeText.style.display = "block";
  } else {
    noticeText.style.display = "none";
  }
}

// 監聽事件付款選項
document.querySelectorAll('input[name="payment-method"]').forEach((radio) => {
  radio.addEventListener("change", handlePaymentChange);
});

// 初始化
document.addEventListener("DOMContentLoaded", handlePaymentChange);

// --------------------------------

// 右側購物車收合選單內的邏輯
document.addEventListener("DOMContentLoaded", function () {
  const cartList = document.querySelector(".cart-items");
  const countDisplay = document.querySelector(".cart-count"); // 頂部數字
  const totalPriceDisplay = document.querySelector(".offcanvas .total-price"); // 底部小計數字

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
      const onConfirm = () => {
        item.remove();
        updateCartTotals();
      };
      showAlert("deleteCheck", onConfirm);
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

// 商品頁面規格選擇
const sortSelect = document.getElementById("sort-select");
const sortBtns = document.querySelectorAll(".sort-btn");

if (sortSelect) {
  sortSelect.addEventListener("click", (e) => {
    const btn = e.target.closest(".sort-btn");

    if (!btn) return;

    if (sortBtns) {
      sortBtns.forEach((item) => item.classList.remove("active"));
    }
    btn.classList.add("active");

    // console.log(btn.innerText);
  });
}

// --------------

// 購物車頁面，按鈕快速文字範本
const inputHelpers = document.getElementById("input-helpers");
const insertTextBlock = document.getElementById("order-remark");

if (inputHelpers) {
  inputHelpers.addEventListener("click", (e) => {
    e.preventDefault();
    const targetBtn = e.target.closest(".text-button");
    if (!targetBtn) return;

    const insertText = targetBtn.textContent.trim();

    let currentText = insertTextBlock.value.trim();
    currentText = currentText.replace(/[，,]\s*$/, ""); //刪除多於逗號

    if (insertTextBlock.value.includes(insertText)) {
      targetBtn.classList.add("disabled");
      insertTextBlock.focus();
      return;
    }

    const hasText = currentText.length > 0;
    hasText
      ? (insertTextBlock.value = `${currentText}，${insertText}`)
      : (insertTextBlock.value = insertText);

    insertTextBlock.focus();
  });
}

// 監聽輸入框文字，移除按鈕disabled樣式
if (insertTextBlock) {
  insertTextBlock.addEventListener("input", () => {
    const textBtns = document.querySelectorAll(".text-button");
    textBtns.forEach((item) => {
      if (!insertTextBlock.value.includes(item.textContent)) {
        item.classList.remove("disabled");
      }
    });
  });
}
// --------------
