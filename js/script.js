
/* =====================================================
   SHAZSTELLAR 3.0
   CELESTIAL GLASS UNIVERSE
   CLEAN & STABLE JAVASCRIPT
===================================================== */

"use strict";

document.addEventListener("DOMContentLoaded", function () {


    /* ==============================================
       01. SELECT HTML ELEMENTS
    ============================================== */

    const header = document.querySelector(".site-header");
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");
    const backToTop = document.getElementById("backToTop");
    const digitalClock = document.getElementById("digitalClock");
    const currentYear = document.getElementById("currentYear");

    const hero = document.querySelector(".hero-galaxy");
    const galaxyScene = document.getElementById("galaxyScene");

    const decorativeText = document.querySelector(
        ".hero-decorative-text"
    );

    const canvas = document.getElementById("starCanvas");

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    const finePointer = window.matchMedia(
        "(hover: hover) and (pointer: fine)"
    );


    /* ==============================================
       02. MOBILE NAVIGATION
    ============================================== */

    function closeMenu() {

        if (!menuToggle || !navLinks) return;

        navLinks.classList.remove("open");

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

        menuToggle.setAttribute(
            "aria-label",
            "Open navigation menu"
        );

    }


    function openMenu() {

        if (!menuToggle || !navLinks) return;

        navLinks.classList.add("open");

        menuToggle.setAttribute(
            "aria-expanded",
            "true"
        );

        menuToggle.setAttribute(
            "aria-label",
            "Close navigation menu"
        );

    }


    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", function () {

            const isOpen = navLinks.classList.contains("open");

            if (isOpen) {
                closeMenu();
            } else {
                openMenu();
            }

        });


        navLinks.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", closeMenu);

        });


        document.addEventListener("click", function (event) {

            const insideMenu = navLinks.contains(event.target);

            const insideButton = menuToggle.contains(event.target);

            if (!insideMenu && !insideButton) {
                closeMenu();
            }

        });


        document.addEventListener("keydown", function (event) {

            if (event.key === "Escape") {

                const wasOpen = navLinks.classList.contains("open");

                closeMenu();

                if (wasOpen) {
                    menuToggle.focus();
                }

            }

        });


        window.addEventListener("resize", function () {

            if (window.innerWidth > 768) {
                closeMenu();
            }

        });

    }



    /* ==============================================
       03. NAVBAR SCROLL EFFECT
    ============================================== */

    function updateScroll() {

        const position = window.scrollY;

        if (header) {

            header.classList.toggle(
                "scrolled",
                position > 45
            );

        }

        if (backToTop) {

            backToTop.classList.toggle(
                "show",
                position > 400
            );

        }

    }


    window.addEventListener(
        "scroll",
        updateScroll,
        { passive: true }
    );

    updateScroll();



    /* ==============================================
       04. SMOOTH INTERNAL NAVIGATION
    ============================================== */

    document.querySelectorAll('a[href^="#"]').forEach(
        function (link) {

            link.addEventListener("click", function (event) {

                const href = link.getAttribute("href");

                if (!href || href === "#") return;

                const target = document.getElementById(
                    href.substring(1)
                );

                if (!target) return;

                event.preventDefault();

                target.scrollIntoView({

                    behavior: reducedMotion.matches
                        ? "auto"
                        : "smooth",

                    block: "start"

                });

                if (window.history.replaceState) {

                    window.history.replaceState(
                        null,
                        "",
                        href
                    );

                }

                closeMenu();

            });

        }
    );



    /* ==============================================
       05. SCROLL REVEAL ANIMATION
    ============================================== */

    const revealElements = document.querySelectorAll(".reveal");


    function revealAll() {

        revealElements.forEach(function (element) {

            element.classList.add("visible");

        });

    }


    if (
        "IntersectionObserver" in window &&
        !reducedMotion.matches
    ) {

        const revealObserver = new IntersectionObserver(

            function (entries, observer) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        observer.unobserve(entry.target);

                    }

                });

            },

            {
                threshold: 0.12,
                rootMargin: "0px 0px -25px 0px"
            }

        );


        revealElements.forEach(function (element) {

            revealObserver.observe(element);

        });

    } else {

        revealAll();

    }



    /* ==============================================
       06. MALAYSIA DIGITAL CLOCK
    ============================================== */

    const malaysiaTime = new Intl.DateTimeFormat(
        "en-GB",
        {
            timeZone: "Asia/Kuala_Lumpur",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: false
        }
    );


    function updateClock() {

        if (!digitalClock) return;

        digitalClock.textContent = malaysiaTime.format(
            new Date()
        );

    }


    updateClock();

    if (digitalClock) {

        setInterval(updateClock, 1000);

    }



    /* ==============================================
       07. AUTOMATIC COPYRIGHT YEAR
    ============================================== */

    if (currentYear) {

        currentYear.textContent = new Intl.DateTimeFormat(
            "en",
            {
                timeZone: "Asia/Kuala_Lumpur",
                year: "numeric"
            }
        ).format(new Date());

    }



    /* ==============================================
       08. BACK TO TOP BUTTON
    ============================================== */

    if (backToTop) {

        backToTop.addEventListener("click", function () {

            window.scrollTo({

                top: 0,

                behavior: reducedMotion.matches
                    ? "auto"
                    : "smooth"

            });

        });

    }



    /* ==============================================
       09. ACTIVE NAVIGATION LINKS
    ============================================== */

    const navItems = document.querySelectorAll(
        ".nav-links a"
    );


    navItems.forEach(function (link) {

        link.addEventListener("click", function () {

            navItems.forEach(function (item) {

                item.classList.remove("active");

                item.removeAttribute("aria-current");

            });

            link.classList.add("active");

            link.setAttribute(
                "aria-current",
                "page"
            );

        });

    });



    /* ==============================================
       10. GALAXY STAR CANVAS
    ============================================== */

    let context = null;

    let stars = [];

    let shootingStars = [];

    let canvasWidth = 0;

    let canvasHeight = 0;

    let animationFrame = null;

    let lastFrame = 0;


    if (canvas) {

        context = canvas.getContext("2d");

    }


    function random(min, max) {

        return Math.random() * (max - min) + min;

    }


    function createStar() {

        return {

            x: Math.random() * canvasWidth,

            y: Math.random() * canvasHeight,

            radius: random(0.5, 1.6),

            brightness: random(0.3, 0.9),

            phase: random(0, Math.PI * 2),

            speed: random(0.0005, 0.0018),

            drift: random(0.02, 0.12),

            color: Math.random() > 0.5
                ? "190,216,255"
                : "255,237,255"

        };

    }



    /* ==============================================
       11. RESIZE STAR CANVAS
    ============================================== */

    function resizeCanvas() {

        if (!canvas || !context) return;

        const ratio = Math.min(
            window.devicePixelRatio || 1,
            2
        );

        canvasWidth = window.innerWidth;

        canvasHeight = window.innerHeight;

        canvas.width = Math.round(canvasWidth * ratio);

        canvas.height = Math.round(canvasHeight * ratio);

        canvas.style.width = canvasWidth + "px";

        canvas.style.height = canvasHeight + "px";


        context.setTransform(
            ratio,
            0,
            0,
            ratio,
            0,
            0
        );


        const totalStars = Math.min(
            180,
            Math.max(
                45,
                Math.floor(
                    canvasWidth * canvasHeight / 8500
                )
            )
        );


        stars = Array.from(
            { length: totalStars },
            createStar
        );

        shootingStars = [];

    }



    /* ==============================================
       12. SHOOTING STAR
    ============================================== */

    function createShootingStar() {

        return {

            x: random(
                canvasWidth * 0.3,
                canvasWidth
            ),

            y: random(
                0,
                canvasHeight * 0.4
            ),

            length: random(50, 140),

            speed: random(5, 9),

            opacity: 1

        };

    }


    function drawShootingStar(star) {

        if (!context) return;

        const gradient = context.createLinearGradient(
            star.x,
            star.y,
            star.x - star.length,
            star.y + star.length * 0.5
        );


        gradient.addColorStop(
            0,
            "rgba(255,255,255,0)"
        );

        gradient.addColorStop(
            1,
            "rgba(205,220,255," + star.opacity + ")"
        );


        context.beginPath();

        context.moveTo(
            star.x,
            star.y
        );

        context.lineTo(
            star.x - star.length,
            star.y + star.length * 0.5
        );

        context.strokeStyle = gradient;

        context.lineWidth = 1.5;

        context.stroke();

    }



    /* ==============================================
       13. ANIMATE STARS
    ============================================== */

    function animateStars(timestamp) {

        if (!context || reducedMotion.matches) {

            animationFrame = null;

            return;

        }


        const delta = Math.min(
            timestamp - (lastFrame || timestamp),
            40
        );

        lastFrame = timestamp;


        context.clearRect(
            0,
            0,
            canvasWidth,
            canvasHeight
        );


        stars.forEach(function (star) {

            star.phase += star.speed * delta;

            const twinkle = (
                Math.sin(star.phase) + 1
            ) / 2;

            const opacity = star.brightness * (
                0.5 + twinkle * 0.6
            );


            context.beginPath();

            context.arc(
                star.x,
                star.y,
                star.radius,
                0,
                Math.PI * 2
            );

            context.fillStyle =
                "rgba(" + star.color + "," + opacity + ")";

            context.fill();


            star.y += star.drift * delta * 0.02;


            if (star.y > canvasHeight) {

                star.y = 0;

                star.x = Math.random() * canvasWidth;

            }

        });



        /* Generate occasional shooting stars */

        if (
            Math.random() < 0.0015 &&
            shootingStars.length < 2
        ) {

            shootingStars.push(
                createShootingStar()
            );

        }


        shootingStars.forEach(function (star) {

            drawShootingStar(star);

            star.x -= star.speed * delta * 0.08;

            star.y += star.speed * delta * 0.045;

            star.opacity -= delta * 0.00065;

        });


        shootingStars = shootingStars.filter(
            function (star) {

                return (
                    star.opacity > 0 &&
                    star.x > -200 &&
                    star.y < canvasHeight + 200
                );

            }
        );


        animationFrame = requestAnimationFrame(
            animateStars
        );

    }



    /* ==============================================
       14. START AND STOP STAR ANIMATION
    ============================================== */

    function startStars() {

        if (
            !context ||
            reducedMotion.matches ||
            document.hidden ||
            animationFrame !== null
        ) {
            return;
        }

        lastFrame = 0;

        animationFrame = requestAnimationFrame(
            animateStars
        );

    }


    function stopStars() {

        if (animationFrame !== null) {

            cancelAnimationFrame(animationFrame);

            animationFrame = null;

        }

    }


    if (context) {

        resizeCanvas();

        startStars();


        let resizeTimer;

        window.addEventListener("resize", function () {

            clearTimeout(resizeTimer);

            resizeTimer = setTimeout(
                resizeCanvas,
                150
            );

        });


        document.addEventListener(
            "visibilitychange",
            function () {

                if (document.hidden) {

                    stopStars();

                } else {

                    startStars();

                }

            }
        );

    }



    /* ==============================================
       15. SATURN MOUSE PARALLAX
    ============================================== */

    let targetX = 0;

    let targetY = 0;

    let currentX = 0;

    let currentY = 0;

    let parallaxFrame = null;


    function animateParallax() {

        currentX += (targetX - currentX) * 0.06;

        currentY += (targetY - currentY) * 0.06;


        if (galaxyScene) {

            galaxyScene.style.translate =
                (currentX * 17) + "px " +
                (currentY * 14) + "px";

        }


        if (decorativeText) {

            decorativeText.style.translate =
                (currentX * -8) + "px " +
                (currentY * -7) + "px";

        }


        const distance =
            Math.abs(targetX - currentX) +
            Math.abs(targetY - currentY);


        if (distance > 0.002) {

            parallaxFrame = requestAnimationFrame(
                animateParallax
            );

        } else {

            parallaxFrame = null;

        }

    }


    if (hero && finePointer.matches) {

        hero.addEventListener("pointermove", function (event) {

            if (reducedMotion.matches) return;

            const rect = hero.getBoundingClientRect();

            targetX = (
                event.clientX - rect.left - rect.width / 2
            ) / (rect.width / 2);

            targetY = (
                event.clientY - rect.top - rect.height / 2
            ) / (rect.height / 2);


            if (parallaxFrame === null) {

                parallaxFrame = requestAnimationFrame(
                    animateParallax
                );

            }

        });


        hero.addEventListener("pointerleave", function () {

            targetX = 0;

            targetY = 0;

            if (parallaxFrame === null) {

                parallaxFrame = requestAnimationFrame(
                    animateParallax
                );

            }

        });

    }



    /* ==============================================
       16. 3D GLASS CARD TILT
    ============================================== */

    const tiltCards = document.querySelectorAll(
        "[data-tilt]"
    );


    tiltCards.forEach(function (card) {

        let tiltFrame = null;

        let rotateX = 0;

        let rotateY = 0;


        card.addEventListener("pointermove", function (event) {

            if (
                !finePointer.matches ||
                reducedMotion.matches
            ) {
                return;
            }


            const rect = card.getBoundingClientRect();

            const x = (
                event.clientX - rect.left
            ) / rect.width;

            const y = (
                event.clientY - rect.top
            ) / rect.height;


            rotateX = (0.5 - y) * 10;

            rotateY = (x - 0.5) * 10;


            card.style.setProperty(
                "--shine-x",
                (x * 100) + "%"
            );

            card.style.setProperty(
                "--shine-y",
                (y * 100) + "%"
            );


            if (tiltFrame !== null) return;


            tiltFrame = requestAnimationFrame(function () {

                card.style.transform =
                    "perspective(1000px) " +
                    "rotateX(" + rotateX + "deg) " +
                    "rotateY(" + rotateY + "deg) " +
                    "translateY(-5px)";

                tiltFrame = null;

            });

        });


        function resetTilt() {

            if (tiltFrame !== null) {

                cancelAnimationFrame(tiltFrame);

                tiltFrame = null;

            }

            card.style.transform = "";

        }


        card.addEventListener("pointerleave", resetTilt);

        card.addEventListener("blur", resetTilt);

    });



    /* ==============================================
       17. MEMORY CARD EFFECT
    ============================================== */

    const memoryCards = document.querySelectorAll(
        ".memory-card, .memory-frame"
    );


    memoryCards.forEach(function (card) {

        card.addEventListener("pointerenter", function () {

            if (!reducedMotion.matches) {

                card.classList.add("memory-hovered");

            }

        });


        card.addEventListener("pointerleave", function () {

            card.classList.remove("memory-hovered");

        });

    });



    /* ==============================================
       18. REDUCED MOTION SUPPORT
    ============================================== */

    function handleMotionChange(event) {

        if (event.matches) {

            stopStars();

            revealAll();


            if (galaxyScene) {

                galaxyScene.style.translate = "";

            }


            if (decorativeText) {

                decorativeText.style.translate = "";

            }


            tiltCards.forEach(function (card) {

                card.style.transform = "";

            });

        } else {

            startStars();

        }

    }


    if (reducedMotion.addEventListener) {

        reducedMotion.addEventListener(
            "change",
            handleMotionChange
        );

    } else if (reducedMotion.addListener) {

        reducedMotion.addListener(
            "handleMotionChange",
            handleMotionChange
        );

    }



    /* ==============================================
       19. INITIALIZATION
    ============================================== */

    console.log(
        "%c✦ SHAZSTELLAR 3.0",
        "color:#dfbaff;font-size:22px;font-weight:bold;"
    );

    console.log(
        "Celestial Glass Universe loaded successfully."
    );

});


