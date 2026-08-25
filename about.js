

document.addEventListener("DOMContentLoaded", () => {

    if (
        typeof gsap === "undefined"
    ) {
        return;
    }



    const aboutHeroTimeline =
        gsap.timeline();


    aboutHeroTimeline

        .from(
            ".about-hero-label",
            {
                y: 25,
                opacity: 0,
                duration: 0.55,
                ease: "power3.out"
            }
        )

        .from(
            ".about-hero-content h1",
            {
                y: 50,
                opacity: 0,
                duration: 0.8,
                ease: "power3.out"
            },
            "-=0.25"
        )

        .from(
            ".about-breadcrumb",
            {
                y: 25,
                opacity: 0,
                duration: 0.55,
                ease: "power3.out"
            },
            "-=0.4"
        )

        .from(
            ".about-image-circle",
            {
                scale: 0.65,
                opacity: 0,
                duration: 0.9,
                ease: "power3.out"
            },
            "-=0.7"
        )

        .from(
            ".about-doctor-image",
            {
                y: 90,
                opacity: 0,
                duration: 0.9,
                ease: "power3.out"
            },
            "-=0.55"
        )

        .from(
            ".about-floating-heart",
            {
                scale: 0,
                opacity: 0,
                duration: 0.55,
                ease: "back.out(1.8)"
            },
            "-=0.45"
        )

        .from(
            ".about-floating-stethoscope",
            {
                scale: 0,
                opacity: 0,
                duration: 0.55,
                ease: "back.out(1.8)"
            },
            "-=0.35"
        );



    gsap.to(
        ".about-doctor-image",
        {
            y: -7,

            duration: 3.5,

            repeat: -1,

            yoyo: true,

            ease: "sine.inOut"
        }
    );



    gsap.to(
        ".about-floating-heart",
        {
            y: -10,

            rotation: 5,

            duration: 2.5,

            repeat: -1,

            yoyo: true,

            ease: "sine.inOut"
        }
    );


  
    gsap.to(
        ".about-floating-stethoscope",
        {
            y: 8,

            rotation: -5,

            duration: 3,

            repeat: -1,

            yoyo: true,

            ease: "sine.inOut"
        }
    );


    gsap.to(
        ".about-hero-plus",
        {
            rotation: 90,

            scale: 1.1,

            duration: 3,

            repeat: -1,

            yoyo: true,

            ease: "sine.inOut"
        }
    );


 

    gsap.to(
        ".about-image-ring",
        {
            rotation: 360,

            duration: 30,

            repeat: -1,

            ease: "none"
        }
    );



    if (
        typeof ScrollTrigger !== "undefined"
    ) {

        gsap.registerPlugin(
            ScrollTrigger
        );


        gsap.from(
            ".about-wave-line",
            {
                strokeDasharray:
                    1800,

                strokeDashoffset:
                    1800,

                duration:
                    2.2,

                ease:
                    "power2.inOut",

                scrollTrigger: {

                    trigger:
                        ".about-page-hero",

                    start:
                        "top 80%",

                    toggleActions:
                        "play none none reverse"

                }

            }
        );

    }

});


