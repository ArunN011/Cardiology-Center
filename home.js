

const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const mobileCloseBtn = document.getElementById("mobileCloseBtn");
const mobileNavigation = document.getElementById("mobileNavigation");
const mobileOverlay = document.getElementById("mobileOverlay");

let menuOpen = false;

function openMobileMenu() {

    if (menuOpen) return;

    menuOpen = true;

    document.body.classList.add("menu-open");

    gsap.to(mobileOverlay, {
        duration: 0.35,
        autoAlpha: 1,
        ease: "power2.out"
    });


    gsap.to(mobileNavigation, {
        duration: 0.55,
        x: "0%",
        ease: "power3.out"
    });

    gsap.fromTo(
        ".mobile-nav-list li",
        {
            x: 40,
            opacity: 0
        },
        {
            x: 0,
            opacity: 1,
            duration: 0.4,
            stagger: 0.07,
            delay: 0.15,
            ease: "power2.out"
        }
    );

  
    gsap.fromTo(
        ".mobile-auth-buttons",
        {
            y: 20,
            opacity: 0
        },
        {
            y: 0,
            opacity: 1,
            duration: 0.4,
            delay: 0.45,
            ease: "power2.out"
        }
    );

  
    gsap.to(".mobile-menu-btn span:nth-child(1)", {
        rotation: 45,
        y: 7,
        duration: 0.25
    });

    gsap.to(".mobile-menu-btn span:nth-child(2)", {
        opacity: 0,
        duration: 0.2
    });

    gsap.to(".mobile-menu-btn span:nth-child(3)", {
        rotation: -45,
        y: -7,
        duration: 0.25
    });
}


function closeMobileMenu() {

    if (!menuOpen) return;

    menuOpen = false;

    document.body.classList.remove("menu-open");

    
    gsap.to(mobileNavigation, {
        duration: 0.45,
        x: "100%",
        ease: "power3.in"
    });

    gsap.to(mobileOverlay, {
        duration: 0.3,
        autoAlpha: 0,
        ease: "power2.in"
    });

  
    gsap.to(".mobile-menu-btn span:nth-child(1)", {
        rotation: 0,
        y: 0,
        duration: 0.25
    });

    gsap.to(".mobile-menu-btn span:nth-child(2)", {
        opacity: 1,
        duration: 0.2
    });

    gsap.to(".mobile-menu-btn span:nth-child(3)", {
        rotation: 0,
        y: 0,
        duration: 0.25
    });
}



mobileMenuBtn.addEventListener("click", openMobileMenu);

mobileCloseBtn.addEventListener("click", closeMobileMenu);

mobileOverlay.addEventListener("click", closeMobileMenu);



document.addEventListener("keydown", function (event) {

    if (event.key === "Escape" && menuOpen) {
        closeMobileMenu();
    }

});




const mobileLinks = document.querySelectorAll(".mobile-nav-link");

mobileLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        closeMobileMenu();

    });

});


const currentPage =
    window.location.pathname
        .split("/")
        .pop() || "index.html";


document.querySelectorAll(".nav-link").forEach(function (link) {

    const href = link.getAttribute("href");

    if (href === currentPage) {

        document
            .querySelectorAll(".nav-link")
            .forEach(item => item.classList.remove("active"));

        link.classList.add("active");
    }

});


document.querySelectorAll(".mobile-nav-link").forEach(function (link) {

    const href = link.getAttribute("href");

    if (href === currentPage) {

        document
            .querySelectorAll(".mobile-nav-link")
            .forEach(item => item.classList.remove("active"));

        link.classList.add("active");
    }

});



gsap.from(".cardio-navbar", {
    y: -80,
    opacity: 0,
    duration: 0.8,
    ease: "power3.out"
});


gsap.from(".cardio-logo", {
    x: -30,
    opacity: 0,
    duration: 0.7,
    delay: 0.2,
    ease: "power3.out"
});


gsap.from(".cardio-nav .nav-item", {
    y: -20,
    opacity: 0,
    duration: 0.5,
    stagger: 0.08,
    delay: 0.3,
    ease: "power2.out"
});


gsap.from(".navbar-actions", {
    x: 30,
    opacity: 0,
    duration: 0.6,
    delay: 0.5,
    ease: "power3.out"
});


gsap.from(".hero-label", {
    y: 25,
    opacity: 0,
    duration: 0.7,
    delay: 0.7,
    ease: "power3.out"
});


