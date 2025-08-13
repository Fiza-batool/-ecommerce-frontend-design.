// ===== NAVIGATION DROPDOWN =====
document.querySelectorAll(".main-nav li").forEach((item) => {
  item.addEventListener("mouseenter", () => {
    item.style.color = "#2c7cf1";
  });
  item.addEventListener("mouseleave", () => {
    item.style.color = "";
  });
});

// ===== SEARCH BUTTON DEMO =====
const searchBtn = document.querySelector(".search-bar button");
if (searchBtn) {
  searchBtn.addEventListener("click", () => {
    const query = document.querySelector(".search-bar input").value;
    alert(`Searching for: ${query || "Please enter something"}`);
  });
}

// ===== PRODUCT CARD HOVER EFFECT =====
const productCards = document.querySelectorAll(".product-card");
productCards.forEach((card) => {
  card.addEventListener("mouseenter", () => {
    card.style.transform = "scale(1.05)";
    card.style.transition = "0.3s";
    card.style.boxShadow = "0px 4px 12px rgba(0,0,0,0.15)";
  });
  card.addEventListener("mouseleave", () => {
    card.style.transform = "scale(1)";
    card.style.boxShadow = "none";
  });
});

// ===== DEALS COUNTDOWN TIMER =====
function startCountdown(endDate) {
  function updateTimer() {
    const now = new Date().getTime();
    const distance = endDate - now;

    if (distance < 0) {
      document.querySelector(".deals-timer-row").innerHTML =
        "<span>Expired</span>";
      clearInterval(interval);
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor(
      (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
    );
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    const timerBoxes = document.querySelectorAll(".deals-timer-row div span");
    if (timerBoxes.length >= 4) {
      timerBoxes[0].textContent = days.toString().padStart(2, "0");
      timerBoxes[1].textContent = hours.toString().padStart(2, "0");
      timerBoxes[2].textContent = minutes.toString().padStart(2, "0");
      timerBoxes[3].textContent = seconds.toString().padStart(2, "0");
    }
  }

  updateTimer();
  const interval = setInterval(updateTimer, 1000);
}

// Start countdown to a future date (e.g., 3 days from now)
const futureDate = new Date();
futureDate.setDate(futureDate.getDate() + 3);
startCountdown(futureDate);
