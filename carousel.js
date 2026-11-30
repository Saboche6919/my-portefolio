
const jobboardSlides = [
    {
        image: "images/jobboard-offres.png",
        caption: "Accueil et offres d'emploi"
    },
    {
        image: "images/jobboard-recherche.png",
        caption: "Recherche dynamique des offres"
    },
    {
        image: "images/jobboard-details.png",
        caption: "Consultation des détails d'une offre"
    },
    {
        image: "images/jobboard-candidature.png",
        caption: "Formulaire de candidature"
    }
];

const gameSlides = [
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

// Création d'un carrousel indépendant
function createCarousel(imageId, captionId, slides) {
    const image = document.getElementById(imageId);
    const caption = document.getElementById(captionId);

    if (!image || !caption) return;

    const carousel = image.closest(".game-carousel");
    const previous = carousel.querySelector(".carousel-prev");
    const next = carousel.querySelector(".carousel-next");

    let currentSlide = 0;
    let timer;

    function showSlide(index) {
        currentSlide = (index + slides.length) % slides.length;

        image.src = slides[currentSlide].image;
        image.alt = slides[currentSlide].caption;
        caption.textContent = slides[currentSlide].caption;
    }

    function stopCarousel() {
        clearInterval(timer);
    }

    function startCarousel() {
        stopCarousel();

        if (!window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches) {
            timer = setInterval(() => {
                showSlide(currentSlide + 1);
            }, 4000);
        }
    }

    previous.addEventListener("click", () => {
        showSlide(currentSlide - 1);
        startCarousel();
    });

    next.addEventListener("click", () => {
        showSlide(currentSlide + 1);
        startCarousel();
    });

    // Agrandissement des images
    const lightbox = document.createElement("dialog");
    lightbox.className = "game-lightbox";

    const largeImage = document.createElement("img");
    const closeButton = document.createElement("button");

    closeButton.textContent = "Fermer";
    closeButton.className = "btn";
    closeButton.type = "button";

    lightbox.append(largeImage, closeButton);
    document.body.appendChild(lightbox);

    image.tabIndex = 0;
    image.setAttribute("role", "button");

    function openImage() {
        stopCarousel();

        largeImage.src = image.src;
        largeImage.alt = image.alt;

        lightbox.showModal();
    }

    image.addEventListener("click", openImage);

    image.addEventListener("keydown", event => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openImage();
        }
    });

    closeButton.addEventListener("click", () => {
        lightbox.close();
    });

    lightbox.addEventListener("close", startCarousel);

    showSlide(0);
    startCarousel();
}

// Initialisation des deux carrousels
createCarousel(
    "jobboard-slide",
    "jobboard-caption",
    jobboardSlides
);

createCarousel(
    "game-slide",
    "game-caption",
    gameSlides
);

// Agrandissement de la capture Sysadmin
const sysadminImage = document.querySelector(
    'img[src="images/sysadmin-gateway.png"]'
);

if (sysadminImage) {
    const dialog = document.createElement("dialog");
    dialog.className = "game-lightbox";

    const largeImage = document.createElement("img");
    largeImage.src = sysadminImage.src;
    largeImage.alt = sysadminImage.alt;

    const closeButton = document.createElement("button");
    closeButton.className = "btn";
    closeButton.textContent = "Fermer";

    dialog.append(largeImage, closeButton);
    document.body.appendChild(dialog);

    sysadminImage.closest("a").addEventListener("click", event => {
        event.preventDefault();
        dialog.showModal();
    });

    closeButton.addEventListener("click", () => {
        dialog.close();
    });

    dialog.addEventListener("click", event => {
        if (event.target === dialog) dialog.close();
    });
}