gsap.from(".hero-content h1", {
    y: 50,
    opacity: 0,
    duration: 1,
    delay: 0.8,
    ease: "power3.out"
});


gsap.from(".hero-content p", {
    y: 30,
    opacity: 0,
    duration: 0.8,
    delay: 1,
    ease: "power3.out"
});


gsap.from(".hero-btn", {
    y: 25,
    opacity: 0,
    duration: 0.7,
    delay: 1.15,
    ease: "power3.out"
});


const heroTimeline = gsap.timeline({
    defaults: {
        ease: "power3.out"
    }
});


heroTimeline
    .from(".hero-badge", {
        y: 30,
        opacity: 0,
        duration: 0.7
    })

    .from(".hero-title", {
        y: 60,
        opacity: 0,
        duration: 1
    }, "-=0.35")

    .from(".hero-description", {
        y: 30,
        opacity: 0,
        duration: 0.7
    }, "-=0.55")

    .from(".hero-actions", {
        y: 30,
        opacity: 0,
        duration: 0.7
    }, "-=0.45")

    .from(".hero-feature", {
        y: 20,
        opacity: 0,
        duration: 0.5,
        stagger: 0.12
    }, "-=0.35")

    .from(".hero-doctor", {
        x: 100,
        opacity: 0,
        duration: 1.1
    }, "-=0.8")

    .from(".hero-floating-card", {
        y: 50,
        opacity: 0,
        duration: 0.7
    }, "-=0.5");



gsap.fromTo(
    ".hero-ecg polyline",
    {
        strokeDasharray: 1500,
        strokeDashoffset: 1500
    },
    {
        strokeDashoffset: 0,
        duration: 3,
        ease: "power2.out",
        delay: 1
    }
);



gsap.to(".hero-floating-card", {
    y: -10,
    duration: 2.2,
    repeat: -1,
    yoyo: true,
    ease: "power1.inOut"
});



gsap.to(".hero-heart-bg", {
    scale: 1.05,
    opacity: 0.38,
    duration: 2.5,
    repeat: -1,
    yoyo: true,
    ease: "power1.inOut"
});


gsap.registerPlugin(ScrollTrigger);


const servicesTimeline = gsap.timeline({
    scrollTrigger: {
        trigger: ".cardio-services-section",
        start: "top 75%",
        toggleActions: "play none none reverse"
    }
});


servicesTimeline
    .from(".services-heart-image", {
        x: -100,
        opacity: 0,
        scale: 0.85,
        duration: 1.1,
        ease: "power3.out"
    })

    .from(".services-label", {
        y: 25,
        opacity: 0,
        duration: 0.5
    }, "-=0.7")

    .from(".services-title", {
        y: 40,
        opacity: 0,
        duration: 0.8
    }, "-=0.35")

    .from(".services-description", {
        y: 25,
        opacity: 0,
        duration: 0.6
    }, "-=0.45")

    .from(".service-item", {
        y: 30,
        opacity: 0,
        duration: 0.5,
        stagger: 0.12
    }, "-=0.25")

    .from(".services-cta", {
        y: 25,
        opacity: 0,
        duration: 0.6
    }, "-=0.25");



gsap.from(".services-floating-icon", {
    scale: 0,
    opacity: 0,
    duration: 0.6,
    stagger: 0.15,
    ease: "back.out(1.7)",
    scrollTrigger: {
        trigger: ".services-visual",
        start: "top 80%"
    }
});




gsap.to(".icon-top", {
    y: -12,
    duration: 2,
    repeat: -1,
    yoyo: true,
    ease: "power1.inOut"
});


gsap.to(".icon-left", {
    y: 10,
    duration: 2.4,
    repeat: -1,
    yoyo: true,
    ease: "power1.inOut"
});


gsap.to(".icon-bottom", {
    y: -8,
    duration: 2.2,
    repeat: -1,
    yoyo: true,
    ease: "power1.inOut"
});


gsap.to(".services-heart-image", {
    y: -8,
    duration: 2.5,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
});







const specialistTimeline = gsap.timeline({
    scrollTrigger: {
        trigger: ".specialist-section",
        start: "top 75%",
        toggleActions: "play none none reverse"
    }
});


