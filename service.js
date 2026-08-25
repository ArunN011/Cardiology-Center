

document.addEventListener("DOMContentLoaded", () => {

    if (
        typeof gsap === "undefined"
    ) {
        return;
    }




    const servicesHeroTimeline =
        gsap.timeline();


    servicesHeroTimeline

    

        .from(
            ".services-eyebrow",
            {
                y: 25,
                opacity: 0,
                duration: 0.6,
                ease: "power3.out"
            }
        )


        .from(
            ".services-hero-text h1",
            {
                y: 50,
                opacity: 0,
                duration: 0.8,
                ease: "power3.out"
            },
            "-=0.3"
        )



        .from(
            ".services-breadcrumb",
            {
                y: 25,
                opacity: 0,
                scale: 0.96,
                duration: 0.55,
                ease: "back.out(1.5)"
            },
            "-=0.3"
        )



        .from(
            ".services-image-circle",
            {
                scale: 0.65,
                opacity: 0,
                duration: 1,
                ease: "power3.out"
            },
            "-=0.7"
        )


        .from(
            ".services-doctor",
            {
                y: 100,
                opacity: 0,
                duration: 1,
                ease: "power3.out"
            },
            "-=0.65"
        )



        .from(
            ".services-medical-card",
            {
                scale: 0,
                opacity: 0,
                duration: 0.6,
                stagger: 0.15,
                ease: "back.out(2)"
            },
            "-=0.5"
        );



    gsap.to(
        ".services-medical-heart",
        {
            y: -12,
            rotation: 4,
            duration: 2.5,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"
        }
    );


    gsap.to(
        ".services-medical-stethoscope",
        {
            y: 12,
            rotation: -4,
            duration: 3,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"
        }
    );



    gsap.to(
        ".services-image-circle",
        {
            scale: 1.035,
            duration: 4,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"
        }
    );


    gsap.to(
        ".services-doctor",
        {
            y: -7,
            duration: 3.5,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"
        }
    );


    gsap.to(
        ".plus-one",
        {
            rotation: 90,
            scale: 1.12,
            duration: 3,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"
        }
    );


    gsap.to(
        ".plus-two",
        {
            rotation: -90,
            scale: 0.9,
            duration: 2.5,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"
        }
    );



    gsap.to(
        ".services-eyebrow i",
        {
            scale: 1.25,
            duration: 1.2,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"
        }
    );


 

    const breadcrumb =
        document.querySelector(
            ".services-breadcrumb"
        );


    if (breadcrumb) {

        breadcrumb.addEventListener(
            "mouseenter",
            () => {

                gsap.to(
                    breadcrumb,
                    {
                        y: -3,
                        duration: 0.25,
                        ease: "power2.out"
                    }
                );

            }
        );


        breadcrumb.addEventListener(
            "mouseleave",
            () => {

                gsap.to(
                    breadcrumb,
                    {
                        y: 0,
                        duration: 0.25,
                        ease: "power2.out"
                    }
                );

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

    }

    if (
        typeof ScrollTrigger !== "undefined"
    ) {

        gsap.from(
            ".cardiac-services-heading",
            {
                y: 50,

                opacity: 0,

                duration: 0.8,

                ease:
                    "power3.out",

                scrollTrigger: {

                    trigger:
                        ".cardiac-services-section",

                    start:
                        "top 78%",

                    toggleActions:
                        "play none none reverse"

                }

            }
        );

        gsap.from(
            ".cardiac-service-card",
            {
                y: 70,

                opacity: 0,

                scale: 0.94,

                duration: 0.7,

                stagger: 0.12,

                ease:
                    "power3.out",

                scrollTrigger: {

                    trigger:
                        ".cardiac-services-grid",

                    start:
                        "top 80%",

                    toggleActions:
                        "play none none reverse"

                }

            }
        );



        gsap.from(
            ".services-grid-bottom",
            {
                y: 30,

                opacity: 0,

                duration: 0.65,

                ease:
                    "power3.out",

                scrollTrigger: {

                    trigger:
                        ".services-grid-bottom",

                    start:
                        "top 90%"

                }

            }
        );

    }



    gsap.to(
        ".services-grid-orb-one",
        {
            x: 35,

            y: 25,

            duration: 7,

            repeat: -1,

            yoyo: true,

            ease:
                "sine.inOut"
        }
    );


    gsap.to(
        ".services-grid-orb-two",
        {
            x: -30,

            y: -25,

            duration: 8,

            repeat: -1,

            yoyo: true,

            ease:
                "sine.inOut"
        }
    );




    document
        .querySelectorAll(
            ".cardiac-service-card"
        )
        .forEach(
            (card) => {

                const icon =
                    card.querySelector(
                        ".service-card-icon"
                    );


                if (!icon) {
                    return;
                }


                card.addEventListener(
                    "mouseenter",
                    () => {

                        gsap.to(
                            icon,
                            {
                                rotation:
                                    -5,

                                scale:
                                    1.08,

                                duration:
                                    0.3,

                                ease:
                                    "back.out(2)"
                            }
                        );

                    }
                );


                card.addEventListener(
                    "mouseleave",
                    () => {

                        gsap.to(
                            icon,
                            {
                                rotation:
                                    0,

                                scale:
                                    1,

                                duration:
                                    0.3,

                                ease:
                                    "power2.out"
                            }
                        );

                    }
                );

            }
        );


   

    gsap.to(
        ".services-grid-bottom-icon",
        {
            y: -4,

            duration: 1.8,

            repeat: -1,

            yoyo: true,

            ease:
                "sine.inOut"
        }
    );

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

    }


    if (
        typeof ScrollTrigger !== "undefined"
    ) {

        const trustTimeline =
            gsap.timeline({

                scrollTrigger: {

                    trigger:
                        ".services-trust-section",

                    start:
                        "top 75%",

                    toggleActions:
                        "play none none reverse"

                }

            });


        trustTimeline

            .from(
                ".trust-image-circle",
                {
                    scale:
                        0.65,

                    opacity:
                        0,

                    duration:
                        0.9,

                    ease:
                        "power3.out"
                }
            )

            .from(
                ".trust-main-image",
                {
                    y:
                        80,

                    opacity:
                        0,

                    duration:
                        0.9,

                    ease:
                        "power3.out"
                },
                "-=0.65"
            )

            .from(
                ".trust-experience-card",
                {
                    x:
                        -40,

                    opacity:
                        0,

                    scale:
                        0.9,

                    duration:
                        0.6,

                    ease:
                        "back.out(1.7)"
                },
                "-=0.45"
            )

            .from(
                ".trust-floating-heart",
                {
                    scale:
                        0,

                    opacity:
                        0,

                    duration:
                        0.55,

                    ease:
                        "back.out(2)"
                },
                "-=0.35"
            )

            .from(
                ".trust-section-badge",
                {
                    y:
                        25,

                    opacity:
                        0,

                    duration:
                        0.5
                },
                "-=0.4"
            )

            .from(
                ".services-trust-content h2",
                {
                    y:
                        45,

                    opacity:
                        0,

                    duration:
                        0.7,

                    ease:
                        "power3.out"
                },
                "-=0.25"
            )

            .from(
                ".trust-intro",
                {
                    y:
                        20,

                    opacity:
                        0,

                    duration:
                        0.5
                },
                "-=0.35"
            )

            .from(
                ".trust-feature",
                {
                    x:
                        35,

                    opacity:
                        0,

                    duration:
                        0.5,

                    stagger:
                        0.12,

                    ease:
                        "power2.out"
                },
                "-=0.25"
            )

            .from(
                ".trust-learn-button",
                {
                    y:
                        20,

                    opacity:
                        0,

                    duration:
                        0.5
                },
                "-=0.2"
            );

    }



    gsap.to(
        ".trust-main-image",
        {
            y:
                -7,

            duration:
                3.5,

            repeat:
                -1,

            yoyo:
                true,

            ease:
                "sine.inOut"
        }
    );


    gsap.to(
        ".trust-floating-heart",
        {
            y:
                -10,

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
        ".trust-experience-card",
        {
            y:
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



    const counters =
        document.querySelectorAll(
            ".counter"
        );


    counters.forEach(
        (counter) => {

            const target =
                Number(
                    counter.dataset.target
                );


            const counterObject = {
                value: 0
            };


            if (
                typeof ScrollTrigger !== "undefined"
            ) {

                gsap.to(
                    counterObject,
                    {
                        value:
                            target,

                        duration:
                            2.2,

                        ease:
                            "power2.out",

                        scrollTrigger: {

                            trigger:
                                counter,

                            start:
                                "top 88%",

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

            } else {

                counter.textContent =
                    target.toLocaleString();

            }

        }
    );


    document
        .querySelectorAll(
            ".service-stat-card"
        )
        .forEach(
            (card) => {

                const icon =
                    card.querySelector(
                        ".service-stat-icon"
                    );


                card.addEventListener(
                    "mouseenter",
                    () => {

                        gsap.to(
                            icon,
                            {
                                rotation:
                                    -8,

                                scale:
                                    1.08,

                                duration:
                                    0.3,

                                ease:
                                    "back.out(2)"
                            }
                        );

                    }
                );


                card.addEventListener(
                    "mouseleave",
                    () => {

                        gsap.to(
                            icon,
                            {
                                rotation:
                                    0,

                                scale:
                                    1,

                                duration:
                                    0.3,

                                ease:
                                    "power2.out"
                            }
                        );

                    }
                );

            }
        );



    gsap.to(
        ".services-trust-bg",
        {
            x:
                -40,

            y:
                35,

            duration:
                8,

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

    const track =
        document.getElementById(
            "testimonialTrack"
        );

    const prevButton =
        document.getElementById(
            "testimonialPrev"
        );

    const nextButton =
        document.getElementById(
            "testimonialNext"
        );

    const pagination =
        document.getElementById(
            "testimonialPagination"
        );


    if (
        !track ||
        !prevButton ||
        !nextButton
    ) {
        return;
    }


    const cards =
        Array.from(
            track.querySelectorAll(
                ".testimonial-card"
            )
        );


    let currentIndex = 0;

    let autoplayTimer = null;

    let isAnimating = false;



    function getCardsPerView() {

        if (
            window.innerWidth <= 767
        ) {

            return 1;

        }


        if (
            window.innerWidth <= 1100
        ) {

            return 2;

        }


        return 3;

    }


    

    function getMaxIndex() {

        return Math.max(
            0,
            cards.length -
            getCardsPerView()
        );

    }



    function createPagination() {

        if (!pagination) {
            return;
        }


        pagination.innerHTML = "";


        const total =
            getMaxIndex() + 1;


        for (
            let i = 0;
            i < total;
            i++
        ) {

            const dot =
                document.createElement(
                    "button"
                );


            dot.type =
                "button";

            dot.className =
                "testimonial-dot";


            dot.setAttribute(
                "aria-label",
                `Go to testimonial ${i + 1}`
            );


            if (
                i === currentIndex
            ) {

                dot.classList.add(
                    "active"
                );

            }


            dot.addEventListener(
                "click",
                () => {

                    goToSlide(i);

                }
            );


            pagination.appendChild(
                dot
            );

        }

    }


    function updatePagination() {

        const dots =
            pagination?.querySelectorAll(
                ".testimonial-dot"
            );


        dots?.forEach(
            (dot, index) => {

                dot.classList.toggle(
                    "active",
                    index === currentIndex
                );

            }
        );

    }




    function getCardWidth() {

        const card =
            cards[0];


        if (!card) {
            return 0;
        }


        const style =
            window.getComputedStyle(
                track
            );


        const gap =
            parseFloat(
                style.columnGap ||
                style.gap ||
                0
            );


        return (
            card.offsetWidth +
            gap
        );

    }



    function goToSlide(
        index,
        animate = true
    ) {

        if (isAnimating) {
            return;
        }


        const maxIndex =
            getMaxIndex();


        currentIndex =
            Math.max(
                0,
                Math.min(
                    index,
                    maxIndex
                )
            );


        const distance =
            currentIndex *
            getCardWidth();


        if (
            typeof gsap !== "undefined" &&
            animate
        ) {

            isAnimating = true;


            gsap.to(
                track,
                {
                    x:
                        -distance,

                    duration:
                        0.7,

                    ease:
                        "power3.inOut",

                    onComplete: () => {

                        isAnimating =
                            false;

                    }

                }
            );

        } else {

            track.style.transform =
                `translate3d(${-distance}px, 0, 0)`;

        }


        updatePagination();

    }


    function nextSlide() {

        const maxIndex =
            getMaxIndex();


        if (
            currentIndex >=
            maxIndex
        ) {

            goToSlide(
                0
            );

        } else {

            goToSlide(
                currentIndex + 1
            );

        }

    }


    function previousSlide() {

        const maxIndex =
            getMaxIndex();


        if (
            currentIndex <= 0
        ) {

            goToSlide(
                maxIndex
            );

        } else {

            goToSlide(
                currentIndex - 1
            );

        }

    }


    nextButton.addEventListener(
        "click",
        () => {

            nextSlide();

            restartAutoplay();

        }
    );


    prevButton.addEventListener(
        "click",
        () => {

            previousSlide();

            restartAutoplay();

        }
    );


   

    function startAutoplay() {

        stopAutoplay();


        autoplayTimer =
            setInterval(
                () => {

                    if (!isAnimating) {

                        nextSlide();

                    }

                },
                5000
            );

    }


    function stopAutoplay() {

        if (
            autoplayTimer
        ) {

            clearInterval(
                autoplayTimer
            );

            autoplayTimer =
                null;

        }

    }


    function restartAutoplay() {

        startAutoplay();

    }



    const sliderWrapper =
        document.querySelector(
            ".testimonial-slider-wrapper"
        );


    if (sliderWrapper) {

        sliderWrapper.addEventListener(
            "mouseenter",
            stopAutoplay
        );


        sliderWrapper.addEventListener(
            "mouseleave",
            startAutoplay
        );

    }



    let touchStartX = 0;

    let touchEndX = 0;


    sliderWrapper?.addEventListener(
        "touchstart",
        (event) => {

            touchStartX =
                event.changedTouches[0].screenX;

            stopAutoplay();

        },
        {
            passive: true
        }
    );


    sliderWrapper?.addEventListener(
        "touchend",
        (event) => {

            touchEndX =
                event.changedTouches[0].screenX;


            const difference =
                touchStartX -
                touchEndX;


            if (
                Math.abs(difference) >
                50
            ) {

                if (
                    difference > 0
                ) {

                    nextSlide();

                } else {

                    previousSlide();

                }

            }


            startAutoplay();

        },
        {
            passive: true
        }
    );


    let resizeTimer;


    window.addEventListener(
        "resize",
        () => {

            clearTimeout(
                resizeTimer
            );


            resizeTimer =
                setTimeout(
                    () => {

                        createPagination();

                        goToSlide(
                            currentIndex,
                            false
                        );

                    },
                    200
                );

        }
    );


    if (
        typeof gsap !== "undefined"
    ) {

        if (
            typeof ScrollTrigger !==
            "undefined"
        ) {

            gsap.registerPlugin(
                ScrollTrigger
            );


            gsap.from(
                ".services-testimonials-header",
                {
                    y:
                        50,

                    opacity:
                        0,

                    duration:
                        0.8,

                    ease:
                        "power3.out",

                    scrollTrigger: {

                        trigger:
                            ".services-testimonials-section",

                        start:
                            "top 78%",

                        toggleActions:
                            "play none none reverse"

                    }

                }
            );


            gsap.from(
                ".testimonial-card",
                {
                    y:
                        55,

                    opacity:
                        0,

                    scale:
                        0.96,

                    duration:
                        0.7,

                    stagger:
                        0.12,

                    ease:
                        "power3.out",

                    scrollTrigger: {

                        trigger:
                            ".testimonial-slider-wrapper",

                        start:
                            "top 82%",

                        toggleActions:
                            "play none none reverse"

                    }

                }
            );


            gsap.from(
                ".testimonial-controls",
                {
                    y:
                        20,

                    opacity:
                        0,

                    duration:
                        0.5,

                    scrollTrigger: {

                        trigger:
                            ".testimonial-controls",

                        start:
                            "top 90%"

                    }

                }
            );

        }



        gsap.to(
            ".testimonial-bg-one",
            {
                x:
                    35,

                y:
                    -25,

                duration:
                    7,

                repeat:
                    -1,

                yoyo:
                    true,

                ease:
                    "sine.inOut"

            }
        );


        gsap.to(
            ".testimonial-bg-two",
            {
                x:
                    -35,

                y:
                    25,

                duration:
                    8,

                repeat:
                    -1,

                yoyo:
                    true,

                ease:
                    "sine.inOut"

            }
        );

    }



    createPagination();

    goToSlide(
        0,
        false
    );

    startAutoplay();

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



        const appointmentTimeline =
            gsap.timeline({

                scrollTrigger: {

                    trigger:
                        ".cardiac-appointment-section",

                    start:
                        "top 75%",

                    toggleActions:
                        "play none none reverse"

                }

            });


        appointmentTimeline

            .from(
                ".appointment-badge",
                {
                    y: 25,
                    opacity: 0,
                    duration: 0.5,
                    ease: "power3.out"
                }
            )

            .from(
                ".appointment-content h2",
                {
                    y: 45,
                    opacity: 0,
                    duration: 0.75,
                    ease: "power3.out"
                },
                "-=0.25"
            )

            .from(
                ".appointment-content > p",
                {
                    y: 25,
                    opacity: 0,
                    duration: 0.55,
                    ease: "power2.out"
                },
                "-=0.35"
            )

            .from(
                ".appointment-actions",
                {
                    y: 20,
                    opacity: 0,
                    duration: 0.5
                },
                "-=0.25"
            )

            .from(
                ".appointment-trust-points div",
                {
                    y: 15,
                    opacity: 0,
                    duration: 0.4,
                    stagger: 0.1
                },
                "-=0.25"
            )

            .from(
                ".appointment-circle",
                {
                    scale: 0.6,
                    opacity: 0,
                    duration: 0.9,
                    ease: "power3.out"
                },
                "-=0.7"
            )

            .from(
                ".appointment-heart",
                {
                    scale: 0,
                    opacity: 0,
                    duration: 0.7,
                    ease: "back.out(1.8)"
                },
                "-=0.5"
            )

            .from(
                ".appointment-calendar-card",
                {
                    x: -35,
                    opacity: 0,
                    duration: 0.55,
                    ease: "power3.out"
                },
                "-=0.4"
            )

            .from(
                ".appointment-emergency-card",
                {
                    x: 35,
                    opacity: 0,
                    duration: 0.55,
                    ease: "power3.out"
                },
                "-=0.4"
            );


        gsap.to(
            ".appointment-pulse-line path",
            {
                strokeDashoffset: 0,
                duration: 2.5,
                ease: "power2.inOut",
                repeat: -1,
                repeatDelay: 1.5
            }
        );

    }



    gsap.to(
        ".appointment-heart",
        {
            scale: 1.045,
            duration: 1.1,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"
        }
    );



    gsap.to(
        ".appointment-calendar-card",
        {
            y: -9,
            duration: 2.8,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"
        }
    );


   
    gsap.to(
        ".appointment-emergency-card",
        {
            y: 8,
            duration: 3.1,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"
        }
    );


    gsap.to(
        ".appointment-plus",
        {
            rotation: 90,
            scale: 1.12,
            duration: 3,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"
        }
    );


    const appointmentButton =
        document.querySelector(
            ".appointment-primary-btn"
        );


    if (appointmentButton) {

        appointmentButton.addEventListener(
            "mouseenter",
            () => {

                gsap.to(
                    appointmentButton,
                    {
                        scale: 1.035,
                        duration: 0.25,
                        ease: "power2.out"
                    }
                );

            }
        );


        appointmentButton.addEventListener(
            "mouseleave",
            () => {

                gsap.to(
                    appointmentButton,
                    {
                        scale: 1,
                        duration: 0.25,
                        ease: "power2.out"
                    }
                );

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