/* =====================================================
   SHAZSTELLAR 3.0
   BIODATA INTERACTIVE FUNCTIONS
===================================================== */

document.addEventListener("DOMContentLoaded", function () {

    /* =================================
       01 - BIODATA PHOTO SWITCHER
    ================================= */

    const mainBioImage = document.getElementById(
        "mainBiodataImage"
    );

    const bioThumbnails = document.querySelectorAll(
        ".bio-thumbnail"
    );

    bioThumbnails.forEach(function (thumbnail) {

        thumbnail.addEventListener("click", function () {

            const newImage = this.dataset.bioImage;

            if (!mainBioImage || !newImage) {
                return;
            }

            mainBioImage.style.opacity = "0.3";

            const imageLoader = new Image();

            imageLoader.onload = function () {

                mainBioImage.src = newImage;

                mainBioImage.style.opacity = "1";

            };

            imageLoader.onerror = function () {

                mainBioImage.style.opacity = "1";

                console.error(
                    "Unable to load biodata image:",
                    newImage
                );

            };

            imageLoader.src = newImage;


            // Update active thumbnail

            bioThumbnails.forEach(function (item) {

                item.classList.remove("active");

                item.setAttribute(
                    "aria-pressed",
                    "false"
                );

            });

            this.classList.add("active");

            this.setAttribute(
                "aria-pressed",
                "true"
            );

        });

    });


    /* =================================
       02 - AUTOMATIC AGE CALCULATOR
    ================================= */

    const ageElement = document.getElementById(
        "biodataAge"
    );

    if (ageElement) {

        const birthDate = new Date(
            2006,
            11,
            7
        );

        const today = new Date();

        let age = today.getFullYear() -
                  birthDate.getFullYear();

        const birthdayNotReached =
            today.getMonth() < birthDate.getMonth() ||
            (
                today.getMonth() === birthDate.getMonth() &&
                today.getDate() < birthDate.getDate()
            );

        if (birthdayNotReached) {
            age--;
        }

        ageElement.textContent = age + " Years Old";

    }

});