specialistTimeline

    .from(".specialist-image", {
        x: -100,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
    })


  

    .from(".specialist-label", {
        y: 25,
        opacity: 0,
        duration: 0.5
    }, "-=0.65")



    .from(".specialist-title", {
        y: 35,
        opacity: 0,
        duration: 0.7
    }, "-=0.35")



    .from(".specialist-qualification", {
        y: 20,
        opacity: 0,
        duration: 0.5
    }, "-=0.4")


    .from(".specialist-position", {
        y: 20,
        opacity: 0,
        duration: 0.5
    }, "-=0.35")


    

    .from(".specialist-description", {
        y: 25,
        opacity: 0,
        duration: 0.6
    }, "-=0.3")



    .from(".expertise-item", {
        x: 30,
        opacity: 0,
        duration: 0.45,
        stagger: 0.08
    }, "-=0.25")


    .from(".specialist-button", {
        y: 20,
        opacity: 0,
        duration: 0.5
    }, "-=0.2");



gsap.from(".experience-card", {
    scale: 0.75,
    opacity: 0,
    duration: 0.8,
    delay: 0.2,
    ease: "back.out(1.7)",
    scrollTrigger: {
        trigger: ".specialist-section",
        start: "top 70%"
    }
});




gsap.to(".experience-card", {
    y: -8,
    duration: 2.2,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
});





const whyChooseTimeline = gsap.timeline({
    scrollTrigger: {
        trigger: ".why-choose-section",
        start: "top 75%",
        toggleActions: "play none none reverse"
    }
});


whyChooseTimeline

 

    .from(".why-label", {
        y: 25,
        opacity: 0,
        duration: 0.5,
        ease: "power3.out"
    })


    .from(".why-heading h2", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out"
    }, "-=0.3")



    .from(".why-card", {
        y: 60,
        opacity: 0,
        scale: 0.94,
        duration: 0.7,
        stagger: 0.15,
        ease: "power3.out"
    }, "-=0.35");




gsap.from(".why-icon", {
    scale: 0,
    rotation: -20,
    opacity: 0,
    duration: 0.7,
    stagger: 0.15,
    ease: "back.out(1.7)",
    scrollTrigger: {
        trigger: ".why-choose-section",
        start: "top 70%"
    }
});



document.querySelectorAll(".why-card").forEach((card) => {

    const icon = card.querySelector(".why-icon");

    card.addEventListener("mouseenter", () => {

        gsap.to(icon, {
            rotation: 8,
            scale: 1.08,
            duration: 0.3,
            ease: "power2.out"
        });

    });


    card.addEventListener("mouseleave", () => {

        gsap.to(icon, {
            rotation: 0,
            scale: 1,
            duration: 0.3,
            ease: "power2.out"
        });

    });

});


const successTimeline = gsap.timeline({
    scrollTrigger: {
        trigger: ".patient-success-section",
        start: "top 75%",
        toggleActions: "play none none reverse"
    }
});


successTimeline

    .from(".success-label", {
        y: 25,
        opacity: 0,
        duration: 0.5
    })

    .from(".success-content h2", {
        y: 40,
        opacity: 0,
        duration: 0.8
    }, "-=0.3")

    .from(".success-content p", {
        y: 25,
        opacity: 0,
        duration: 0.6
    }, "-=0.4")

    .from(".success-btn", {
        y: 20,
        opacity: 0,
        duration: 0.5
    }, "-=0.3")

    .from(".success-stat-card", {
        y: 50,
        opacity: 0,
        scale: 0.94,
        duration: 0.6,
        stagger: 0.12
    }, "-=0.5");




document.querySelectorAll(".counter").forEach((counter) => {

    const target = Number(counter.dataset.target);

    const counterObject = {
        value: 0
    };

    gsap.to(counterObject, {
        value: target,

        duration: 2,

        ease: "power2.out",

        scrollTrigger: {
            trigger: counter,
            start: "top 85%",
            once: true
        },

        onUpdate: () => {

            counter.textContent =
                Math.floor(counterObject.value).toLocaleString();

        }

    });

});


