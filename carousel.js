const gameSlide = document.getElementById("game-slide");
const gameCaption = document.getElementById("game-caption");

const slides = [
    {
        image: "images/the-last-stand-selection.png",
        caption: "Sélection des héros"
    },
    {
        image: "images/the-last-stand-combat.png",
        caption: "Combat au tour par tour"
    },
    {
        image: "images/the-last-stand-boss.png",
        caption: "Affrontement du boss final"
    },
    {
        image: "images/the-last-stand-victoire.png",
        caption: "Écran de victoire"
    }
];

let currentSlide = 0;
let timer;

function showSlide(index) {
    currentSlide = (index + slides.length) % slides.length;
    gameSlide.src = slides[currentSlide].image;
    gameSlide.alt = slides[currentSlide].caption;
    gameCaption.textContent = slides[currentSlide].caption;
}

function stopCarousel() {
    clearInterval(timer);
}

function startCarousel() {
    stopCarousel();

    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        timer = setInterval(() => {
            showSlide(currentSlide + 1);
        }, 4000);
    }
}

document.querySelector(".carousel-prev").addEventListener("click", () => {
    showSlide(currentSlide - 1);
    startCarousel();
});

document.querySelector(".carousel-next").addEventListener("click", () => {
    showSlide(currentSlide + 1);
    startCarousel();
});

const lightbox = document.createElement("dialog");
lightbox.className = "game-lightbox";

const largeImage = document.createElement("img");
const closeButton = document.createElement("button");

closeButton.textContent = "Fermer";
closeButton.className = "btn";

lightbox.append(largeImage, closeButton);
document.body.appendChild(lightbox);

gameSlide.tabIndex = 0;
gameSlide.setAttribute("role", "button");

function openImage() {
    stopCarousel();
    largeImage.src = gameSlide.src;
    largeImage.alt = gameSlide.alt;
    lightbox.showModal();
}

gameSlide.addEventListener("click", openImage);

gameSlide.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openImage();
    }
});

closeButton.addEventListener("click", () => {
    lightbox.close();
});

lightbox.addEventListener("close", startCarousel);

startCarousel();