document.addEventListener("DOMContentLoaded", () => {

    if (
        typeof gsap === "undefined"
    ) {
        return;
    }


    if (
        typeof ScrollTrigger !== "undefined"
    ) {

        gsap.registerPlugin(
            ScrollTrigger
        );



        const aboutWhoTimeline =
            gsap.timeline({

                scrollTrigger: {

                    trigger:
                        ".about-who-section",

                    start:
                        "top 72%",

                    toggleActions:
                        "play none none reverse"

                }

            });


        aboutWhoTimeline

            .from(
                ".about-who-main-circle",
                {
                    scale:
                        0.65,

                    opacity:
                        0,

                    duration:
                        0.8,

                    ease:
                        "power3.out"
                }
            )

            .from(
                ".about-who-image",
                {
                    y:
                        70,

                    opacity:
                        0,

                    duration:
                        0.8,

                    ease:
                        "power3.out"
                },
                "-=0.5"
            )

            .from(
                ".about-experience-card",
                {
                    x:
                        -40,

                    opacity:
                        0,

                    duration:
                        0.6,

                    ease:
                        "back.out(1.4)"
                },
                "-=0.4"
            )

            .from(
                ".about-who-floating",
                {
                    scale:
                        0,

                    opacity:
                        0,

                    duration:
                        0.5,

                    stagger:
                        0.15,

                    ease:
                        "back.out(1.8)"
                },
                "-=0.4"
            );




        gsap.from(
            ".about-section-badge",
            {
                y:
                    25,

                opacity:
                    0,

                duration:
                    0.5,

                scrollTrigger: {

                    trigger:
                        ".about-who-content",

                    start:
                        "top 78%"

                }

            }
        );


        gsap.from(
            ".about-who-content h2",
            {
                y:
                    40,

                opacity:
                    0,

                duration:
                    0.7,

                ease:
                    "power3.out",

                scrollTrigger: {

                    trigger:
                        ".about-who-content",

                    start:
                        "top 75%"

                }

            }
        );


        gsap.from(
            ".about-who-intro, .about-who-description",
            {
                y:
                    25,

                opacity:
                    0,

                duration:
                    0.55,

                stagger:
                    0.12,

                scrollTrigger: {

                    trigger:
                        ".about-who-content",

                    start:
                        "top 70%"

                }

            }
        );



        gsap.from(
            ".about-who-feature",
            {
                x:
                    35,

                opacity:
                    0,

                duration:
                    0.55,

                stagger:
                    0.15,

                ease:
                    "power2.out",

                scrollTrigger: {

                    trigger:
                        ".about-who-features",

                    start:
                        "top 82%"

                }

            }
        );


        gsap.from(
            ".about-who-actions",
            {
                y:
                    20,

                opacity:
                    0,

                duration:
                    0.5,

                scrollTrigger: {

                    trigger:
                        ".about-who-actions",

                    start:
                        "top 90%"

                }

            }
        );

    }




    gsap.to(
        ".about-who-image",
        {
            y:
                -7,

            duration:
                3.2,

            repeat:
                -1,

            yoyo:
                true,

            ease:
                "sine.inOut"
        }
    );




    gsap.to(
        ".about-who-top",
        {
            y:
                -9,

            rotation:
                5,

            duration:
                2.4,

            repeat:
                -1,

            yoyo:
                true,

            ease:
                "sine.inOut"
        }
    );


    gsap.to(
        ".about-who-bottom",
        {
            y:
                8,

            rotation:
                -5,

            duration:
                2.8,

            repeat:
                -1,

            yoyo:
                true,

            ease:
                "sine.inOut"
        }
    );

});

