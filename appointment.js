document.addEventListener("DOMContentLoaded", function () {



    const userEmail =
        localStorage.getItem("userEmail");


    const userRole =
        localStorage.getItem("userRole");


    const sidebarUserName =
        document.getElementById("sidebarUserName");


    const headerUserName =
        document.getElementById("headerUserName");


    function getUserName(email) {

        if (!email) {
            return "Patient";
        }


        const namePart =
            email
                .split("@")[0]
                .replace(/[0-9]/g, "")
                .replace(/[._-]/g, " ")
                .trim();


        if (!namePart) {
            return "Patient";
        }


        return namePart
            .split(" ")
            .map(function (word) {

                return word.charAt(0).toUpperCase()
                    + word.slice(1);

            })
            .join(" ");

    }


    const displayName =
        getUserName(userEmail);


    if (sidebarUserName) {

        sidebarUserName.textContent =
            displayName;

    }


    if (headerUserName) {

        headerUserName.textContent =
            displayName;

    }




    const menuBtn =
        document.getElementById("mobileMenuBtn");


    const sidebar =
        document.getElementById("dashboardSidebar");


    const overlay =
        document.getElementById("sidebarOverlay");


    function openSidebar() {

        if (!sidebar) {
            return;
        }


        sidebar.classList.add("active");


        if (overlay) {

            overlay.classList.add("active");

        }


        document.body.classList.add(
            "sidebar-open"
        );


        if (menuBtn) {

            const icon =
                menuBtn.querySelector("i");


            if (icon) {

                icon.className =
                    "bi bi-x-lg";

            }

        }

    }


    function closeSidebar() {

        if (!sidebar) {
            return;
        }


        sidebar.classList.remove("active");


        if (overlay) {

            overlay.classList.remove("active");

        }


        document.body.classList.remove(
            "sidebar-open"
        );


        if (menuBtn) {

            const icon =
                menuBtn.querySelector("i");


            if (icon) {

                icon.className =
                    "bi bi-list";

            }

        }

    }


    if (menuBtn) {

        menuBtn.addEventListener(
            "click",
            function () {

                if (
                    sidebar.classList.contains(
                        "active"
                    )
                ) {

                    closeSidebar();

                } else {

                    openSidebar();

                }

            }
        );

    }


    if (overlay) {

        overlay.addEventListener(
            "click",
            closeSidebar
        );

    }


    const sidebarLinks =
        document.querySelectorAll(
            ".sidebar-link"
        );


    sidebarLinks.forEach(function (link) {

        link.addEventListener(
            "click",
            function () {

                if (
                    window.innerWidth <= 767
                ) {

                    closeSidebar();

                }

            }
        );

    });



    const logoutButton =
        document.getElementById("logoutButton");


    if (logoutButton) {

        logoutButton.addEventListener(
            "click",
            function (event) {

                event.preventDefault();


                localStorage.removeItem(
                    "userEmail"
                );


                localStorage.removeItem(
                    "userRole"
                );


                localStorage.removeItem(
                    "isLoggedIn"
                );


                window.location.href =
                    "login.html";

            }
        );

    }




    if (typeof gsap !== "undefined") {


        const pageTimeline =
            gsap.timeline({
                defaults: {
                    ease: "power3.out"
                }
            });


        pageTimeline
            .from(".appointments-heading", {

                y: 25,

                opacity: 1,

                duration: .65

            })


            .from(
                ".appointment-summary-card",
                {

                    y: 20,

                    opacity: 1,

                    duration: .5,

                    stagger: .08

                },
                "-=.35"
            )


            .from(
                ".appointment-card",
                {

                    y: 25,

                    opacity: 1,

                    duration: .55,

                    stagger: .12

                },
                "-=.25"
            )


            .from(
                ".previous-appointment",
                {

                    y: 18,

                    opacity: 1,

                    duration: .45,

                    stagger: .08

                },
                "-=.25"
            );



        gsap.set(
            ".appointment-card, .previous-appointment",
            {
                clearProps:
                    "transform,opacity"
            }
        );

    }



   

    const appointmentCards =
        document.querySelectorAll(
            ".appointment-card"
        );


    appointmentCards.forEach(function (card) {

        card.addEventListener(
            "mouseenter",
            function () {

                if (
                    window.innerWidth > 767 &&
                    typeof gsap !== "undefined"
                ) {

                    gsap.to(card, {

                        y: -4,

                        duration: .25,

                        ease: "power2.out"

                    });

                }

            }
        );


        card.addEventListener(
            "mouseleave",
            function () {

                if (
                    window.innerWidth > 767 &&
                    typeof gsap !== "undefined"
                ) {

                    gsap.to(card, {

                        y: 0,

                        duration: .25,

                        ease: "power2.out"

                    });

                }

            }
        );

    });


});