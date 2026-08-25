document.addEventListener("DOMContentLoaded", function () {

    const loginForm =
        document.getElementById("loginForm");

    const emailInput =
        document.getElementById("loginEmail");

    const passwordInput =
        document.getElementById("loginPassword");

    const passwordToggle =
        document.getElementById("passwordToggle");

    const rememberMe =
        document.getElementById("rememberMe");

    const loginMessage =
        document.getElementById("loginMessage");

    const roleButtons =
        document.querySelectorAll(".role-btn");


    let selectedRole = "User";


    roleButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            roleButtons.forEach(function (item) {

                item.classList.remove("active");

            });


            button.classList.add("active");


            selectedRole =
                button.dataset.role;


            localStorage.setItem(
                "userRole",
                selectedRole
            );


      

            if (typeof gsap !== "undefined") {

                gsap.fromTo(
                    button,
                    {
                        scale: 0.96
                    },
                    {
                        scale: 1,
                        duration: 0.3,
                        ease: "back.out(2)"
                    }
                );

            }

        });

    });



    passwordToggle.addEventListener(
        "click",
        function () {

            const isPassword =
                passwordInput.type === "password";


            if (isPassword) {

                passwordInput.type =
                    "text";

                passwordToggle.innerHTML =
                    '<i class="bi bi-eye-slash"></i>';

                passwordToggle
                    .setAttribute(
                        "aria-label",
                        "Hide password"
                    );

            } else {

                passwordInput.type =
                    "password";

                passwordToggle.innerHTML =
                    '<i class="bi bi-eye"></i>';

                passwordToggle
                    .setAttribute(
                        "aria-label",
                        "Show password"
                    );

            }

        }
    );



    loginForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();


            const email =
                emailInput.value.trim();

            const password =
                passwordInput.value.trim();



            if (!email || !password) {

                loginMessage.textContent =
                    "Please enter your email and password.";

                return;

            }


            if (password.length < 6) {

                loginMessage.textContent =
                    "Password must contain at least 6 characters.";

                return;

            }



            localStorage.setItem(
                "userEmail",
                email
            );


            localStorage.setItem(
                "userRole",
                selectedRole
            );


            localStorage.setItem(
                "isLoggedIn",
                "true"
            );



            if (rememberMe.checked) {

                localStorage.setItem(
                    "rememberMe",
                    "true"
                );

            } else {

                localStorage.removeItem(
                    "rememberMe"
                );

            }


           

            loginMessage.style.color =
                "#ed3853";

            loginMessage.textContent =
                "Login successful. Welcome back!";


           

            const loginButton =
                document.querySelector(
                    ".login-submit"
                );


            if (typeof gsap !== "undefined") {

                gsap.timeline()

                    .to(
                        loginButton,
                        {
                            scale: 0.96,
                            duration: 0.12
                        }
                    )

                    .to(
                        loginButton,
                        {
                            scale: 1,
                            duration: 0.35,
                            ease: "back.out(2)"
                        }
                    );

            }


       
             
            
             
             if (selectedRole === "Admin") {
                  window.location.href = "admin-dashboard.html";
              } else {
                  window.location.href = "user-dashboard.html";
              }
             

        }
    );



    const savedEmail =
        localStorage.getItem("userEmail");

    const savedRole =
        localStorage.getItem("userRole");


    if (
        savedEmail &&
        localStorage.getItem("rememberMe") === "true"
    ) {

        emailInput.value =
            savedEmail;

        rememberMe.checked =
            true;

    }


    if (savedRole) {

        selectedRole =
            savedRole;


        roleButtons.forEach(
            function (button) {

                if (
                    button.dataset.role ===
                    savedRole
                ) {

                    roleButtons.forEach(
                        function (item) {

                            item.classList.remove(
                                "active"
                            );

                        }
                    );


                    button.classList.add(
                        "active"
                    );

                }

            }
        );

    }


    

    if (typeof gsap !== "undefined") {

        const animation =
            gsap.timeline({
                defaults: {
                    ease: "power3.out"
                }
            });


        animation

            .from(
                ".login-card",
                {
                    y: 45,
                    opacity: 0,
                    scale: 0.97,
                    duration: 0.8
                }
            )

            .from(
                ".login-logo",
                {
                    y: 15,
                    opacity: 0,
                    duration: 0.5
                },
                "-=0.45"
            )

            .from(
                ".login-header",
                {
                    y: 20,
                    opacity: 0,
                    duration: 0.55
                },
                "-=0.3"
            )

            .from(
                ".role-switch",
                {
                    y: 15,
                    opacity: 0,
                    duration: 0.4
                },
                "-=0.25"
            )

            .from(
                ".form-group",
                {
                    y: 15,
                    opacity: 0,
                    duration: 0.4,
                    stagger: 0.1
                },
                "-=0.2"
            )

            .from(
                ".login-options",
                {
                    opacity: 0,
                    duration: 0.35
                },
                "-=0.15"
            )

            .from(
                ".login-submit",
                {
                    y: 12,
                    opacity: 1,
                    duration: 0.4
                },
                "-=0.15"

            
            );



      

        gsap.to(
            ".login-decoration-one",
            {
                rotation: 8,
                duration: 3,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut"
            }
        );


        gsap.to(
            ".login-decoration-two",
            {
                y: -12,
                duration: 2.5,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut"
            }
        );

    }

});