document.addEventListener("DOMContentLoaded", () => {

    if (typeof gsap === "undefined") {
        return;
    }

    if (typeof ScrollTrigger !== "undefined") {

        gsap.registerPlugin(ScrollTrigger);


   
        gsap.from(
            ".about-impact-heading",
            {
                y: 45,
                opacity: 0,
                duration: 0.8,
                ease: "power3.out",

                scrollTrigger: {
                    trigger: ".about-impact-section",
                    start: "top 75%"
                }
            }
        );



        gsap.from(
            ".about-impact-card",
            {
                y: 60,
                opacity: 0,
                scale: 0.96,
                duration: 0.7,
                stagger: 0.15,
                ease: "power3.out",

                scrollTrigger: {
                    trigger: ".about-impact-grid",
                    start: "top 80%"
                }
            }
        );



        document
            .querySelectorAll(".counter")
            .forEach(counter => {

                const target =
                    Number(
                        counter.dataset.target
                    );

                const counterObject = {
                    value: 0
                };


                gsap.to(
                    counterObject,
                    {
                        value: target,

                        duration: 2.2,

                        ease: "power2.out",

                        scrollTrigger: {
                            trigger:
                                counter,

                            start:
                                "top 85%",

                            once:
                                true
                        },

                        onUpdate: () => {

                            counter.textContent =
                                Math.floor(
                                    counterObject.value
                                ).toLocaleString();

                        }
                    }
                );

            });



        gsap.to(
            ".impact-progress span",
            {
                width: "85%",

                duration: 1.5,

                stagger: 0.2,

                ease: "power2.out",

                scrollTrigger: {
                    trigger:
                        ".about-impact-grid",

                    start:
                        "top 80%"

                }
            }
        );



        gsap.from(
            ".about-impact-trust",
            {
                y: 30,

                opacity: 0,

                duration: 0.7,

                ease:
                    "power3.out",

                scrollTrigger: {
                    trigger:
                        ".about-impact-trust",

                    start:
                        "top 88%"
                }

            }
        );

    }


 

    gsap.to(
        ".impact-icon",
        {
            y: -4,

            duration: 2,

            repeat: -1,

            yoyo: true,

            stagger: 0.15,

            ease: "sine.inOut"
        }
    );

});
/* =========================================================
   MISSION & VISION GSAP
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    if (typeof gsap === "undefined") {
        return;
    }

    if (typeof ScrollTrigger !== "undefined") {

        gsap.registerPlugin(ScrollTrigger);


        /* ================================================
           CONTENT REVEAL
        ================================================ */

        gsap.from(
            ".about-mission-content",
            {
                x: -60,
                opacity: 0,
                duration: 0.9,
                ease: "power3.out",

                scrollTrigger: {
                    trigger:
                        ".about-mission-section",

                    start:
                        "top 75%"
                }
            }
        );


        /* ================================================
           MISSION CARDS
        ================================================ */

        gsap.from(
            ".about-mission-item",
            {
                x: -35,
                opacity: 0,
                duration: 0.6,
                stagger: 0.18,
                ease: "power3.out",

                scrollTrigger: {
                    trigger:
                        ".about-mission-items",

                    start:
                        "top 80%"
                }
            }
        );


        /* ================================================
           HEART REVEAL
        ================================================ */

        gsap.from(
            ".mission-heart",
            {
                scale: 0,
                rotation: -25,
                opacity: 0,
                duration: 1,
                ease: "back.out(1.7)",

                scrollTrigger: {
                    trigger:
                        ".about-mission-visual",

                    start:
                        "top 80%"
                }
            }
        );


        /* ================================================
           FLOATING CARDS
        ================================================ */

        gsap.from(
            ".mission-floating",
            {
                scale: 0,
                opacity: 0,
                duration: 0.6,
                stagger: 0.2,
                ease: "back.out(1.8)",

                scrollTrigger: {
                    trigger:
                        ".about-mission-visual",

                    start:
                        "top 75%"
                }
            }
        );

    }


    /* ================================================
       HEART REALISTIC PULSE
    ================================================ */

    gsap.to(
        ".mission-heart",
        {
            scale: 1.045,

            duration: 0.75,

            repeat: -1,

            yoyo: true,

            ease: "sine.inOut"
        }
    );


    /* ================================================
       ORBIT ROTATION
    ================================================ */

    gsap.to(
        ".mission-orbit-one",
        {
            rotation: 360,

            duration: 25,

            repeat: -1,

            ease: "none"
        }
    );


    gsap.to(
        ".mission-orbit-two",
        {
            rotation: -360,

            duration: 18,

            repeat: -1,

            ease: "none"
        }
    );


    /* ================================================
       FLOATING BADGES
    ================================================ */

    gsap.to(
        ".mission-floating-one",
        {
            y: -9,

            duration: 2.4,

            repeat: -1,

            yoyo: true,

            ease: "sine.inOut"
        }
    );


    gsap.to(
        ".mission-floating-two",
        {
            y: 8,

            duration: 2.8,

            repeat: -1,

            yoyo: true,

            ease: "sine.inOut"
        }
    );


    gsap.to(
        ".mission-floating-three",
        {
            y: -7,

            duration: 3,

            repeat: -1,

            yoyo: true,

            ease: "sine.inOut"
        }
    );

});
/* =========================================================
   ABOUT TESTIMONIAL SLIDER
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    const track =
        document.querySelector(
            ".about-testimonial-track"
        );

    const cards =
        document.querySelectorAll(
            ".about-testimonial-card"
        );

    const prevBtn =
        document.querySelector(
            ".testimonial-prev"
        );

    const nextBtn =
        document.querySelector(
            ".testimonial-next"
        );

    const dots =
        document.querySelectorAll(
            ".testimonial-dot"
        );


    if (
        !track ||
        !cards.length ||
        !prevBtn ||
        !nextBtn
    ) {
        return;
    }


    let currentIndex = 0;

    let autoPlay;


    /* =====================================================
       GET CARDS PER VIEW
    ===================================================== */

    function getCardsPerView() {

        if (window.innerWidth <= 767) {

            return 1;

        }

        if (window.innerWidth <= 991) {

            return 2;

        }

        return 3;

    }


    /* =====================================================
       UPDATE SLIDER
    ===================================================== */

    function updateSlider() {

        const cardsPerView =
            getCardsPerView();

        const maxIndex =
            Math.max(
                0,
                cards.length - cardsPerView
            );


        if (
            currentIndex > maxIndex
        ) {

            currentIndex =
                maxIndex;

        }


        const cardWidth =
            cards[0].offsetWidth;

        const gap =
            parseFloat(
                getComputedStyle(track).gap
            ) || 0;


        const moveAmount =
            (cardWidth + gap) *
            currentIndex;


        track.style.transform =
            `translateX(-${moveAmount}px)`;


        /* Update dots */

        dots.forEach(
            (dot, index) => {

                dot.classList.toggle(
                    "active",
                    index === currentIndex
                );

            }
        );

    }


    /* =====================================================
       NEXT
    ===================================================== */

    function nextSlide() {

        const cardsPerView =
            getCardsPerView();

        const maxIndex =
            Math.max(
                0,
                cards.length - cardsPerView
            );


        if (
            currentIndex >= maxIndex
        ) {

            currentIndex = 0;

        } else {

            currentIndex++;

        }


        updateSlider();

    }


    /* =====================================================
       PREVIOUS
    ===================================================== */

    function previousSlide() {

        const cardsPerView =
            getCardsPerView();

        const maxIndex =
            Math.max(
                0,
                cards.length - cardsPerView
            );


        if (
            currentIndex <= 0
        ) {

            currentIndex = maxIndex;

        } else {

            currentIndex--;

        }


        updateSlider();

    }


    /* =====================================================
       BUTTON EVENTS
    ===================================================== */

    nextBtn.addEventListener(
        "click",
        () => {

            nextSlide();

            restartAutoPlay();

        }
    );


    prevBtn.addEventListener(
        "click",
        () => {

            previousSlide();

            restartAutoPlay();

        }
    );


    /* =====================================================
       DOT EVENTS
    ===================================================== */

    dots.forEach(
        (dot, index) => {

            dot.addEventListener(
                "click",
                () => {

                    const cardsPerView =
                        getCardsPerView();

                    const maxIndex =
                        Math.max(
                            0,
                            cards.length -
                            cardsPerView
                        );


                    currentIndex =
                        Math.min(
                            index,
                            maxIndex
                        );


                    updateSlider();

                    restartAutoPlay();

                }
            );

        }
    );


    /* =====================================================
       AUTO PLAY
    ===================================================== */

    function startAutoPlay() {

        autoPlay =
            setInterval(
                nextSlide,
                5000
            );

    }


    function stopAutoPlay() {

        clearInterval(
            autoPlay
        );

    }


    function restartAutoPlay() {

        stopAutoPlay();

        startAutoPlay();

    }


    /* =====================================================
       PAUSE WHEN HOVERING
    ===================================================== */

    const slider =
        document.querySelector(
            ".about-testimonial-slider"
        );


    slider.addEventListener(
        "mouseenter",
        stopAutoPlay
    );


    slider.addEventListener(
        "mouseleave",
        startAutoPlay
    );


    /* =====================================================
       RESPONSIVE
    ===================================================== */

    window.addEventListener(
        "resize",
        updateSlider
    );


    /* =====================================================
       INITIALIZE
    ===================================================== */

    updateSlider();

    startAutoPlay();


    /* =====================================================
       GSAP ANIMATION
    ===================================================== */

    if (
        typeof gsap !== "undefined" &&
        typeof ScrollTrigger !== "undefined"
    ) {

        gsap.registerPlugin(
            ScrollTrigger
        );


        gsap.from(
            ".about-testimonials-heading",
            {
                y: 45,
                opacity: 0,
                duration: 0.8,
                ease: "power3.out",

                scrollTrigger: {
                    trigger:
                        ".about-testimonials-section",

                    start:
                        "top 75%"
                }
            }
        );


        gsap.from(
            ".about-testimonial-card",
            {
                y: 55,
                opacity: 0,
                scale: 0.96,
                duration: 0.7,
                stagger: 0.15,
                ease: "power3.out",

                scrollTrigger: {
                    trigger:
                        ".about-testimonial-slider",

                    start:
                        "top 80%"
                }
            }
        );


        gsap.from(
            ".about-testimonial-controls",
            {
                y: 20,
                opacity: 0,
                duration: 0.5,

                scrollTrigger: {
                    trigger:
                        ".about-testimonial-controls",

                    start:
                        "top 90%"
                }
            }
        );

    }

});


