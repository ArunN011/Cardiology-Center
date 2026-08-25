document.addEventListener("DOMContentLoaded", function () {



    const storedEmail = localStorage.getItem("userEmail");

    const headerUserName =
        document.getElementById("headerUserName");

    const sidebarUserName =
        document.getElementById("sidebarUserName");


    let displayName = "Patient";


    if (storedEmail) {

        const emailName =
            storedEmail
                .split("@")[0]
                .replace(/[._-]/g, " ");

        displayName =
            emailName
                .split(" ")
                .filter(Boolean)
                .map(function (word) {

                    return word.charAt(0).toUpperCase()
                        + word.slice(1);

                })
                .join(" ");

    }


    if (headerUserName) {
        headerUserName.textContent = displayName;
    }

    if (sidebarUserName) {
        sidebarUserName.textContent = displayName;
    }



    const mobileMenuBtn =
        document.getElementById("mobileMenuBtn");

    const sidebar =
        document.getElementById("dashboardSidebar");

    const sidebarOverlay =
        document.getElementById("sidebarOverlay");


    function openSidebar() {

        sidebar.classList.add("open");

        sidebarOverlay.classList.add("active");

        document.body.style.overflow = "hidden";

    }


    function closeSidebar() {

        sidebar.classList.remove("open");

        sidebarOverlay.classList.remove("active");

        document.body.style.overflow = "";

    }


    if (mobileMenuBtn) {

        mobileMenuBtn.addEventListener(
            "click",
            function () {

                if (
                    sidebar.classList.contains("open")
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
        document.querySelectorAll(".sidebar-link");


    sidebarLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            if (window.innerWidth <= 767) {

                closeSidebar();

            }

        });

    });



    document.addEventListener(
        "keydown",
        function (event) {

            if (event.key === "Escape") {

                closeSidebar();

            }

        }
    );



    const searchInput =
        document.getElementById("recordSearch");

    const filter =
        document.getElementById("recordFilter");

    const records =
        document.querySelectorAll(".medical-record");

    const emptyMessage =
        document.getElementById("recordsEmpty");


    function filterRecords() {

        const searchValue =
            searchInput.value
                .trim()
                .toLowerCase();


        const filterValue =
            filter.value;


        let visibleCount = 0;


        records.forEach(function (record) {

            const recordName =
                record.dataset.name || "";

            const recordType =
                record.dataset.type || "";


            const matchesSearch =
                recordName.includes(searchValue);


            const matchesFilter =
                filterValue === "all"
                ||
                recordType === filterValue;


            if (
                matchesSearch &&
                matchesFilter
            ) {

                record.style.display = "";

                visibleCount++;

            } else {

                record.style.display = "none";

            }

        });


        if (emptyMessage) {

            emptyMessage.style.display =
                visibleCount === 0
                    ? "block"
                    : "none";

        }

    }


    if (searchInput) {

        searchInput.addEventListener(
            "input",
            filterRecords
        );

    }


    if (filter) {

        filter.addEventListener(
            "change",
            filterRecords
        );

    }


    const logoutButton =
        document.getElementById("logoutButton");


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
            ".records-intro",
            {
                y: 25,
                opacity: 0,
                duration: .65,
                ease: "power3.out"
            }
        );


        gsap.from(
            ".summary-card",
            {
                y: 25,
                opacity: 1,
                duration: .5,
                stagger: .1,
                delay: .15,
                ease: "power3.out"
            }
        );


        gsap.from(
            ".medical-record",
            {
                y: 20,
                opacity: 1,
                duration: .5,
                stagger: .1,
                delay: .3,
                ease: "power3.out"
            }
        );


        gsap.from(
            ".health-tip",
            {
                y: 20,
                opacity: 1,
                duration: .5,
                delay: .55,
                ease: "power3.out"
            }
        );

    }


});