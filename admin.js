document.addEventListener("DOMContentLoaded", function () {



    const sidebar = document.getElementById("dashboardSidebar");

    const overlay = document.getElementById("sidebarOverlay");

    const menuButton = document.getElementById("mobileMenuBtn");

    const logoutButton = document.getElementById("logoutButton");


    const welcomeAdminName =
        document.getElementById("welcomeAdminName");

    const headerAdminName =
        document.getElementById("headerAdminName");

    const sidebarAdminName =
        document.getElementById("sidebarAdminName");



    const storedEmail =
        localStorage.getItem("userEmail");

    const storedRole =
        localStorage.getItem("userRole");


    let displayName = "Admin";


    if (storedEmail) {

        const emailName =
            storedEmail
                .split("@")[0]
                .replace(/[0-9]/g, "")
                .replace(/[._-]/g, " ");

        if (emailName.trim()) {

            displayName = emailName
                .trim()
                .split(" ")
                .map(function (word) {

                    return word.charAt(0).toUpperCase()
                        + word.slice(1);

                })
                .join(" ");

        }

    }


    if (welcomeAdminName) {

        welcomeAdminName.textContent =
            displayName + ".";

    }


    if (headerAdminName) {

        headerAdminName.textContent =
            displayName;

    }


    if (sidebarAdminName) {

        sidebarAdminName.textContent =
            displayName;

    }


    function openSidebar() {

        if (!sidebar || !overlay) {
            return;
        }

        sidebar.classList.add("active");

        overlay.classList.add("active");

        document.body.classList.add("sidebar-open");

        if (menuButton) {

            menuButton.setAttribute(
                "aria-expanded",
                "true"
            );

            menuButton.innerHTML =
                '<i class="bi bi-x-lg"></i>';

        }

    }



    function closeSidebar() {

        if (!sidebar || !overlay) {
            return;
        }

        sidebar.classList.remove("active");

        overlay.classList.remove("active");

        document.body.classList.remove("sidebar-open");

        if (menuButton) {

            menuButton.setAttribute(
                "aria-expanded",
                "false"
            );

            menuButton.innerHTML =
                '<i class="bi bi-list"></i>';

        }

    }


    if (menuButton) {

        menuButton.addEventListener(
            "click",
            function () {

                const isOpen =
                    sidebar.classList.contains("active");

                if (isOpen) {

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
        document.querySelectorAll(".sidebar-link");

    sidebarLinks.forEach(function (link) {

        link.addEventListener(
            "click",
            function () {

                if (window.innerWidth <= 767) {

                    closeSidebar();

                }

            }
        );

    });


    

    document.addEventListener(
        "keydown",
        function (event) {

            if (event.key === "Escape") {

                closeSidebar();

            }

        }
    );


    window.addEventListener(
        "resize",
        function () {

            if (window.innerWidth > 767) {

                closeSidebar();

            }

        }
    );




    if (logoutButton) {

        logoutButton.addEventListener(
            "click",
            function () {

                localStorage.removeItem("userEmail");

                localStorage.removeItem("userRole");

            }
        );

    }




    if (typeof gsap !== "undefined") {


        gsap.from(
            ".welcome-card",
            {
                opacity: 1,
                y: 30,
                duration: 0.8,
                ease: "power3.out"
            }
        );


        gsap.from(
            ".stat-card",
            {
                opacity: 1,
                y: 25,
                duration: 0.65,
                stagger: 0.1,
                delay: 0.2,
                ease: "power3.out"
            }
        );


        gsap.from(
            ".dashboard-card",
            {
                opacity: 1,
                y: 25,
                duration: 0.7,
                stagger: 0.12,
                delay: 0.4,
                ease: "power3.out"
            }
        );


        gsap.from(
            ".sidebar-link",
            {
                opacity: 1,
                x: -15,
                duration: 0.45,
                stagger: 0.05,
                delay: 0.2,
                ease: "power2.out"
            }
        );



        gsap.to(
            ".pulse-circle i",
            {
                scale: 1.15,
                duration: 0.8,
                repeat: -1,
                yoyo: true,
                ease: "power1.inOut"
            }
        );


        gsap.to(
            ".ring-one",
            {
                scale: 1.08,
                opacity: 0.45,
                duration: 1.8,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut"
            }
        );


        gsap.to(
            ".ring-two",
            {
                scale: 1.04,
                opacity: 0.35,
                duration: 2.2,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut"
            }
        );


    }


});
