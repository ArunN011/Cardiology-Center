document.addEventListener("DOMContentLoaded", function () {


    const storedEmail =
        localStorage.getItem("userEmail");

    const storedRole =
        localStorage.getItem("userRole");


    

    let displayName = "Patient";


    if (storedEmail) {

        const emailPart =
            storedEmail.split("@")[0];


        const cleanedName =
            emailPart
                .replace(/[._-]/g, " ")
                .replace(/[0-9]/g, "")
                .trim();


        if (cleanedName) {

            displayName =
                cleanedName
                    .charAt(0)
                    .toUpperCase() +
                cleanedName.slice(1);

        }

    }



    let displayRole = "Patient";


    if (storedRole) {

        displayRole =
            storedRole.charAt(0).toUpperCase() +
            storedRole.slice(1);

    }



    const sidebarUserName =
        document.getElementById(
            "sidebarUserName"
        );


    const sidebarUserRole =
        document.getElementById(
            "sidebarUserRole"
        );


    const headerUserName =
        document.getElementById(
            "headerUserName"
        );


    const headerUserRole =
        document.getElementById(
            "headerUserRole"
        );


    const profileName =
        document.getElementById(
            "profileName"
        );


    const fullName =
        document.getElementById(
            "fullName"
        );


    const profileEmail =
        document.getElementById(
            "profileEmail"
        );



    if (sidebarUserName) {

        sidebarUserName.textContent =
            displayName;

    }


    if (sidebarUserRole) {

        sidebarUserRole.textContent =
            displayRole;

    }


    if (headerUserName) {

        headerUserName.textContent =
            displayName;

    }


    if (headerUserRole) {

        headerUserRole.textContent =
            displayRole;

    }


    if (profileName) {

        profileName.textContent =
            displayName;

    }


    if (fullName) {

        fullName.textContent =
            displayName;

    }


    if (profileEmail) {

        profileEmail.textContent =
            storedEmail ||
            "patient@example.com";

    }




    const mobileMenuBtn =
        document.getElementById(
            "mobileMenuBtn"
        );


    const sidebar =
        document.getElementById(
            "dashboardSidebar"
        );


    const sidebarOverlay =
        document.getElementById(
            "sidebarOverlay"
        );



    function openSidebar() {

        if (!sidebar || !sidebarOverlay) {
            return;
        }


        sidebar.classList.add("active");

        sidebarOverlay.classList.add(
            "active"
        );


        document.body.classList.add(
            "sidebar-open"
        );


        document.documentElement.classList.add(
            "sidebar-open"
        );


        if (mobileMenuBtn) {

            mobileMenuBtn.innerHTML =
                '<i class="bi bi-x-lg"></i>';


            mobileMenuBtn.setAttribute(
                "aria-label",
                "Close navigation"
            );

        }

    }



    function closeSidebar() {

        if (!sidebar || !sidebarOverlay) {
            return;
        }


        sidebar.classList.remove(
            "active"
        );


        sidebarOverlay.classList.remove(
            "active"
        );


        document.body.classList.remove(
            "sidebar-open"
        );


        document.documentElement.classList.remove(
            "sidebar-open"
        );


        if (mobileMenuBtn) {

            mobileMenuBtn.innerHTML =
                '<i class="bi bi-list"></i>';


            mobileMenuBtn.setAttribute(
                "aria-label",
                "Open navigation"
            );

        }

    }



    if (mobileMenuBtn) {

        mobileMenuBtn.addEventListener(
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



    if (sidebarOverlay) {

        sidebarOverlay.addEventListener(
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


    document.addEventListener(
        "keydown",
        function (event) {

            if (
                event.key === "Escape"
            ) {

                closeSidebar();

            }

        }
    );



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


    const logoutButton =
        document.getElementById(
            "logoutButton"
        );


    if (logoutButton) {

        logoutButton.addEventListener(
            "click",
            function () {

                localStorage.removeItem(
                    "userEmail"
                );


                localStorage.removeItem(
                    "userRole"
                );

            }
        );

    }

});