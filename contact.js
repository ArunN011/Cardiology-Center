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
    }
});

document.addEventListener("DOMContentLoaded", function () {

    if (typeof gsap === "undefined") {
        return;
    }


    if (typeof ScrollTrigger !== "undefined") {

        gsap.registerPlugin(ScrollTrigger);



        gsap.from(
            ".contact-info-content",
            {
                x: -70,
                opacity: 0,
                duration: 1,
                ease: "power3.out",

                scrollTrigger: {
                    trigger:
                        ".contact-main-section",

                    start:
                        "top 75%"
                }
            }
        );


        gsap.from(
            ".contact-form-wrapper",
            {
                x: 70,
                opacity: 0,
                scale: .96,
                duration: 1,
                delay: .1,
                ease: "power3.out",

                scrollTrigger: {
                    trigger:
                        ".contact-main-section",

                    start:
                        "top 75%"
                }
            }
        );



        gsap.from(
            ".contact-info-card",
            {
                x: -30,
                opacity: 0,
                duration: .6,
                stagger: .15,
                ease: "power3.out",

                scrollTrigger: {
                    trigger:
                        ".contact-info-card",

                    start:
                        "top 85%"
                }
            }
        );



        gsap.from(
            ".contact-input-group",
            {
                y: 18,
                opacity: 0,
                duration: .5,
                stagger: .08,
                ease: "power2.out",

                scrollTrigger: {
                    trigger:
                        ".contact-appointment-form",

                    start:
                        "top 85%"
                }
            }
        );

    }



    gsap.to(
        ".contact-emergency-icon",
        {
            scale: 1.08,

            duration: .8,

            repeat: -1,

            yoyo: true,

            ease: "sine.inOut"
        }
    );



    const appointmentForm =
        document.getElementById(
            "contactAppointmentForm"
        );


    if (appointmentForm) {

        appointmentForm.addEventListener(
            "submit",
            function (event) {

                event.preventDefault();


                const button =
                    appointmentForm.querySelector(
                        ".contact-submit-btn"
                    );


                   window.location.href="error.html"


                gsap.fromTo(
                    button,
                    {
                        scale: .96
                    },
                    {
                        scale: 1,
                        duration: .35,
                        ease: "back.out(2)"
                    }
                );


                setTimeout(function () {

                    appointmentForm.reset();

                    button.innerHTML =
                        originalText;

                }, 2500);

            }
        );

    }

});
/* =========================================================
   LOCATION SECTION GSAP
========================================================= */

if (typeof gsap !== "undefined") {

    if (typeof ScrollTrigger !== "undefined") {

        gsap.registerPlugin(ScrollTrigger);


        gsap.from(
            ".location-heading",
            {
                y: 45,
                opacity: 0,
                duration: 0.9,
                ease: "power3.out",

                scrollTrigger: {
                    trigger: ".contact-location-section",
                    start: "top 78%"
                }
            }
        );


        gsap.from(
            ".location-map-wrapper",
            {
                y: 60,
                opacity: 0,
                scale: 0.97,
                duration: 1,
                delay: 0.15,
                ease: "power3.out",

                scrollTrigger: {
                    trigger: ".location-map-wrapper",
                    start: "top 85%"
                }
            }
        );


        gsap.from(
            ".location-card",
            {
                x: -40,
                opacity: 0,
                duration: 0.8,
                delay: 0.4,
                ease: "back.out(1.5)",

                scrollTrigger: {
                    trigger: ".location-map-wrapper",
                    start: "top 80%"
                }
            }
        );

    }

}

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