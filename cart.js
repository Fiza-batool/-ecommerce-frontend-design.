// cart.js - minimal behavior for demo
document.addEventListener("DOMContentLoaded", () => {
  const qtySelects = document.querySelectorAll(".qty-select");
  const removeBtns = document.querySelectorAll(".remove-btn");
  const applyBtn = document.getElementById("applyCoupon");
  const subtotalEl = document.getElementById("subtotal");
  const discountEl = document.getElementById("discount");
  const taxEl = document.getElementById("tax");
  const totalEl = document.getElementById("total");

  function parseMoney(text) {
    return Number(String(text).replace(/[^0-9.-]+/g, ""));
  }
  function formatMoney(n) {
    return "$" + n.toFixed(2);
  }

  // calculate subtotal from present .item-price * qty
  function recalcTotals() {
    let sum = 0;
    document.querySelectorAll(".cart-card").forEach((card) => {
      const priceText = card.querySelector(".item-price").textContent.trim();
      const price = parseMoney(priceText);
      const qty = Number(card.querySelector(".qty-select").value || 1);
      sum += price * qty;
    });
    // demo discount & tax (you can replace with real logic)
    const discount = 60; // demo
    const tax = 14;
    subtotalEl.textContent = formatMoney(sum);
    discountEl.textContent = "- " + formatMoney(discount);
    taxEl.textContent = "+ " + formatMoney(tax);
    const total = sum - discount + tax;
    totalEl.textContent = formatMoney(total);
  }

  qtySelects.forEach((s) => s.addEventListener("change", recalcTotals));
  removeBtns.forEach((btn) =>
    btn.addEventListener("click", function () {
      const card = this.closest(".cart-card");
      card.remove();
      recalcTotals();
    })
  );

  // apply coupon (demo)
  if (applyBtn) {
    applyBtn.addEventListener("click", (e) => {
      e.preventDefault();
      // show a simple alert/demo action
      alert("Coupon applied (demo)");
    });
  }

  // initial totals
  recalcTotals();

  // move to cart from saved (basic)
  document.querySelectorAll(".move-cart").forEach((btn) => {
    btn.addEventListener("click", () => {
      alert(
        "Product moved to cart (demo). Implement server call to actually move."
      );
    });
  });

  document.querySelectorAll(".remove-all").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".cart-card").forEach((c) => c.remove());
      recalcTotals();
    });
  });
});
