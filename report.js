document.addEventListener("DOMContentLoaded", function () {

    const sidebar =
        document.getElementById("adminSidebar");

    const overlay =
        document.getElementById("sidebarOverlay");

    const menuButton =
        document.getElementById("mobileMenuBtn");

    const logoutButton =
        document.getElementById("logoutButton");



    function openSidebar() {

        sidebar.classList.add("active");

        overlay.classList.add("active");

        document.body.classList.add(
            "sidebar-open"
        );

        menuButton.setAttribute(
            "aria-expanded",
            "true"
        );

        menuButton.innerHTML =
            '<i class="bi bi-x-lg"></i>';
    }


    function closeSidebar() {

        sidebar.classList.remove("active");

        overlay.classList.remove("active");

        document.body.classList.remove(
            "sidebar-open"
        );

        menuButton.setAttribute(
            "aria-expanded",
            "false"
        );

        menuButton.innerHTML =
            '<i class="bi bi-list"></i>';
    }


    menuButton.addEventListener(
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


    overlay.addEventListener(
        "click",
        closeSidebar
    );


    document.addEventListener(
        "keydown",
        function (event) {

            if (event.key === "Escape") {

                closeSidebar();

            }

        }
    );


    document
        .querySelectorAll(".sidebar-link")
        .forEach(function (link) {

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


    window.addEventListener(
        "resize",
        function () {

            if (
                window.innerWidth > 767
            ) {

                closeSidebar();

            }

        }
    );



    const savedEmail =
        localStorage.getItem("userEmail");


    let displayName = "Admin";


    if (savedEmail) {

        let name =
            savedEmail
                .split("@")[0]
                .replace(/[0-9]/g, "")
                .replace(/[._-]/g, " ")
                .trim();


        if (name) {

            displayName =
                name
                    .split(" ")
                    .filter(Boolean)
                    .map(function (word) {

                        return (
                            word
                                .charAt(0)
                                .toUpperCase() +
                            word.slice(1)
                        );

                    })
                    .join(" ");

        }

    }


    const adminName =
        document.getElementById("adminName");

    const headerAdminName =
        document.getElementById(
            "headerAdminName"
        );


    if (adminName) {

        adminName.textContent =
            displayName;

    }


    if (headerAdminName) {

        headerAdminName.textContent =
            displayName;

    }



    const reportPeriod =
        document.getElementById(
            "reportPeriod"
        );


    reportPeriod.addEventListener(
        "change",
        function () {

            document
                .querySelectorAll(
                    ".report-stat-card"
                )
                .forEach(function (card) {

                    card.style.opacity = "0.5";

                });


            setTimeout(function () {

                document
                    .querySelectorAll(
                        ".report-stat-card"
                    )
                    .forEach(function (card) {

                        card.style.opacity = "1";

                    });

            }, 250);

        }
    );



    logoutButton.addEventListener(
        "click",
        function () {

            localStorage.removeItem(
                "userEmail"
            );

            localStorage.removeItem(
                "userRole"
            );

            localStorage.removeItem(
                "loggedIn"
            );

        }
    );


 

    if (typeof gsap !== "undefined") {

        gsap.from(
            ".reports-intro",
            {
                opacity: 1,
                y: 25,
                duration: .7,
                ease: "power3.out"
            }
        );


        gsap.from(
            ".report-stat-card",
            {
                opacity: 1,
                y: 20,
                duration: .6,
                stagger: .1,
                delay: .15,
                ease: "power3.out"
            }
        );


        gsap.from(
            ".report-card",
            {
                opacity: 1,
                y: 22,
                duration: .65,
                stagger: .1,
                delay: .35,
                ease: "power3.out"
            }
        );


        gsap.from(
            ".sidebar-link",
            {
                opacity: 1,
                x: -12,
                duration: .4,
                stagger: .04,
                delay: .15,
                ease: "power2.out"
            }
        );



        gsap.from(
            ".bar",
            {
                scaleY: 0,
                transformOrigin: "bottom",
                duration: .8,
                stagger: .06,
                delay: .5,
                ease: "power3.out"
            }
        );


    

        gsap.from(
            ".mini-progress span",
            {
                width: 0,
                duration: 1,
                stagger: .12,
                delay: .6,
                ease: "power2.out"
            }
        );

    }

});