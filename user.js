document.addEventListener("DOMContentLoaded", function () {



    const sidebar =
        document.getElementById("dashboardSidebar");

    const overlay =
        document.getElementById("sidebarOverlay");

    const menuButton =
        document.getElementById("mobileMenuButton");

    const sidebarLinks =
        document.querySelectorAll(".sidebar-link");

    const logoutButton =
        document.getElementById("logoutButton");



    function openSidebar() {

        sidebar.classList.add("mobile-open");

        overlay.classList.add("active");

        document.body.classList.add("sidebar-open");

        menuButton.innerHTML =
            '<i class="bi bi-x-lg"></i>';

        menuButton.setAttribute(
            "aria-label",
            "Close navigation"
        );

    }


    function closeSidebar() {

        sidebar.classList.remove("mobile-open");

        overlay.classList.remove("active");

        document.body.classList.remove("sidebar-open");

        menuButton.innerHTML =
            '<i class="bi bi-list"></i>';

        menuButton.setAttribute(
            "aria-label",
            "Open navigation"
        );

    }


    menuButton.addEventListener(
        "click",
        function () {

            if (
                sidebar.classList.contains(
                    "mobile-open"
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


    sidebarLinks.forEach(
        function (link) {

            link.addEventListener(
                "click",
                function () {

                    if (
                        window.innerWidth <= 991
                    ) {

                        closeSidebar();

                    }

                }
            );

        }
    );



    window.addEventListener(
        "resize",
        function () {

            if (
                window.innerWidth > 991
            ) {

                closeSidebar();

            }

        }
    );




    const savedEmail =
        localStorage.getItem("userEmail");

    const savedRole =
        localStorage.getItem("userRole");


    let displayName = "Patient";


    if (savedEmail) {

        const emailName =
            savedEmail.split("@")[0];

        displayName =
            emailName
                .replace(/[0-9]/g, "")
                .replace(/[._-]/g, " ")
                .trim();

        if (!displayName) {

            displayName = "Patient";

        }

        displayName =
            displayName
                .split(" ")
                .map(function (word) {

                    return word.charAt(0)
                        .toUpperCase()
                        + word.slice(1);

                })
                .join(" ");

    }


    document.getElementById(
        "welcomeUser"
    ).textContent = displayName;


    document.getElementById(
        "headerUserName"
    ).textContent = displayName;


    document.getElementById(
        "sidebarUserName"
    ).textContent =
        savedEmail || displayName;


    document.getElementById(
        "profileUserName"
    ).textContent = displayName;


    document.getElementById(
        "profileEmail"
    ).textContent =
        savedEmail || "patient@example.com";




    function updateDate() {

        const now = new Date();


        const dateText =
            now.toLocaleDateString(
                "en-US",
                {
                    weekday: "long",
                    month: "long",
                    day: "numeric",
                    year: "numeric"
                }
            );


        document.getElementById(
            "currentDate"
        ).textContent =
            dateText.toUpperCase();

    }


    updateDate();



    function updateLiveTime() {

        const now = new Date();


        const time =
            now.toLocaleTimeString(
                "en-US",
                {
                    hour: "2-digit",
                    minute: "2-digit",
                    second: "2-digit"
                }
            );


        document.getElementById(
            "liveTime"
        ).textContent =
            time;

    }


    updateLiveTime();


    setInterval(
        updateLiveTime,
        1000
    );


    const appointmentDate =
        new Date(
            "August 28, 2026 10:30:00"
        );


    function updateAppointmentCountdown() {

        const now =
            new Date();


        const difference =
            appointmentDate - now;


        const countdown =
            document.getElementById(
                "appointmentCountdown"
            );


        if (difference <= 0) {

            countdown.textContent =
                "Appointment Today";

            return;

        }


        const days =
            Math.floor(
                difference /
                (1000 * 60 * 60 * 24)
            );


        const hours =
            Math.floor(
                (difference /
                    (1000 * 60 * 60)) % 24
            );


        const minutes =
            Math.floor(
                (difference /
                    (1000 * 60)) % 60
            );


        countdown.textContent =
            `${String(days).padStart(2, "0")}d ` +
            `${String(hours).padStart(2, "0")}h ` +
            `${String(minutes).padStart(2, "0")}m`;

    }


    updateAppointmentCountdown();


    setInterval(
        updateAppointmentCountdown,
        30000
    );



    

    logoutButton.addEventListener(
        "click",
        function () {

            localStorage.removeItem(
                "isLoggedIn"
            );

            localStorage.removeItem(
                "userRole"
            );

            localStorage.removeItem(
                "userEmail"
            );

        }
    );




    if (
        typeof gsap !== "undefined"
    ) {


        const timeline =
            gsap.timeline({
                defaults: {
                    ease: "power3.out"
                }
            });


        timeline

            .from(
                ".dashboard-header",
                {
                    y: -25,
                    opacity: 0,
                    duration: .55
                }
            )

            .from(
                ".welcome-card",
                {
                    y: 35,
                    opacity: 0,
                    duration: .75
                },
                "-=.25"
            )

            .from(
                ".stat-card",
                {
                    y: 25,
                    opacity: 0,
                    duration: .45,
                    stagger: .08
                },
                "-=.35"
            )

            .from(
                ".dashboard-panel",
                {
                    y: 25,
                    opacity: 0,
                    duration: .5,
                    stagger: .08
                },
                "-=.25"
            )

            .from(
                ".quick-action-card",
                {
                    y: 20,
                    opacity: 1,
                    duration: .4,
                    stagger: .06
                },
                "-=.25"
            );


        

        gsap.to(
            ".heart-circle",
            {
                y: -8,
                duration: 2,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut"
            }
        );


     
        gsap.to(
            ".heart-circle i",
            {
                scale: 1.12,
                duration: .8,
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

    gsap.from(".stat-card", {
        y: 25,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform,opacity"
    });

});
document.addEventListener("DOMContentLoaded", function () {

    const menuBtn = document.getElementById("mobileMenuBtn");
    const sidebar = document.getElementById("dashboardSidebar");
    const overlay = document.getElementById("sidebarOverlay");

    if (!menuBtn || !sidebar) {
        return;
    }


    menuBtn.addEventListener("click", function () {

        sidebar.classList.toggle("active");

        if (overlay) {
            overlay.classList.toggle("active");
        }

        document.body.classList.toggle("sidebar-open");

    });


    if (overlay) {

        overlay.addEventListener("click", function () {

            sidebar.classList.remove("active");

            overlay.classList.remove("active");

            document.body.classList.remove("sidebar-open");

        });

    }

});
document.addEventListener("DOMContentLoaded", function () {

    const welcomeUser = document.getElementById("welcomeUser");

    const userEmail = localStorage.getItem("userEmail");

    if (userEmail && welcomeUser) {

       
        const emailName = userEmail.split("@")[0];

       
        const formattedName = emailName
            .replace(/[0-9]/g, "")
            .replace(/[._-]/g, " ")
            .trim();

        const displayName = formattedName
            ? formattedName.charAt(0).toUpperCase() + formattedName.slice(1)
            : userEmail;

        welcomeUser.textContent = displayName;

    } else if (welcomeUser) {

        welcomeUser.textContent = "Patient";

    }

});