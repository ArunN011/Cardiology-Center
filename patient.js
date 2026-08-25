document.addEventListener("DOMContentLoaded", function () {

    const sidebar =
        document.getElementById("adminSidebar");

    const overlay =
        document.getElementById("sidebarOverlay");

    const menuButton =
        document.getElementById("mobileMenuBtn");

    const logoutButton =
        document.getElementById("logoutButton");

    const searchInput =
        document.getElementById("patientSearch");

    const statusFilter =
        document.getElementById("statusFilter");

    const tableRows =
        document.querySelectorAll(
            "#patientTableBody tr"
        );

    const mobileList =
        document.getElementById(
            "mobilePatientList"
        );

    const noResults =
        document.getElementById("noResults");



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

        menuButton.setAttribute(
            "aria-label",
            "Close navigation"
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

        menuButton.setAttribute(
            "aria-label",
            "Open navigation"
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

            if (
                event.key === "Escape"
            ) {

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




    function createMobileCards() {

        mobileList.innerHTML = "";


        tableRows.forEach(function (row) {

            const cells =
                row.querySelectorAll("td");

            if (cells.length < 7) {
                return;
            }


            const patientInfo =
                cells[0]
                    .querySelector(
                        ".patient-info"
                    );


            const name =
                patientInfo
                    .querySelector(
                        "strong"
                    )
                    .textContent
                    .trim();


            const email =
                patientInfo
                    .querySelector(
                        "span"
                    )
                    .textContent
                    .trim();


            const patientId =
                cells[1]
                    .textContent
                    .trim();


            const age =
                cells[2]
                    .textContent
                    .trim();


            const condition =
                cells[3]
                    .textContent
                    .trim();


            const visit =
                cells[4]
                    .textContent
                    .trim();


            const status =
                row.dataset.status;


            const statusText =
                cells[5]
                    .textContent
                    .trim();


            const card =
                document.createElement(
                    "div"
                );


            card.className =
                "mobile-patient-card";


            card.dataset.name =
                name.toLowerCase();


            card.dataset.status =
                status;


            card.innerHTML = `

                <div class="mobile-patient-top">

                    <div class="mobile-patient-info">

                        <div class="mobile-patient-avatar">

                            <i class="bi bi-person-fill"></i>

                        </div>


                        <div class="mobile-patient-name">

                            <strong>
                                ${name}
                            </strong>

                            <span>
                                ${email}
                            </span>

                        </div>

                    </div>


                    <span class="status ${status}">
                        ${statusText}
                    </span>

                </div>


                <div class="mobile-patient-details">

                    <div class="mobile-detail">

                        <span>
                            Patient ID
                        </span>

                        <strong>
                            ${patientId}
                        </strong>

                    </div>


                    <div class="mobile-detail">

                        <span>
                            Age
                        </span>

                        <strong>
                            ${age} Years
                        </strong>

                    </div>


                    <div class="mobile-detail">

                        <span>
                            Condition
                        </span>

                        <strong>
                            ${condition}
                        </strong>

                    </div>


                    <div class="mobile-detail">

                        <span>
                            Last Visit
                        </span>

                        <strong>
                            ${visit}
                        </strong>

                    </div>

                </div>


                <div class="mobile-patient-footer">

                    <span
                        style="
                            color:#98a4b2;
                            font-size:9px;
                        "
                    >
                        Patient Details
                    </span>


                    <a
                        href="error.html"
                        class="action-btn"
                        aria-label="View patient"
                    >
                        <i class="bi bi-arrow-right"></i>
                    </a>

                </div>

            `;


            mobileList.appendChild(card);

        });

    }


    createMobileCards();



    function filterPatients() {

        const searchValue =
            searchInput.value
                .trim()
                .toLowerCase();


        const selectedStatus =
            statusFilter.value;


        let visibleCount = 0;



        tableRows.forEach(
            function (row) {

                const name =
                    row.dataset.name
                        .toLowerCase();


                const status =
                    row.dataset.status;


                const matchesSearch =
                    name.includes(
                        searchValue
                    );


                const matchesStatus =
                    selectedStatus === "all" ||
                    status === selectedStatus;


                const visible =
                    matchesSearch &&
                    matchesStatus;


                row.style.display =
                    visible
                        ? ""
                        : "none";


                if (visible) {
                    visibleCount++;
                }

            }
        );



        const mobileCards =
            mobileList.querySelectorAll(
                ".mobile-patient-card"
            );


        mobileCards.forEach(
            function (card) {

                const name =
                    card.dataset.name;


                const status =
                    card.dataset.status;


                const matchesSearch =
                    name.includes(
                        searchValue
                    );


                const matchesStatus =
                    selectedStatus === "all" ||
                    status === selectedStatus;


                const visible =
                    matchesSearch &&
                    matchesStatus;


                card.style.display =
                    visible
                        ? ""
                        : "none";

            }
        );


        noResults.style.display =
            visibleCount === 0
                ? "block"
                : "none";

    }


    searchInput.addEventListener(
        "input",
        filterPatients
    );


    statusFilter.addEventListener(
        "change",
        filterPatients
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



    const savedEmail =
        localStorage.getItem(
            "userEmail"
        );


    if (savedEmail) {

        let displayName =
            savedEmail
                .split("@")[0];


        displayName =
            displayName
                .replace(/[0-9]/g, "")
                .replace(
                    /[^a-zA-Z]/g,
                    ""
                );


        if (displayName.length > 0) {

            displayName =
                displayName.charAt(0)
                .toUpperCase() +
                displayName.slice(1);

        } else {

            displayName = "Admin";

        }


        document.getElementById(
            "adminName"
        ).textContent =
            displayName;


        document.getElementById(
            "headerAdminName"
        ).textContent =
            displayName;

    }

});