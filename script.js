// 1) MOBILE NAV TOGGLE (responsive menü)
const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");

if (menuToggle && siteNav) {
  menuToggle.addEventListener("click", () => {
    siteNav.classList.toggle("open");
  });
}

// 2) FILTER CITIES BY TAGS (Task 4 – feature 1)
const filterButtons = document.querySelectorAll(".filter-btn");
const filterItems = document.querySelectorAll(".filter-item");

if (filterButtons.length && filterItems.length) {
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;

      // active button styling
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      filterItems.forEach((card) => {
        const tags = (card.dataset.tags || "").split(" ");
        if (filter === "all" || tags.includes(filter)) {
          card.classList.remove("hidden");
        } else {
          card.classList.add("hidden");
        }
      });
    });
  });
}

// 3) LIGHTBOX + SLIDESHOW (Task 4 – feature 2)

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.querySelector(".lightbox-image");
const lightboxCaption = document.querySelector(".lightbox-caption");
const btnClose = document.querySelector(".lightbox-close");
const btnPrev = document.querySelector(".lightbox-prev");
const btnNext = document.querySelector(".lightbox-next");

let currentIndex = 0;
const slideshowItems = Array.from(document.querySelectorAll(".photo-card"));

function openLightbox(index) {
  if (!lightbox || !lightboxImg || !lightboxCaption) return;
  currentIndex = index;
  const card = slideshowItems[currentIndex];
  const img = card.querySelector("img");

  lightboxImg.src = img.src;
  lightboxImg.alt = img.alt;
  lightboxCaption.textContent = card.dataset.caption || img.alt || "";
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
}

function closeLightbox() {
  if (!lightbox) return;
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
}

function showNext(step) {
  if (!slideshowItems.length) return;
  currentIndex =
    (currentIndex + step + slideshowItems.length) % slideshowItems.length;
  openLightbox(currentIndex);
}

// open on click
slideshowItems.forEach((card, index) => {
  card.addEventListener("click", () => openLightbox(index));
});

// buttons
if (btnClose) btnClose.addEventListener("click", closeLightbox);
if (btnNext) btnNext.addEventListener("click", () => showNext(1));
if (btnPrev) btnPrev.addEventListener("click", () => showNext(-1));

// close when clicking outside image
if (lightbox) {
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  // ESC ve ok tuşları
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowRight") showNext(1);
    if (e.key === "ArrowLeft") showNext(-1);
  });
}