/* ==========================================
   SHAZSTELLAR - EXPERIENCE PHOTO POPUP
========================================== */

(function () {

    const modal = document.getElementById(
        "experienceGalleryModal"
    );

    if (!modal) return;

    const display = document.getElementById(
        "experienceGalleryDisplay"
    );

    const title = document.getElementById(
        "galleryModalTitle"
    );

    const description = document.getElementById(
        "galleryModalDescription"
    );

    const controls = document.getElementById(
        "experienceGalleryControls"
    );

    const counter = document.getElementById(
        "experiencePhotoCounter"
    );

    const closeButton = document.getElementById(
        "closeExperienceGallery"
    );

    const previousButton = document.getElementById(
        "previousExperiencePhoto"
    );

    const nextButton = document.getElementById(
        "nextExperiencePhoto"
    );


    /* GALLERY INFORMATION */

   


const experienceGalleries = {

    parliament: {
        title: "Parlimen Mahasiswa UiTM Johor",
        description: "My journey as Secretary of the Assembly.",
        photos: [
            {
                src: "images/exp-parliament-01.jpg",
                alt: "Parlimen Mahasiswa UiTM Johor"
            },
            {
                src: "images/leadership-01.jpg",
                alt: "My leadership experience"
            }
        ]
    },

    multimedia: {
        title: "Head of Multimedia Unit",
        description: "My creative and multimedia experiences.",
        photos: [
            {
                src: "images/exp-multimedia-01.jpg",
                alt: "Multimedia unit group photograph"
            }
        ]
    },

class: {
    title: "Class Representative",
    description: "Memories from my university journey.",
    photos: [
        {
            src: "images/exp-class-01.jpg",
            alt: "Class representative photograph"
        }
    ]
},
   
wing: {
    title: "Wing Captain",
    description: "My residential college leadership experiences.",
    photos: [
        {
            src: "images/exp-wing-01.jpg",
            alt: "Wing Captain photograph"
        }
    ]
},

   
treasurer: {
    title: "Treasurer",
    description: "My involvement with Sekretariat Rakan Muda.",
    photos: [
        {
            src: "images/exp-treasurer-01.jpg",
            alt: "Treasurer activity photograph"
        }
    ]
},

    sulam: {
        title: "SULAM Programme 2026",
        description: "My experience as the programme leader.",
        photos: [
            {
                src: "images/exp-sulam-01.jpg",
                alt: "SULAM programme photograph 1"
            },
            {
                src: "images/exp-sulam-02.jpg",
                alt: "SULAM programme photograph 2"
            }
        ]
    },

    
shamawar: {
    title: "Shamawar Internship",
    description: "My internship and Merdeka celebration experience.",
    photos: [
        {
            src: "images/exp-shamawar-01.jpg",
            alt: "Shamawar internship photograph 1"
        },
        {
            src: "images/exp-shamawar-02.jpg",
            alt: "Shamawar internship photograph 2"
        },
        {
            src: "images/exp-shamawar-03.jpg",
            alt: "Shamawar internship photograph 3"
        }
    ]
},


    eco: {
        title: "Eco World Development Group Berhad",
        description: "My experience as an Event Crew and Promoter.",
        photos: [
            {
                src: "images/exp-ecoworld-01.jpg",
                alt: "Eco World work photograph 1"
            },
            {
                src: "images/exp-ecoworld-02.jpg",
                alt: "Eco World work photograph 2"
            }
        ]
    },

    music: {
        title: "Music Education Centre",
        description: "My experience in sales, promotion and customer service.",
        photos: [
            {
                src: "images/exp-music-01.jpg",
                alt: "Music Education Centre work photograph"
            }
        ]
    },

    inari: {
        title: "Inari Sushi & Boss Dimsum",
        description: "My experience as a Service Crew and Cashier.",
        photos: [
            {
                src: "images/exp-inari-01.jpg",
                alt: "Inari Sushi work photograph 1"
            },
            {
                src: "images/exp-inari-02.jpg",
                alt: "Inari Sushi work photograph 2"
            }
        ]
    },

    insurance: {
        title: "Insurance Agency",
        description: "My part-time administrative experience.",
        photos: [
            {
                src: "images/exp-insurance-01.jpg",
                alt: "Insurance agency photograph 1"
            },
            {
                src: "images/exp-insurance-02.jpg",
                alt: "Insurance agency photograph 2"
            }
        ]
    },

    
hariraya: {
    title: "Hari Raya Celebration",
    description: "My experience as Assistant Programme Director.",
    photos: [
        {
            src: "images/exp-hariraya-01.jpg",
            alt: "Hari Raya Celebration programme photograph"
        }
    ]
},


   youth: {
    title: "Youth Leadership Programme",
    description: "My three-day, two-night leadership experience at Gunung Pulai.",
    photos: [
        {
            src: "images/exp-youth-01.jpg",
            alt: "Youth Leadership Programme photograph 1"
        },
        {
            src: "images/exp-youth-02.jpg",
            alt: "Youth Leadership Programme photograph 2"
        }
    ]
}

};


    let currentPhotos = [];
    let currentIndex = 0;
    let previousFocus = null;


    /* DISPLAY EMPTY MESSAGE */

    function showEmptyMessage() {

        display.innerHTML = `
            <div class="experience-gallery-empty">
                <div class="gallery-empty-icon">✧</div>
                <h3>Memories Coming Soon</h3>
                <p>
                    My photographs for this experience
                    will be added here soon.
                </p>
            </div>
        `;

        controls.hidden = true;

    }


    /* DISPLAY CURRENT PHOTO */

    function showPhoto() {

        if (!currentPhotos.length) {
            showEmptyMessage();
            return;
        }

        const photo = currentPhotos[currentIndex];

        const image = document.createElement("img");

        image.src = photo.src;
        image.alt = photo.alt || "Experience memory";

        display.replaceChildren(image);

        counter.textContent =
            String(currentIndex + 1).padStart(2, "0") +
            " / " +
            String(currentPhotos.length).padStart(2, "0");

        controls.hidden = currentPhotos.length < 2;

    }


    /* OPEN GALLERY */

    function openGallery(galleryName) {

        const gallery = experienceGalleries[galleryName];

        if (!gallery) return;

        previousFocus = document.activeElement;

        title.textContent = gallery.title;
        description.textContent = gallery.description;

        currentPhotos = gallery.photos;
        currentIndex = 0;

        showPhoto();

        modal.classList.add("is-open");
        modal.setAttribute("aria-hidden", "false");

        document.body.style.overflow = "hidden";

        closeButton.focus();

    }


    /* CLOSE GALLERY */

    function closeGallery() {

        modal.classList.remove("is-open");
        modal.setAttribute("aria-hidden", "true");

        document.body.style.overflow = "";

        if (previousFocus) {
            previousFocus.focus();
        }

    }


    /* PREVIOUS PHOTO */

    function previousPhoto() {

        if (currentPhotos.length < 2) return;

        currentIndex =
            (currentIndex - 1 + currentPhotos.length) %
            currentPhotos.length;

        showPhoto();

    }


    /* NEXT PHOTO */

    function nextPhoto() {

        if (currentPhotos.length < 2) return;

        currentIndex =
            (currentIndex + 1) % currentPhotos.length;

        showPhoto();

    }


    /* OPEN BUTTONS */

    document.addEventListener("click", function (event) {

        const button = event.target.closest("[data-gallery]");

        if (button) {

            openGallery(button.dataset.gallery);

        }

        if (event.target.closest("[data-close-gallery]")) {

            closeGallery();

        }

    });


    /* BUTTON EVENTS */

    closeButton.addEventListener("click", closeGallery);

    previousButton.addEventListener("click", previousPhoto);

    nextButton.addEventListener("click", nextPhoto);


    /* KEYBOARD CONTROLS */

    document.addEventListener("keydown", function (event) {

        if (!modal.classList.contains("is-open")) return;

        if (event.key === "Escape") {
            closeGallery();
        }

        if (event.key === "ArrowLeft") {
            previousPhoto();
        }

        if (event.key === "ArrowRight") {
            nextPhoto();
        }

    });


})();

