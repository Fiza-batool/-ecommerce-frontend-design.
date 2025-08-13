// about.js
document.addEventListener("DOMContentLoaded", function () {
  /* ==========================
     1. Thumbnail image change
  =========================== */
  const mainImage = document.querySelector(".main-image");
  const thumbnails = document.querySelectorAll(".thumbnail-row img");

  thumbnails.forEach((thumbnail) => {
    thumbnail.style.cursor = "pointer";
    thumbnail.addEventListener("click", () => {
      mainImage.src = thumbnail.src;
      thumbnails.forEach((t) => t.classList.remove("active-thumb"));
      thumbnail.classList.add("active-thumb");
    });
  });

  /* ==========================
     2. Tab switching
  =========================== */
  const tabHeaders = document.querySelectorAll(".tab-header li");
  const tabContent = document.querySelector(".tab-content");

  tabHeaders.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabHeaders.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");

      // Example: Swap content dynamically (real data should come from backend)
      tabContent.innerHTML = `<p>Content for <strong>${tab.textContent}</strong> tab goes here...</p>`;
    });
  });

  /* ==========================
     3. Hover effect on related & YML products
  =========================== */
  const hoverCards = document.querySelectorAll(".related-card, .yml-item");
  hoverCards.forEach((card) => {
    card.addEventListener("mouseenter", () => {
      card.classList.add("hovered-card");
    });
    card.addEventListener("mouseleave", () => {
      card.classList.remove("hovered-card");
    });
  });

  /* ==========================
     4. Supplier button hover feedback
  =========================== */
  const supplierButtons = document.querySelectorAll(".supplier-buttons button");
  supplierButtons.forEach((btn) => {
    btn.addEventListener("mouseenter", () => {
      btn.style.opacity = "0.85";
    });
    btn.addEventListener("mouseleave", () => {
      btn.style.opacity = "1";
    });
  });

  /* ==========================
     5. Save for later click
  =========================== */
  const saveLater = document.querySelector(".save-later a");
  if (saveLater) {
    saveLater.addEventListener("click", (e) => {
      e.preventDefault();
      alert("Item saved for later! (Demo functionality)");
    });
  }
});
