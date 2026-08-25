document.addEventListener("DOMContentLoaded", function () {


    const registerForm =
        document.getElementById("registerForm");


    const fullName =
        document.getElementById("fullName");

    const email =
        document.getElementById("registerEmail");

    const phone =
        document.getElementById("phoneNumber");

    const password =
        document.getElementById("registerPassword");

    const confirmPassword =
        document.getElementById("confirmPassword");

    const terms =
        document.getElementById("termsCheck");

    const message =
        document.getElementById("registerMessage");



    const passwordButtons =
        document.querySelectorAll(
            ".register-password-toggle"
        );


    passwordButtons.forEach(function (button) {

        button.addEventListener(
            "click",
            function () {

                const targetId =
                    button.dataset.target;

                const target =
                    document.getElementById(targetId);


                if (target.type === "password") {

                    target.type = "text";

                    button.innerHTML =
                        '<i class="bi bi-eye-slash"></i>';

                } else {

                    target.type = "password";

                    button.innerHTML =
                        '<i class="bi bi-eye"></i>';

                }

            }
        );

    });

    registerForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();


            document
                .querySelectorAll(".field-error")
                .forEach(function (error) {

                    error.textContent = "";

                });


            message.textContent = "";



            let valid = true;

            if (
                fullName.value.trim().length < 3
            ) {

                document.getElementById(
                    "nameError"
                ).textContent =
                    "Please enter your full name.";

                valid = false;

            }

            const emailPattern =
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


            if (
                !emailPattern.test(
                    email.value.trim()
                )
            ) {

                document.getElementById(
                    "emailError"
                ).textContent =
                    "Please enter a valid email address.";

                valid = false;

            }


            const phonePattern =
                /^[0-9+\-\s]{10,15}$/;


            if (
                !phonePattern.test(
                    phone.value.trim()
                )
            ) {

                document.getElementById(
                    "phoneError"
                ).textContent =
                    "Please enter a valid phone number.";

                valid = false;

            }


            if (password.value.length < 6) {

                document.getElementById(
                    "passwordError"
                ).textContent =
                    "Password must contain at least 6 characters.";

                valid = false;

            }


            if (
                password.value !==
                confirmPassword.value
            ) {

                document.getElementById(
                    "confirmError"
                ).textContent =
                    "Passwords do not match.";

                valid = false;

            }

            if (!terms.checked) {

                document.getElementById(
                    "termsError"
                ).textContent =
                    "Please accept the Terms & Conditions.";

                valid = false;

            }



            if (!valid) {

                gsap.fromTo(
                    ".register-card",
                    {
                        x: -5
                    },
                    {
                        x: 5,
                        duration: .08,
                        repeat: 5,
                        yoyo: true,
                        clearProps: "x"
                    }
                );

                return;

            }

            message.textContent =
                "Account created successfully!";


            message.style.color =
                "#ed3853";


            const button =
                document.querySelector(
                    ".register-submit"
                );


            gsap.timeline()

                .to(
                    button,
                    {
                        scale: .96,
                        duration: .12
                    }
                )

                .to(
                    button,
                    {
                        scale: 1,
                        duration: .35,
                        ease: "back.out(2)"
                    }
                );




            setTimeout(function () {

                window.location.href =
                    "login.html";

            }, 1200);

        }
    );



    if (typeof gsap !== "undefined") {

        const timeline =
            gsap.timeline({
                defaults: {
                    ease: "power3.out"
                }
            });


        timeline

            .from(
                ".register-card",
                {
                    y: 45,
                    opacity: 0,
                    scale: .97,
                    duration: .8
                }
            )

            .from(
                ".register-logo",
                {
                    y: 15,
                    opacity: 0,
                    duration: .45
                },
                "-=.4"
            )

            .from(
                ".register-header",
                {
                    y: 18,
                    opacity: 0,
                    duration: .45
                },
                "-=.25"
            )

            .from(
                ".register-form-group",
                {
                    y: 12,
                    opacity: 0,
                    duration: .35,
                    stagger: .06
                },
                "-=.2"
            )

            .from(
                ".register-submit",
                {
                    y: 12,
                    opacity: 1,
                    duration: .4
                },
                "-=.15"
            );



        gsap.to(
            ".register-decoration-one",
            {
                rotation: 8,
                duration: 3,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut"
            }
        );


        gsap.to(
            ".register-decoration-two",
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