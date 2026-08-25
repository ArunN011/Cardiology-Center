document.addEventListener("DOMContentLoaded", function () {

    if (typeof gsap === "undefined") {
        return;
    }


    if (typeof ScrollTrigger !== "undefined") {

        gsap.registerPlugin(
            ScrollTrigger
        );



        gsap.from(
            ".blog-hero-text",
            {
                x: -70,
                opacity: 0,
                duration: 1,
                ease: "power3.out"
            }
        );


        gsap.from(
            ".blog-hero-doctor",
            {
                x: 70,
                opacity: 0,
                scale: .92,
                duration: 1.1,
                delay: .15,
                ease: "power3.out"
            }
        );



        gsap.to(
            ".blog-heart-icon",
            {
                y: -12,
                duration: 2.3,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut"
            }
        );


        gsap.to(
            ".blog-stetho-icon",
            {
                y: 10,
                duration: 2.6,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut"
            }
        );


        gsap.to(
            ".blog-outline-heart",
            {
                y: -8,
                rotation: 5,
                duration: 2.8,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut"
            }
        );



        gsap.from(
            ".blog-section-heading",
            {
                y: 45,
                opacity: 0,
                duration: .8,
                ease: "power3.out",

                scrollTrigger: {
                    trigger:
                        ".featured-blog-section",

                    start:
                        "top 78%"
                }
            }
        );


        gsap.from(
            ".featured-blog-card",
            {
                y: 60,
                opacity: 0,
                scale: .96,
                duration: .9,
                ease: "power3.out",

                scrollTrigger: {
                    trigger:
                        ".featured-blog-card",

                    start:
                        "top 82%"
                }
            }
        );


        

        gsap.from(
            ".blog-card",
            {
                y: 60,
                opacity: 0,
                scale: .95,
                duration: .7,
                stagger: .12,
                ease: "power3.out",

                scrollTrigger: {
                    trigger:
                        ".latest-blog-grid",

                    start:
                        "top 82%"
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