/* ==========================================
   EDUCATION - FLIP CARD INTERACTION
========================================== */

document.addEventListener("click", function (event) {

    const card = event.target.closest(".education-flip-card");

    if (!card) return;

    const isFlipped = card.classList.toggle("is-flipped");

    card.setAttribute(
        "aria-pressed",
        isFlipped ? "true" : "false"
    );

});
document.addEventListener("click", function (event) {

    const card = event.target.closest(".education-flip-card");

    if (!card) return;

    const isFlipped = card.classList.toggle("is-flipped");

    card.setAttribute(
        "aria-pressed",
        isFlipped ? "true" : "false"
    );

});

/* ==========================================
   FRIENDSHIP CONSTELLATION INTERACTION
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    const modal = document.getElementById("friendshipModal");

    if (!modal) return;

    const modalTitle = document.getElementById(
        "friendshipModalTitle"
    );

    const modalDescription = document.getElementById(
        "friendshipModalDescription"
    );

    const modalPhotos = document.getElementById(
        "friendshipModalPhotos"
    );

    const closeButton = document.getElementById(
        "closeFriendshipModal"
    );

    
const friendshipGroups = {

    live: {
        title: "Live Laugh Love",
        description: "A group filled with laughter, warmth and memories that make life brighter.",
        photo: "images/friends-live.jpg",
        alt: "Live Laugh Love friendship group"
    },

    crio: {
        title: "Crio baby",
        description: "A little chaotic, a little loud, but full of unforgettable moments.",
        photo: "images/friends-crio.jpg",
        alt: "Crio baby friendship group"
    },

    winxies: {
        title: "Winxies",
        description: "A friendship that brings fun, comfort and a little magic into my life.",
        photo: "images/friends-winxies.jpg",
        alt: "Winxies friendship group"
    },

    diplominion: {
        title: "Diplominion",
        description: "A special chapter of friendship filled with shared experiences and memories.",
        photo: "images/friends-diplominion.jpg",
        alt: "Diplominion friendship group"
    }

};



  
function openFriendshipModal(groupKey) {

    const group = friendshipGroups[groupKey];

    if (!group) return;

    modalTitle.textContent = group.title;
    modalDescription.textContent = group.description;

    modalPhotos.replaceChildren();

    const image = document.createElement("img");

    image.src = group.photo;
    image.alt = group.alt;

    image.className = "friendship-gallery-image";

    image.onerror = function () {
        modalPhotos.innerHTML = `
            <div class="friendship-empty-state">
                <span>✦</span>
                <h3>Photo Could Not Be Loaded</h3>
                <p>Please check the image filename.</p>
            </div>
        `;
    };

    modalPhotos.appendChild(image);

    modal.classList.add("active");
    modal.setAttribute("aria-hidden", "false");

    document.body.classList.add("friendship-modal-open");

    closeButton.focus();

}



    function closeFriendshipModal() {

        modal.classList.remove("active");

        modal.setAttribute("aria-hidden", "true");

        document.body.classList.remove("friendship-modal-open");

    }


    document.addEventListener("click", function(event) {

        const button = event.target.closest(
            "[data-friend-group]"
        );

        if (button) {

            openFriendshipModal(
                button.dataset.friendGroup
            );

            return;

        }

        if (
            event.target === modal ||
            event.target.hasAttribute("data-close-friendship") ||
            event.target.closest("#closeFriendshipModal")
        ) {

            closeFriendshipModal();

        }

    });


    document.addEventListener("keydown", function(event) {

        if (
            event.key === "Escape" &&
            modal.classList.contains("active")
        ) {

            closeFriendshipModal();

        }

    });

});

/* SIBLINGS PHOTO POPUP */