document.addEventListener("DOMContentLoaded", () => {

    if (typeof gsap === "undefined") {
        return;
    }




    if (typeof ScrollTrigger !== "undefined") {

        gsap.registerPlugin(
            ScrollTrigger
        );



        gsap.from(
            ".cardiac-cta-content",
            {
                x: -70,
                opacity: 0,
                duration: 1,
                ease: "power3.out",

                scrollTrigger: {
                    trigger:
                        ".cardiac-appointment-cta",

                    start:
                        "top 75%"
                }
            }
        );


        gsap.from(
            ".cardiac-cta-visual",
            {
                x: 70,
                opacity: 0,
                scale: 0.9,
                duration: 1,
                ease: "power3.out",

                scrollTrigger: {
                    trigger:
                        ".cardiac-appointment-cta",

                    start:
                        "top 75%"
                }
            }
        );



        gsap.from(
            ".cta-actions",
            {
                y: 25,
                opacity: 0,
                duration: 0.6,
                delay: 0.3,
                ease: "power3.out",

                scrollTrigger: {
                    trigger:
                        ".cardiac-cta-content",

                    start:
                        "top 80%"
                }
            }
        );

    }



    gsap.to(
        ".cta-heart",
        {
            scale: 1.06,

            duration: 0.7,

            repeat: -1,

            yoyo: true,

            ease: "sine.inOut"
        }
    );



    gsap.to(
        ".ring-one",
        {
            rotation: 360,

            duration: 24,

            repeat: -1,

            ease: "none"
        }
    );


    gsap.to(
        ".ring-two",
        {
            rotation: -360,

            duration: 17,

            repeat: -1,

            ease: "none"
        }
    );


    gsap.to(
        ".ring-three",
        {
            rotation: 360,

            duration: 12,

            repeat: -1,

            ease: "none"
        }
    );



    gsap.to(
        ".cta-card-one",
        {
            y: -10,

            duration: 2.3,

            repeat: -1,

            yoyo: true,

            ease: "sine.inOut"
        }
    );


    gsap.to(
        ".cta-card-two",
        {
            y: 9,

            duration: 2.7,

            repeat: -1,

            yoyo: true,

            ease: "sine.inOut"
        }
    );


    gsap.to(
        ".cta-card-three",
        {
            y: -8,

            duration: 2.5,

            repeat: -1,

            yoyo: true,

            ease: "sine.inOut"
        }
    );




    const heartbeat =
        document.querySelector(
            ".cta-heartbeat-line path"
        );


    if (heartbeat) {

        const length =
            heartbeat.getTotalLength();

        gsap.set(
            heartbeat,
            {
                strokeDasharray:
                    length,

                strokeDashoffset:
                    length
            }
        );


        gsap.to(
            heartbeat,
            {
                strokeDashoffset: 0,

                duration: 3,

                repeat: -1,

                ease: "none"
            }
        );

    }

});
document.addEventListener("DOMContentLoaded", function () {

  

    if (typeof gsap === "undefined") {
        return;
    }



    if (typeof ScrollTrigger !== "undefined") {

        gsap.registerPlugin(ScrollTrigger);



        gsap.from(".specialists-header", {

            y: 50,

            opacity: 0,

            duration: 0.9,

            ease: "power3.out",

            scrollTrigger: {

                trigger:
                    ".specialists-section",

                start:
                    "top 75%"

            }

        });


        gsap.from(".doctor-card", {

            y: 70,

            opacity: 0,

            scale: 0.94,

            duration: 0.8,

            stagger: 0.15,

            ease: "power3.out",

            scrollTrigger: {

                trigger:
                    ".specialists-grid",

                start:
                    "top 80%"

            }

        });



        gsap.from(".specialists-bottom", {

            y: 25,

            opacity: 0,

            duration: 0.6,

            ease: "power3.out",

            scrollTrigger: {

                trigger:
                    ".specialists-bottom",

                start:
                    "top 90%"

            }

        });

    }


    const doctorCards =
        document.querySelectorAll(
            ".doctor-card"
        );


    doctorCards.forEach(function (card) {

        card.addEventListener(
            "mouseenter",
            function () {

                doctorCards.forEach(function (item) {

                    item.classList.remove(
                        "active"
                    );

                });

                card.classList.add(
                    "active"
                );

            }
        );

    });


    doctorCards.forEach(function (card) {

        card.addEventListener(
            "click",
            function () {

                if (
                    window.innerWidth <= 767
                ) {

                    doctorCards.forEach(
                        function (item) {

                            item.classList.remove(
                                "active"
                            );

                        }
                    );

                    card.classList.add(
                        "active"
                    );

                }

            }
        );

    });

});
document.addEventListener("DOMContentLoaded", function () {

    if (typeof gsap === "undefined") {
        return;
    }


    if (typeof ScrollTrigger !== "undefined") {

        gsap.registerPlugin(ScrollTrigger);


        /* =================================================
           LEFT VISUAL
        ================================================= */

        gsap.from(
            ".patient-success-visual",
            {
                x: -70,
                opacity: 0,
                scale: 0.9,
                duration: 1,
                ease: "power3.out",

                scrollTrigger: {
                    trigger:
                        ".patient-success-section",

                    start:
                        "top 75%"
                }
            }
        );


        /* =================================================
           RIGHT CONTENT
        ================================================= */

        gsap.from(
            ".patient-success-content",
            {
                x: 70,
                opacity: 0,
                duration: 1,
                ease: "power3.out",

                scrollTrigger: {
                    trigger:
                        ".patient-success-section",

                    start:
                        "top 75%"
                }
            }
        );


        /* =================================================
           FEATURES
        ================================================= */

        gsap.from(
            ".success-feature",
            {
                x: 35,
                opacity: 0,
                duration: 0.6,
                stagger: 0.15,
                ease: "power3.out",

                scrollTrigger: {
                    trigger:
                        ".success-description",

                    start:
                        "top 80%"
                }
            }
        );


        /* =================================================
           BUTTON
        ================================================= */

        gsap.from(
            ".success-button",
            {
                y: 20,
                opacity: 0,
                duration: 0.6,
                ease: "power3.out",

                scrollTrigger: {
                    trigger:
                        ".success-button",

                    start:
                        "top 90%"
                }
            }
        );

    }


    /* =====================================================
       HEART PULSE
    ===================================================== */

    gsap.to(
        ".success-heart",
        {
            scale: 1.07,

            duration: 0.7,

            repeat: -1,

            yoyo: true,

            ease: "sine.inOut"
        }
    );


    /* =====================================================
       MAIN ORBIT
    ===================================================== */

    gsap.to(
        ".success-main-circle",
        {
            rotation: 360,

            duration: 28,

            repeat: -1,

            ease: "none"
        }
    );


    /* =====================================================
       FLOATING CARD ANIMATIONS
    ===================================================== */

    gsap.to(
        ".success-card-one",
        {
            y: -10,

            duration: 2.4,

            repeat: -1,

            yoyo: true,

            ease: "sine.inOut"
        }
    );


    gsap.to(
        ".success-card-two",
        {
            y: 9,

            duration: 2.8,

            repeat: -1,

            yoyo: true,

            ease: "sine.inOut"
        }
    );


    gsap.to(
        ".success-card-three",
        {
            y: -7,

            duration: 2.6,

            repeat: -1,

            yoyo: true,

            ease: "sine.inOut"
        }
    );

});


