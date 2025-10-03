// 顧客端：送出訂單
if (document.getElementById("orderForm")) {
  document.getElementById("orderForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let checkedItems = document.querySelectorAll("input[type=checkbox]:checked");
    let order = [];
    checkedItems.forEach(item => {
      order.push(item.value);
    });

    // 存到 localStorage
    localStorage.setItem("customerOrder", JSON.stringify(order));
    alert("訂單已送出！");
  });
}

// 櫃檯端：讀取訂單
if (document.getElementById("orders")) {
  function loadOrders() {
    let ordersDiv = document.getElementById("orders");
    let order = JSON.parse(localStorage.getItem("customerOrder")) || [];
    
    if (order.length === 0) {
      ordersDiv.innerHTML = "<p>目前沒有訂單</p>";
    } else {
      ordersDiv.innerHTML = "<h2>顧客訂單：</h2><ul>" + order.map(item => `<li>${item}</li>`).join("") + "</ul>";
    }
  }

  window.onload = loadOrders;

  window.clearOrders = function() {
    localStorage.removeItem("customerOrder");
    loadOrders();
  };
}