document.addEventListener("DOMContentLoaded", function () {

    const openButton = document.getElementById("showSiblingPhotos");
    const modal = document.getElementById("siblingsPhotoModal");
    const closeButton = document.getElementById("closeSiblingPhotos");
    const outside = document.getElementById("closeSiblingPhotosOutside");

    if (!openButton || !modal) return;

    function openModal() {
        modal.classList.add("active");
        document.body.style.overflow = "hidden";
    }

    function closeModal() {
        modal.classList.remove("active");
        document.body.style.overflow = "";
    }

    openButton.addEventListener("click", openModal);
    closeButton.addEventListener("click", closeModal);
    outside.addEventListener("click", closeModal);

    document.addEventListener("keydown", function(event) {
        if (event.key === "Escape") {
            closeModal();
        }
    });

});


/* ==========================================
   FAMILY MUSIC PLAYER - AUTOPLAY ATTEMPT
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    const music = document.getElementById("familyBackgroundMusic");
    const button = document.getElementById("familyMusicButton");

    if (!music || !button) return;

    const buttonText = button.querySelector(".music-button-text");

    function updatePlayingState() {

        button.classList.add("playing");
        button.setAttribute("aria-pressed", "true");
        button.setAttribute("aria-label", "Pause music");

        buttonText.textContent = "Playing Our Melody";

    }

    function updatePausedState() {

        button.classList.remove("playing");
        button.setAttribute("aria-pressed", "false");
        button.setAttribute("aria-label", "Play music");

        buttonText.textContent = "Play Our Little Melody";

    }

    /* TRY AUTOPLAY */

    music.volume = 0.35;

    music.play()
        .then(function () {
            updatePlayingState();
        })
        .catch(function () {
            updatePausedState();
        });


    /* PLAY / PAUSE BUTTON */

    button.addEventListener("click", async function () {

        if (music.paused) {

            try {
                await music.play();
                updatePlayingState();
            } catch (error) {
                buttonText.textContent = "Unable to Play Music";
            }

        } else {

            music.pause();
            updatePausedState();

        }

    });

    music.addEventListener("pause", updatePausedState);
    music.addEventListener("play", updatePlayingState);

});