document.addEventListener("DOMContentLoaded", () => {

    if (typeof gsap === "undefined") {
        return;
    }


    if (typeof ScrollTrigger !== "undefined") {

        gsap.registerPlugin(
            ScrollTrigger
        );

    }



    if (
        typeof ScrollTrigger !== "undefined"
    ) {

        gsap.from(
            ".footer-brand",
            {
                y: 35,
                opacity: 0,
                duration: 0.7,
                ease: "power3.out",

                scrollTrigger: {

                    trigger:
                        ".cardio-footer",

                    start:
                        "top 85%"

                }

            }
        );


        gsap.from(
            ".footer-column",
            {
                y: 35,
                opacity: 0,
                duration: 0.65,
                stagger: 0.12,
                ease: "power3.out",

                scrollTrigger: {

                    trigger:
                        ".cardio-footer",

                    start:
                        "top 85%"

                }

            }
        );


        gsap.from(
            ".footer-cta",
            {
                y: 30,
                opacity: 0,
                scale: 0.97,
                duration: 0.75,
                ease: "power3.out",

                scrollTrigger: {

                    trigger:
                        ".footer-cta",

                    start:
                        "top 90%"

                }

            }
        );


        gsap.from(
            ".footer-bottom",
            {
                y: 20,
                opacity: 0,
                duration: 0.6,
                ease: "power2.out",

                scrollTrigger: {

                    trigger:
                        ".footer-bottom",

                    start:
                        "top 95%"

                }

            }
        );

    }



    document
        .querySelectorAll(
            ".footer-socials a"
        )
        .forEach(
            (social) => {

                social.addEventListener(
                    "mouseenter",
                    () => {

                        gsap.to(
                            social,
                            {
                                y: -4,
                                duration: 0.25,
                                ease:
                                    "power2.out"
                            }
                        );

                    }
                );


                social.addEventListener(
                    "mouseleave",
                    () => {

                        gsap.to(
                            social,
                            {
                                y: 0,
                                duration: 0.25,
                                ease:
                                    "power2.out"
                            }
                        );

                    }
                );

            }
        );



    const footerYear =
        document.getElementById(
            "footerYear"
        );


    if (footerYear) {

        footerYear.textContent =
            new Date().getFullYear();

    }

});