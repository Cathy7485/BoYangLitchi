$(document).ready(function () {
  $("#twzipcode").twzipcode({
    // 設定預設值（選填）
    countySel: "高雄市",
    districtSel: "大樹區",
    zipcodeSel: "840",

    // 指定對應欄位的套用樣式
    countyName: "county", // 縣市欄位的 name 屬性
    districtName: "district", // 區域欄位的 name 屬性
    zipcodeName: "zipcode", // 郵遞區號的 name 屬性

    css: [
      "addr-county", //縣市
      "addr-distrcit", // 鄉鎮市區
      "addr-zip", // 郵遞區號
    ],
  });
});