/* ==================================================
   SHAZSTELLAR - MAGICAL MEMORY BOOK INTERACTION
================================================== */

document.addEventListener("DOMContentLoaded", function () {

    const book = document.getElementById("magicalBook");

    const openButton = document.getElementById("openMemoryBook");

    const content = document.getElementById("memoryBookContent");

    const closeButton = document.getElementById("closeMemoryBook");

    const chapterButtons = document.querySelectorAll(
        ".memory-chapter"
    );

    const chapterTitle = document.getElementById("chapterTitle");
    const chapterDescription = document.getElementById("chapterDescription");
    const chapterNumber = document.getElementById("chapterNumber");
    const chapterLabel = document.getElementById("chapterLabel");

    const photoGrid = document.getElementById("memoryPhotoGrid");

    const pageCount = document.getElementById("memoryPageCount");

    const previousButton = document.getElementById("previousChapter");
    const nextButton = document.getElementById("nextChapter");

    const lightbox = document.getElementById("memoryLightbox");
    const lightboxImage = document.getElementById("memoryLightboxImage");
    const lightboxCaption = document.getElementById("memoryLightboxCaption");

    const lightboxClose = document.getElementById("memoryLightboxClose");
    const lightboxOverlay = document.getElementById("closeMemoryLightbox");


    if (!book || !openButton || !content) return;


    /* CHAPTER INFORMATION */

    const chapters = [

        {
            title: "The Beginning",
            label: "CHILDHOOD MEMORIES",
            description:
                "Every story has a beginning. These are the little moments that started my journey.",
            photos: []
        },

        {
            title: "My People",
            label: "FAMILY & FRIENDSHIP",
            description:
                "The people who made my journey meaningful. Some are family by blood, others by heart.",
            photos: []
        },

        {
            title: "Campus Chronicles",
            label: "UNIVERSITY LIFE",
            description:
                "A collection of campus memories, activities, experiences and little achievements.",
            photos: []
        },

        {
            title: "Little Adventures",
            label: "PLACES & EXPERIENCES",
            description:
                "Little adventures, new places and moments that made life more interesting.",
            photos: []
        },

        {
            title: "My Little Obsessions",
            label: "MY INTERESTS",
            description:
                "The hobbies, interests and little things that make me who I am.",
            photos: []
        },

        {
            title: "Unforgettable Moments",
            label: "SPECIAL MEMORIES",
            description:
                "Some moments deserve to stay forever. This chapter keeps them close.",
            photos: []
        }

    ];


    let currentChapter = 0;


    /* OPEN BOOK */

    openButton.addEventListener("click", function () {

        book.classList.add("book-open");

        openButton.textContent = "The Book Is Open ✦";

        openButton.disabled = true;

        setTimeout(function () {

            content.style.display = "block";

            requestAnimationFrame(function () {
                content.classList.add("book-content-visible");
            });

            renderChapter(0);

            content.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }, 700);

    });


    /* RENDER CHAPTER */

    function renderChapter(index) {

        if (index < 0 || index >= chapters.length) return;

        currentChapter = index;

        const chapter = chapters[index];

        chapterTitle.textContent = chapter.title;

        chapterDescription.textContent = chapter.description;

        chapterNumber.textContent = String(index + 1).padStart(2, "0");

        chapterLabel.textContent = chapter.label;

        pageCount.textContent =
            String(index + 1).padStart(2, "0") +
            " / " +
            String(chapters.length).padStart(2, "0");


        chapterButtons.forEach(function (button) {

            const isActive =
                Number(button.dataset.chapter) === index;

            button.classList.toggle("active", isActive);

            button.setAttribute(
                "aria-pressed",
                isActive ? "true" : "false"
            );

        });


        previousButton.disabled = index === 0;

        nextButton.disabled = index === chapters.length - 1;


        photoGrid.innerHTML = "";


        if (!chapter.photos.length) {

            photoGrid.innerHTML = `
                <div class="memory-photo-placeholder">
                    <span>✦</span>
                    <p>Memories will be added here</p>
                </div>
            `;

        } else {

            chapter.photos.forEach(function (photo) {

                const figure = document.createElement("figure");

                figure.className = "memory-photo-item";

                const image = document.createElement("img");

                image.src = photo.src;
                image.alt = photo.caption;

                image.loading = "lazy";

                const caption = document.createElement("figcaption");

                caption.textContent = photo.caption;

                figure.appendChild(image);
                figure.appendChild(caption);

                figure.addEventListener("click", function () {

                    openLightbox(photo.src, photo.caption);

                });

                photoGrid.appendChild(figure);

            });

        }

    }


    /* SELECT CHAPTER */

    chapterButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            renderChapter(Number(button.dataset.chapter));

        });

    });


    /* NEXT AND PREVIOUS */

    previousButton.addEventListener("click", function () {

        renderChapter(currentChapter - 1);

    });

    nextButton.addEventListener("click", function () {

        renderChapter(currentChapter + 1);

    });


    /* CLOSE BOOK */

    closeButton.addEventListener("click", function () {

        content.classList.remove("book-content-visible");

        book.classList.remove("book-open");

        openButton.disabled = false;

        openButton.innerHTML =
            "<span>Open My Memories</span><span>✧</span>";

        setTimeout(function () {

            content.style.display = "none";

            document.querySelector(".memory-book-hero").scrollIntoView({
                behavior: "smooth"
            });

        }, 400);

    });


    /* PHOTO LIGHTBOX */

    function openLightbox(src, caption) {

        lightboxImage.src = src;

        lightboxCaption.textContent = caption;

        lightbox.classList.add("active");

        lightbox.setAttribute("aria-hidden", "false");

        document.body.style.overflow = "hidden";

    }


    function closeLightbox() {

        lightbox.classList.remove("active");

        lightbox.setAttribute("aria-hidden", "true");

        lightboxImage.src = "";

        document.body.style.overflow = "";

    }


    lightboxClose.addEventListener("click", closeLightbox);

    lightboxOverlay.addEventListener("click", closeLightbox);


    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {

            closeLightbox();

        }

    });

});

