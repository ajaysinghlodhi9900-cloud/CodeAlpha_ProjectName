// ===============================
// IMAGE GALLERY JAVASCRIPT
// ===============================

// Select Elements
const galleryItems = document.querySelectorAll(".gallery-item");
const filterButtons = document.querySelectorAll(".filter-buttons button");

const lightbox = document.querySelector(".lightbox");
const lightboxImg = document.querySelector(".lightbox-img");

const closeBtn = document.querySelector(".close");
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");

let currentIndex = 0;
let visibleImages = [...galleryItems];

// ===============================
// OPEN LIGHTBOX
// ===============================

function openLightbox(index) {
    currentIndex = index;
    lightbox.style.display = "flex";
    lightboxImg.src = visibleImages[currentIndex].querySelector("img").src;
}

// ===============================
// CLOSE LIGHTBOX
// ===============================

closeBtn.addEventListener("click", () => {
    lightbox.style.display = "none";
});

// Close when clicking outside image
lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) {
        lightbox.style.display = "none";
    }
});

// ===============================
// OPEN IMAGE
// ===============================

galleryItems.forEach((item) => {
    item.addEventListener("click", () => {

        visibleImages = [...document.querySelectorAll(".gallery-item")]
            .filter(img => img.style.display !== "none");

        currentIndex = visibleImages.indexOf(item);

        openLightbox(currentIndex);
    });
});

// ===============================
// NEXT IMAGE
// ===============================

nextBtn.addEventListener("click", () => {

    currentIndex++;

    if (currentIndex >= visibleImages.length) {
        currentIndex = 0;
    }

    lightboxImg.src =
        visibleImages[currentIndex].querySelector("img").src;
});

// ===============================
// PREVIOUS IMAGE
// ===============================

prevBtn.addEventListener("click", () => {

    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = visibleImages.length - 1;
    }

    lightboxImg.src =
        visibleImages[currentIndex].querySelector("img").src;
});

// ===============================
// KEYBOARD SUPPORT
// ===============================

document.addEventListener("keydown", (e) => {

    if (lightbox.style.display === "flex") {

        if (e.key === "ArrowRight") {

            nextBtn.click();

        }

        if (e.key === "ArrowLeft") {

            prevBtn.click();

        }

        if (e.key === "Escape") {

            lightbox.style.display = "none";

        }

    }

});

// ===============================
// FILTER IMAGES
// ===============================

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        // Active Button
        filterButtons.forEach(btn =>
            btn.classList.remove("active"));

        button.classList.add("active");

        const filter = button.dataset.filter;

        galleryItems.forEach(item => {

            if (filter === "all") {

                item.style.display = "block";

            } else if (item.classList.contains(filter)) {

                item.style.display = "block";

            } else {

                item.style.display = "none";

            }

        });

    });

});