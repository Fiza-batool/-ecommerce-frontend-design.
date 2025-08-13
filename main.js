// main.js
// Basic interactivity for product listing page
document.addEventListener("DOMContentLoaded", function () {
  /* -------------------------
     Grid / List view toggle
     ------------------------- */
  const gridBtn = document.querySelector(".grid-view");
  const listBtn = document.querySelector(".list-view");
  const productsContainer = document.querySelector(".product-list-container");

  if (gridBtn && listBtn && productsContainer) {
    gridBtn.addEventListener("click", () => {
      gridBtn.classList.add("active");
      listBtn.classList.remove("active");
      productsContainer.classList.remove("list-layout"); // CSS should style .list-layout differently
    });

    listBtn.addEventListener("click", () => {
      listBtn.classList.add("active");
      gridBtn.classList.remove("active");
      productsContainer.classList.add("list-layout");
    });
  }

  /* -------------------------
     Wishlist toggle (heart)
     ------------------------- */
  document.querySelectorAll(".wishlist").forEach((w) => {
    w.addEventListener("click", (e) => {
      e.currentTarget.classList.toggle("saved");
      // toggle visible character/icon (you can replace text with images/icons)
      if (e.currentTarget.classList.contains("saved")) {
        e.currentTarget.textContent = "❤️";
        e.currentTarget.setAttribute("title", "Saved to wishlist");
      } else {
        e.currentTarget.textContent = "♡";
        e.currentTarget.setAttribute("title", "Add to wishlist");
      }
    });
    // initial state
    if (!w.textContent.trim()) w.textContent = "♡";
  });

  /* -------------------------
     Collapse / expand filter groups
     (click H4 to hide/show)
     ------------------------- */
  document.querySelectorAll(".filter-group h4").forEach((h) => {
    h.style.cursor = "pointer";
    h.addEventListener("click", () => {
      h.parentElement.classList.toggle("collapsed");
      // If you want an animation, handle CSS for .filter-group.collapsed .some-child { display:none }
    });
  });

  /* -------------------------
     Price range slider <-> number input sync
     ------------------------- */
  const rangeSliders = Array.from(document.querySelectorAll(".range-slider"));
  const numberInputs = Array.from(
    document.querySelectorAll('.filter-group .price-input input[type="number"]')
  );

  // If structure matches (two ranges -> two number fields)
  if (rangeSliders.length >= 2 && numberInputs.length >= 2) {
    const [rangeMin, rangeMax] = rangeSliders;
    const [numMin, numMax] = numberInputs;

    // update numbers when ranges move
    rangeMin.addEventListener("input", () => {
      const val = Number(rangeMin.value);
      numMin.value = val;
      if (Number(rangeMax.value) < val) rangeMax.value = val;
    });
    rangeMax.addEventListener("input", () => {
      const val = Number(rangeMax.value);
      numMax.value = val;
      if (Number(rangeMin.value) > val) rangeMin.value = val;
    });

    // update ranges when numbers typed
    numMin.addEventListener("input", () => {
      let val = Number(numMin.value) || 0;
      if (val < Number(rangeMin.min || 0)) val = Number(rangeMin.min || 0);
      rangeMin.value = val;
      if (Number(rangeMax.value) < val) rangeMax.value = val;
    });
    numMax.addEventListener("input", () => {
      let val = Number(numMax.value) || 0;
      if (val > Number(rangeMax.max || 9999))
        val = Number(rangeMax.max || 9999);
      rangeMax.value = val;
      if (Number(rangeMin.value) > val) rangeMin.value = val;
    });
  }

  /* -------------------------
     View details -> simple modal (clone content)
     ------------------------- */
  function openProductModal(productItem) {
    // create overlay
    const overlay = document.createElement("div");
    overlay.className = "simple-modal-overlay";
    overlay.style.position = "fixed";
    overlay.style.top = 0;
    overlay.style.left = 0;
    overlay.style.right = 0;
    overlay.style.bottom = 0;
    overlay.style.background = "rgba(0,0,0,0.5)";
    overlay.style.display = "flex";
    overlay.style.alignItems = "center";
    overlay.style.justifyContent = "center";
    overlay.style.zIndex = 9999;

    // modal box
    const modal = document.createElement("div");
    modal.className = "simple-modal";
    modal.style.width = "90%";
    modal.style.maxWidth = "900px";
    modal.style.maxHeight = "85%";
    modal.style.overflow = "auto";
    modal.style.background = "#fff";
    modal.style.borderRadius = "8px";
    modal.style.padding = "18px";
    modal.style.boxShadow = "0 8px 30px rgba(0,0,0,0.25)";

    // close button
    const closeBtn = document.createElement("button");
    closeBtn.textContent = "✕";
    closeBtn.setAttribute("aria-label", "Close");
    closeBtn.style.cssText =
      "position:absolute; right:16px; top:12px; background:transparent; border:none; font-size:18px; cursor:pointer;";

    // clone product content (name + details area)
    const cloned = productItem.querySelector(".product-details")
      ? productItem.querySelector(".product-details").cloneNode(true)
      : null;
    const imgClone = productItem.querySelector("img")
      ? productItem.querySelector("img").cloneNode(true)
      : null;

    const contentWrapper = document.createElement("div");
    contentWrapper.style.display = "flex";
    contentWrapper.style.gap = "16px";
    contentWrapper.style.alignItems = "flex-start";

    if (imgClone) {
      imgClone.style.width = "220px";
      imgClone.style.height = "auto";
      imgClone.style.objectFit = "cover";
      contentWrapper.appendChild(imgClone);
    }

    if (cloned) contentWrapper.appendChild(cloned);

    modal.appendChild(closeBtn);
    modal.appendChild(contentWrapper);
    overlay.appendChild(modal);
    document.body.appendChild(overlay);
    document.body.classList.add("modal-open"); // optional CSS hook to prevent scroll

    function close() {
      document.body.removeChild(overlay);
      document.body.classList.remove("modal-open");
      document.removeEventListener("keydown", escHandler);
    }
    closeBtn.addEventListener("click", close);
    overlay.addEventListener("click", (ev) => {
      if (ev.target === overlay) close();
    });
    function escHandler(e) {
      if (e.key === "Escape") close();
    }
    document.addEventListener("keydown", escHandler);
  }

  // attach handlers to "View details" links
  document.querySelectorAll(".view-details").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const productItem = e.target.closest(".product-item");
      if (productItem) openProductModal(productItem);
    });
  });

  /* -------------------------
     Tiny UX: make header 'sticky' after scroll (optional)
     ------------------------- */
  const header = document.querySelector("header");
  let lastScrollY = window.scrollY;
  if (header) {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 50) header.classList.add("header-sticky");
      else header.classList.remove("header-sticky");
      lastScrollY = window.scrollY;
    });
  }

  /* -------------------------
     Small a11y: allow keyboard toggling for product items
     ------------------------- */
  document.querySelectorAll(".product-item").forEach((item) => {
    item.tabIndex = 0;
    item.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        // focus first view-details inside
        const anchor = item.querySelector(".view-details");
        if (anchor) anchor.click();
      }
    });
  });

  /* -------------------------
     Optional: pagination select change handler
     ------------------------- */
  const pageSelect = document.querySelector(".pagination select");
  if (pageSelect) {
    pageSelect.addEventListener("change", (e) => {
      // placeholder: you should insert real fetch/pagination logic here
      console.log("Show per page:", e.target.value);
    });
  }

  /* -------------------------
     Good defaults (if some elements missing)
     ------------------------- */
  // ensure wishlist icons show initial symbol
  document.querySelectorAll(".wishlist").forEach((w) => {
    if (!w.textContent.trim()) w.textContent = "♡";
  });
});
