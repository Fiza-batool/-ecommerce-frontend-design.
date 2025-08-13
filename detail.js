// detail.js
document.addEventListener("DOMContentLoaded", function () {
  /* ==========================
     View Toggle (Grid/List)
  =========================== */
  const viewBtns = document.querySelectorAll(".view-btn");
  viewBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      viewBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      // Optional: toggle a CSS class on .product-grid for list layout
      // Example: document.querySelector(".product-grid").classList.toggle("list-view");
    });
  });

  /* ==========================
     Collapsible filter titles
  =========================== */
  const filterTitles = document.querySelectorAll(".filter-title");
  filterTitles.forEach((title) => {
    title.style.cursor = "pointer";
    title.addEventListener("click", () => {
      title.classList.toggle("collapsed");
      const arrow = title.querySelector(".arrow");
      if (arrow) arrow.textContent = arrow.textContent === "^" ? "v" : "^";
      // If you have real filter content below, you can toggle it here
      // e.g. title.nextElementSibling.classList.toggle("hidden")
    });
  });

  /* ==========================
     Product Card Hover Effect
  =========================== */
  const productCards = document.querySelectorAll(".product-card");
  productCards.forEach((card) => {
    card.addEventListener("mouseenter", () => {
      card.classList.add("hovered");
    });
    card.addEventListener("mouseleave", () => {
      card.classList.remove("hovered");
    });
  });

  /* ==========================
     Remove individual filters
  =========================== */
  const filterTags = document.querySelectorAll(".filter-tag img");
  filterTags.forEach((img) => {
    img.style.cursor = "pointer";
    img.addEventListener("click", (e) => {
      const tag = e.target.closest(".filter-tag");
      if (tag) tag.remove();
    });
  });

  /* ==========================
     Clear all filters
  =========================== */
  const clearAllLink = document.querySelector(".clear-all");
  if (clearAllLink) {
    clearAllLink.addEventListener("click", (e) => {
      e.preventDefault();
      document.querySelectorAll(".filter-tag").forEach((tag) => tag.remove());
    });
  }

  /* ==========================
     Pagination active state
  =========================== */
  const pageButtons = document.querySelectorAll(".page-numbers button");
  pageButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      pageButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
    });
  });

  /* ==========================
     Sort dropdown change (optional)
  =========================== */
  const sortDropdown = document.querySelector(".sort-dropdown");
  if (sortDropdown) {
    sortDropdown.addEventListener("change", () => {
      console.log("Sorting by:", sortDropdown.value);
      // Here you can trigger your sorting logic
    });
  }
});