/* ==========================================
   SHAZSTELLAR - BILINGUAL LANGUAGE SYSTEM
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    const languageButtons = document.querySelectorAll(
        ".language-option"
    );

    if (!languageButtons.length) return;

    let currentLanguage =
        localStorage.getItem("shazstellar-language") || "en";


    /* TRANSLATION DICTIONARY */

    const translations = {

        en: {
            home: "Home",
            biodata: "Biodata",
            experience: "Experience",
            education: "Education",
            family: "Family",
            gallery: "Gallery",
            contact: "Contact Me"
        },

        bm: {
            home: "Utama",
            biodata: "Biodata",
            experience: "Pengalaman",
            education: "Pendidikan",
            family: "Keluarga",
            gallery: "Galeri",
            contact: "Hubungi Saya"
        }

    };


    /* APPLY LANGUAGE */

    function applyLanguage(language) {

        currentLanguage = language;

        localStorage.setItem(
            "shazstellar-language",
            language
        );

        document.documentElement.lang = language;

        document.querySelectorAll("[data-i18n]").forEach(function(element) {

            const key = element.dataset.i18n;

            if (
                translations[language] &&
                translations[language][key]
            ) {
                element.textContent = translations[language][key];
            }

        });


        /* UPDATE ACTIVE BUTTON */

        languageButtons.forEach(function(button) {

            const active =
                button.dataset.language === language;

            button.classList.toggle("active", active);

            button.setAttribute(
                "aria-pressed",
                active ? "true" : "false"
            );

        });

    }


    /* BUTTON EVENTS */

    languageButtons.forEach(function(button) {

        button.addEventListener("click", function() {

            applyLanguage(button.dataset.language);

        });

    });


    /* LOAD SAVED LANGUAGE */

    applyLanguage(currentLanguage);

});

