
// SELECT ELEMENTS

const galleryItems = document.querySelectorAll(".gallery-item");

const filterButtons = document.querySelectorAll(".filter-btn");

const searchInput = document.getElementById("searchInput");

const lightbox = document.getElementById("lightbox");

const lightboxImage = document.getElementById("lightboxImage");

const lightboxTitle = document.getElementById("lightboxTitle");

const lightboxCounter = document.getElementById("lightboxCounter");

const closeBtn = document.getElementById("closeBtn");

const prevBtn = document.getElementById("prevBtn");

const nextBtn = document.getElementById("nextBtn");

const noResults = document.getElementById("noResults");

const imageCount = document.getElementById("imageCount");


// VARIABLES

let currentFilter = "all";

let currentIndex = 0;

let visibleItems = [];


// FILTER AND SEARCH

function updateGallery() {

    const searchText = searchInput.value.toLowerCase().trim();

    visibleItems = [];

    galleryItems.forEach(item => {

        const category = item.dataset.category;

        const title = item.dataset.title.toLowerCase();

        const matchesCategory =
            currentFilter === "all" ||
            category === currentFilter;

        const matchesSearch =
            title.includes(searchText);

        if (matchesCategory && matchesSearch) {

            item.style.display = "block";

            visibleItems.push(item);

        } else {

            item.style.display = "none";

        }

    });

    noResults.style.display =
        visibleItems.length === 0 ? "block" : "none";

    imageCount.textContent =
        `Showing ${visibleItems.length} of ${galleryItems.length} photos`;

}


// FILTER BUTTON EVENTS

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        currentFilter = button.dataset.filter;

        updateGallery();

    });

});


// SEARCH EVENT

searchInput.addEventListener("input", updateGallery);


// OPEN LIGHTBOX

function openLightbox(index) {

    if (visibleItems.length === 0) return;

    currentIndex = index;

    showImage();

    lightbox.classList.add("show");

    document.body.style.overflow = "hidden";

}


// SHOW IMAGE

function showImage() {

    const item = visibleItems[currentIndex];

    const image = item.querySelector("img");

    lightboxImage.src = image.src;

    lightboxImage.alt = image.alt;

    lightboxTitle.textContent = item.dataset.title;

    lightboxCounter.textContent =
        `Image ${currentIndex + 1} of ${visibleItems.length}`;

}


// NEXT IMAGE

function nextImage() {

    if (visibleItems.length === 0) return;

    currentIndex =
        (currentIndex + 1) % visibleItems.length;

    showImage();

}


// PREVIOUS IMAGE

function previousImage() {

    if (visibleItems.length === 0) return;

    currentIndex =
        (currentIndex - 1 + visibleItems.length)
        % visibleItems.length;

    showImage();

}


// CLOSE LIGHTBOX

function closeLightbox() {

    lightbox.classList.remove("show");

    document.body.style.overflow = "";

}


// IMAGE CLICK EVENTS

galleryItems.forEach(item => {

    item.addEventListener("click", () => {

        const index = visibleItems.indexOf(item);

        if (index !== -1) {
            openLightbox(index);
        }

    });

});


// BUTTON EVENTS

closeBtn.addEventListener("click", closeLightbox);

nextBtn.addEventListener("click", nextImage);

prevBtn.addEventListener("click", previousImage);


// CLICK OUTSIDE TO CLOSE

lightbox.addEventListener("click", event => {

    if (event.target === lightbox) {
        closeLightbox();
    }

});


// KEYBOARD NAVIGATION

document.addEventListener("keydown", event => {

    if (!lightbox.classList.contains("show")) return;

    if (event.key === "ArrowRight") {
        nextImage();
    }

    if (event.key === "ArrowLeft") {
        previousImage();
    }

    if (event.key === "Escape") {
        closeLightbox();
    }

});


// INITIALIZE

updateGallery();