document.addEventListener("DOMContentLoaded", () => {

    gsap.registerPlugin(ScrollTrigger);


   

    const section =
        document.querySelector(".cardio-testimonials");

    const track =
        document.getElementById("testimonialTrack");

    const slides =
        Array.from(
            document.querySelectorAll(".testimonial-slide")
        );

    const previousButton =
        document.querySelector(".testimonial-prev");

    const nextButton =
        document.querySelector(".testimonial-next");

    const pagination =
        document.getElementById(
            "testimonialPagination"
        );


    if (
        !section ||
        !track ||
        !slides.length
    ) {
        return;
    }



    let currentIndex = 0;

    let visibleSlides = 3;

    let maxIndex = 0;

    let autoplayTimer = null;

    let isDragging = false;

    let dragStartX = 0;

    let dragCurrentX = 0;

    let dragStartPosition = 0;


  

    function getVisibleSlides() {

        const width =
            window.innerWidth;


        if (width <= 767) {

            return 1;

        }


        if (width <= 1199) {

            return 2;

        }


        return 3;

    }




    function createPagination() {

        pagination.innerHTML = "";

        visibleSlides =
            getVisibleSlides();

        maxIndex =
            Math.max(
                0,
                slides.length - visibleSlides
            );


       

        for (
            let i = 0;
            i <= maxIndex;
            i++
        ) {

            const dot =
                document.createElement("button");

            dot.type = "button";

            dot.setAttribute(
                "aria-label",
                `Go to testimonial ${i + 1}`
            );


            dot.addEventListener(
                "click",
                () => {

                    stopAutoplay();

                    goToSlide(i);

                    startAutoplay();

                }
            );


            pagination.appendChild(dot);

        }


        updatePagination();

    }

    function updatePagination() {

        const dots =
            pagination.querySelectorAll("button");


        dots.forEach(
            (dot, index) => {

                dot.classList.toggle(
                    "active",
                    index === currentIndex
                );

            }
        );

    }


    function getSlideDistance() {

        if (!slides[0]) {

            return 0;

        }


        const slideWidth =
            slides[0].getBoundingClientRect().width;


        const trackStyle =
            window.getComputedStyle(track);


        const gap =
            parseFloat(
                trackStyle.gap
            ) || 0;


        return slideWidth + gap;

    }




    function goToSlide(
        index,
        animate = true
    ) {

        visibleSlides =
            getVisibleSlides();


        maxIndex =
            Math.max(
                0,
                slides.length - visibleSlides
            );


    

        if (index > maxIndex) {

            index = 0;

        }


        if (index < 0) {

            index = maxIndex;

        }


        currentIndex =
            index;


        const distance =
            getSlideDistance();


        const targetX =
            -(distance * currentIndex);


        if (animate) {

            gsap.to(
                track,
                {
                    x: targetX,

                    duration: 0.75,

                    ease:
                        "power3.inOut",

                    overwrite: true
                }
            );

        } else {

            gsap.set(
                track,
                {
                    x: targetX
                }
            );

        }


        animateActiveCard();

        updatePagination();

    }



    function animateActiveCard() {

        slides.forEach(
            (slide, index) => {

                const card =
                    slide.querySelector(
                        ".testimonial-card"
                    );


                if (
                    index >= currentIndex &&
                    index <
                    currentIndex + visibleSlides
                ) {

                    gsap.to(
                        card,
                        {
                            scale: 1,

                            opacity: 1,

                            duration: 0.45,

                            ease:
                                "power2.out",

                            overwrite: true
                        }
                    );

                } else {

                    gsap.to(
                        card,
                        {
                            scale: 0.97,

                            opacity: 0.75,

                            duration: 0.45,

                            ease:
                                "power2.out",

                            overwrite: true
                        }
                    );

                }

            }
        );

    }


    function nextSlide() {

        goToSlide(
            currentIndex + 1
        );

    }


   

    function previousSlide() {

        goToSlide(
            currentIndex - 1
        );

    }




    nextButton.addEventListener(
        "click",
        () => {

            stopAutoplay();

            nextSlide();

            startAutoplay();

        }
    );


    previousButton.addEventListener(
        "click",
        () => {

            stopAutoplay();

            previousSlide();

            startAutoplay();

        }
    );


    function startAutoplay() {

        stopAutoplay();


        autoplayTimer =
            setInterval(
                () => {

                    nextSlide();

                },
                5000
            );

    }


    function stopAutoplay() {

        if (autoplayTimer) {

            clearInterval(
                autoplayTimer
            );

            autoplayTimer = null;

        }

    }


    section.addEventListener(
        "mouseenter",
        () => {

            stopAutoplay();

        }
    );


    section.addEventListener(
        "mouseleave",
        () => {

            startAutoplay();

        }
    );



    track.addEventListener(
        "pointerdown",
        (event) => {

            isDragging = true;

            dragStartX =
                event.clientX;

            dragCurrentX =
                event.clientX;

            dragStartPosition =
                -(getSlideDistance() *
                    currentIndex);


            track.setPointerCapture(
                event.pointerId
            );


            gsap.killTweensOf(track);

        }
    );


    track.addEventListener(
        "pointermove",
        (event) => {

            if (!isDragging) {

                return;

            }


            dragCurrentX =
                event.clientX;


            const difference =
                dragCurrentX -
                dragStartX;


            const resistance =
                difference * 0.65;


            gsap.set(
                track,
                {
                    x:
                        dragStartPosition +
                        resistance
                }
            );

        }
    );


    function finishDrag() {

        if (!isDragging) {

            return;

        }


        isDragging = false;


        const difference =
            dragCurrentX -
            dragStartX;


        const threshold = 60;


        if (
            Math.abs(difference) >
            threshold
        ) {

            if (difference < 0) {

                nextSlide();

            } else {

                previousSlide();

            }

        } else {

            goToSlide(
                currentIndex
            );

        }


        startAutoplay();

    }


    track.addEventListener(
        "pointerup",
        finishDrag
    );


    track.addEventListener(
        "pointercancel",
        finishDrag
    );


    track.addEventListener(
        "pointerleave",
        () => {

            if (isDragging) {

                finishDrag();

            }

        }
    );



    document.addEventListener(
        "keydown",
        (event) => {

            const rect =
                section.getBoundingClientRect();


            const sectionVisible =
                rect.top <
                window.innerHeight &&
                rect.bottom > 0;


            if (!sectionVisible) {

                return;

            }


            if (
                event.key ===
                "ArrowRight"
            ) {

                stopAutoplay();

                nextSlide();

                startAutoplay();

            }


            if (
                event.key ===
                "ArrowLeft"
            ) {

                stopAutoplay();

                previousSlide();

                startAutoplay();

            }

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

                        const oldVisible =
                            visibleSlides;


                        visibleSlides =
                            getVisibleSlides();


                        maxIndex =
                            Math.max(
                                0,
                                slides.length -
                                visibleSlides
                            );


                        if (
                            currentIndex >
                            maxIndex
                        ) {

                            currentIndex =
                                maxIndex;

                        }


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


   

    createPagination();

    goToSlide(
        0,
        false
    );


    startAutoplay();




    const entranceTimeline =
        gsap.timeline({

            scrollTrigger: {

                trigger:
                    ".cardio-testimonials",

                start:
                    "top 78%",

                toggleActions:
                    "play none none reverse"

            }

        });


    entranceTimeline

        .from(
            ".testimonial-badge",
            {
                y: 25,

                opacity: 0,

                duration: 0.5,

                ease:
                    "power3.out"
            }
        )

        .from(
            ".testimonial-heading h2",
            {
                y: 45,

                opacity: 0,

                duration: 0.8,

                ease:
                    "power3.out"
            },
            "-=0.25"
        )

        .from(
            ".testimonial-heading > p",
            {
                y: 25,

                opacity: 0,

                duration: 0.6,

                ease:
                    "power3.out"
            },
            "-=0.4"
        )

        .from(
            ".testimonial-slide",
            {
                y: 60,

                opacity: 0,

                scale: 0.94,

                duration: 0.7,

                stagger: 0.12,

                ease:
                    "power3.out"
            },
            "-=0.3"
        )

        .from(
            ".testimonial-controls",
            {
                y: 25,

                opacity: 0,

                duration: 0.5
            },
            "-=0.25"
        )

        .from(
            ".testimonial-trust",
            {
                y: 15,

                opacity: 0,

                duration: 0.5
            },
            "-=0.25"
        );


  

    gsap.to(
        ".testimonial-orb-one",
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
        ".testimonial-orb-two",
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




    gsap.from(
        ".testimonial-stars i",
        {
            scale: 0,

            opacity: 0,

            duration: 0.35,

            stagger: 0.06,

            ease:
                "back.out(2)",

            scrollTrigger: {

                trigger:
                    ".cardio-testimonials",

                start:
                    "top 70%"

            }

        }
    );


    document
        .querySelectorAll(
            ".testimonial-card"
        )
        .forEach(
            (card) => {

                const quote =
                    card.querySelector(
                        ".testimonial-quote"
                    );


                card.addEventListener(
                    "mouseenter",
                    () => {

                        gsap.to(
                            quote,
                            {
                                rotation:
                                    8,

                                scale:
                                    1.08,

                                duration:
                                    0.3,

                                ease:
                                    "power2.out"
                            }
                        );

                    }
                );


                card.addEventListener(
                    "mouseleave",
                    () => {

                        gsap.to(
                            quote,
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

});


document.addEventListener("DOMContentLoaded", () => {

    gsap.registerPlugin(ScrollTrigger);




    const appointmentTimeline =
        gsap.timeline({

            scrollTrigger: {

                trigger:
                    ".appointment-section",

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
                duration: 0.8,
                ease: "power3.out"
            },
            "-=0.25"
        )

        .from(
            ".appointment-content > p",
            {
                y: 25,
                opacity: 0,
                duration: 0.6
            },
            "-=0.4"
        )

        .from(
            ".appointment-benefit",
            {
                x: -25,
                opacity: 0,
                duration: 0.45,
                stagger: 0.1
            },
            "-=0.25"
        )

        .from(
            ".appointment-main-btn",
            {
                y: 20,
                opacity: 0,
                scale: 0.95,
                duration: 0.55,
                ease: "back.out(1.5)"
            },
            "-=0.2"
        )

        .from(
            ".appointment-emergency",
            {
                y: 15,
                opacity: 0,
                duration: 0.5
            },
            "-=0.25"
        )

        .from(
            ".appointment-form-card",
            {
                x: 80,
                opacity: 0,
                scale: 0.94,
                duration: 1,
                ease: "power3.out"
            },
            "-=0.9"
        );


    gsap.from(
        ".appointment-field",
        {
            y: 18,
            opacity: 0,
            duration: 0.45,
            stagger: 0.07,
            ease: "power2.out",

            scrollTrigger: {

                trigger:
                    ".appointment-form-card",

                start:
                    "top 80%"

            }

        }
    );




    gsap.to(
        ".appointment-form-card",
        {
            y: -5,

            duration: 3,

            repeat: -1,

            yoyo: true,

            ease: "sine.inOut"
        }
    );



    gsap.to(
        ".form-heart-icon",
        {
            scale: 1.08,

            duration: 1.4,

            repeat: -1,

            yoyo: true,

            ease: "sine.inOut"
        }
    );


 
    const dateInput =
        document.getElementById(
            "appointmentDate"
        );


    if (dateInput) {

        const today =
            new Date();


        const year =
            today.getFullYear();


        const month =
            String(
                today.getMonth() + 1
            ).padStart(
                2,
                "0"
            );


        const day =
            String(
                today.getDate()
            ).padStart(
                2,
                "0"
            );


        dateInput.min =
            `${year}-${month}-${day}`;

    }


    const appointmentForm =
        document.getElementById(
            "appointmentForm"
        );


    const successMessage =
        document.getElementById(
            "appointmentSuccess"
        );


    if (
        appointmentForm &&
        successMessage
    ) {

        appointmentForm.addEventListener(
            "submit",
            function (event) {

                event.preventDefault();


                if (
                    !appointmentForm.checkValidity()
                ) {

                    appointmentForm.reportValidity();

                    return;

                }


                const submitButton =
                    appointmentForm.querySelector(
                        ".appointment-submit"
                    );



                submitButton.disabled =
                    true;


                submitButton.innerHTML = `

                    <span>
                        Processing...
                    </span>

                    <i class="bi bi-arrow-repeat"></i>

                `;


                gsap.to(
                    submitButton.querySelector("i"),
                    {
                        rotation: 360,

                        duration: 0.8,

                        repeat: -1,

                        ease: "linear"
                    }
                );



                setTimeout(
                    () => {

                        submitButton.disabled =
                            false;


                        submitButton.innerHTML = `

                            <span>
                                Request Sent
                            </span>

                            <i class="bi bi-check-lg"></i>

                        `;


                        successMessage.classList.add(
                            "show"
                        );

                        window.location.href="error.html";


                       


                        appointmentForm.reset();


                        setTimeout(
                            () => {

                                submitButton.innerHTML = `

                                    <span>
                                        Request Appointment
                                    </span>

                                    <i class="bi bi-arrow-right"></i>

                                `;

                                successMessage.classList.remove(
                                    "show"
                                );

                            },
                            5000
                        );


                    },
                    1200
                );

            }
        );

    }




    const appointmentButton =
        document.querySelector(
            ".appointment-main-btn"
        );


    if (appointmentButton) {

        appointmentButton.addEventListener(
            "click",
            function () {

                const target =
                    document.querySelector(
                        "#appointment-form"
                    );


                if (target) {

                    setTimeout(
                        () => {

                            const firstInput =
                                document.getElementById(
                                    "patientName"
                                );


                            if (firstInput) {

                                firstInput.focus();

                            }

                        },
                        600
                    );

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