

const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const mobileCloseBtn = document.getElementById("mobileCloseBtn");
const mobileNavigation = document.getElementById("mobileNavigation");
const mobileOverlay = document.getElementById("mobileOverlay");

let menuOpen = false;

function openMobileMenu() {

    if (menuOpen) return;

    menuOpen = true;

    document.body.classList.add("menu-open");

    gsap.to(mobileOverlay, {
        duration: 0.35,
        autoAlpha: 1,
        ease: "power2.out"
    });


    gsap.to(mobileNavigation, {
        duration: 0.55,
        x: "0%",
        ease: "power3.out"
    });

    gsap.fromTo(
        ".mobile-nav-list li",
        {
            x: 40,
            opacity: 0
        },
        {
            x: 0,
            opacity: 1,
            duration: 0.4,
            stagger: 0.07,
            delay: 0.15,
            ease: "power2.out"
        }
    );

  
    gsap.fromTo(
        ".mobile-auth-buttons",
        {
            y: 20,
            opacity: 0
        },
        {
            y: 0,
            opacity: 1,
            duration: 0.4,
            delay: 0.45,
            ease: "power2.out"
        }
    );

  
    gsap.to(".mobile-menu-btn span:nth-child(1)", {
        rotation: 45,
        y: 7,
        duration: 0.25
    });

    gsap.to(".mobile-menu-btn span:nth-child(2)", {
        opacity: 0,
        duration: 0.2
    });

    gsap.to(".mobile-menu-btn span:nth-child(3)", {
        rotation: -45,
        y: -7,
        duration: 0.25
    });
}


function closeMobileMenu() {

    if (!menuOpen) return;

    menuOpen = false;

    document.body.classList.remove("menu-open");

    
    gsap.to(mobileNavigation, {
        duration: 0.45,
        x: "100%",
        ease: "power3.in"
    });

    gsap.to(mobileOverlay, {
        duration: 0.3,
        autoAlpha: 0,
        ease: "power2.in"
    });

  
    gsap.to(".mobile-menu-btn span:nth-child(1)", {
        rotation: 0,
        y: 0,
        duration: 0.25
    });

    gsap.to(".mobile-menu-btn span:nth-child(2)", {
        opacity: 1,
        duration: 0.2
    });

    gsap.to(".mobile-menu-btn span:nth-child(3)", {
        rotation: 0,
        y: 0,
        duration: 0.25
    });
}



mobileMenuBtn.addEventListener("click", openMobileMenu);

mobileCloseBtn.addEventListener("click", closeMobileMenu);

mobileOverlay.addEventListener("click", closeMobileMenu);



document.addEventListener("keydown", function (event) {

    if (event.key === "Escape" && menuOpen) {
        closeMobileMenu();
    }

});




const mobileLinks = document.querySelectorAll(".mobile-nav-link");

mobileLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        closeMobileMenu();

    });

});


const currentPage =
    window.location.pathname
        .split("/")
        .pop() || "index.html";


document.querySelectorAll(".nav-link").forEach(function (link) {

    const href = link.getAttribute("href");

    if (href === currentPage) {

        document
            .querySelectorAll(".nav-link")
            .forEach(item => item.classList.remove("active"));

        link.classList.add("active");
    }

});


document.querySelectorAll(".mobile-nav-link").forEach(function (link) {

    const href = link.getAttribute("href");

    if (href === currentPage) {

        document
            .querySelectorAll(".mobile-nav-link")
            .forEach(item => item.classList.remove("active"));

        link.classList.add("active");
    }

});



gsap.from(".cardio-navbar", {
    y: -80,
    opacity: 0,
    duration: 0.8,
    ease: "power3.out"
});


gsap.from(".cardio-logo", {
    x: -30,
    opacity: 0,
    duration: 0.7,
    delay: 0.2,
    ease: "power3.out"
});


gsap.from(".cardio-nav .nav-item", {
    y: -20,
    opacity: 0,
    duration: 0.5,
    stagger: 0.08,
    delay: 0.3,
    ease: "power2.out"
});


gsap.from(".navbar-actions", {
    x: 30,
    opacity: 0,
    duration: 0.6,
    delay: 0.5,
    ease: "power3.out"
});


gsap.from(".hero-label", {
    y: 25,
    opacity: 0,
    duration: 0.7,
    delay: 0.7,
    ease: "power3.out"
});


gsap.from(".hero-content h1", {
    y: 50,
    opacity: 0,
    duration: 1,
    delay: 0.8,
    ease: "power3.out"
});


gsap.from(".hero-content p", {
    y: 30,
    opacity: 0,
    duration: 0.8,
    delay: 1,
    ease: "power3.out"
});


gsap.from(".hero-btn", {
    y: 25,
    opacity: 0,
    duration: 0.7,
    delay: 1.15,
    ease: "power3.out"
});


const heroTimeline = gsap.timeline({
    defaults: {
        ease: "power3.out"
    }
});


heroTimeline
    .from(".hero-badge", {
        y: 30,
        opacity: 0,
        duration: 0.7
    })

    .from(".hero-title", {
        y: 60,
        opacity: 0,
        duration: 1
    }, "-=0.35")

    .from(".hero-description", {
        y: 30,
        opacity: 0,
        duration: 0.7
    }, "-=0.55")

    .from(".hero-actions", {
        y: 30,
        opacity: 0,
        duration: 0.7
    }, "-=0.45")

    .from(".hero-feature", {
        y: 20,
        opacity: 0,
        duration: 0.5,
        stagger: 0.12
    }, "-=0.35")

    .from(".hero-doctor", {
        x: 100,
        opacity: 0,
        duration: 1.1
    }, "-=0.8")

    .from(".hero-floating-card", {
        y: 50,
        opacity: 0,
        duration: 0.7
    }, "-=0.5");



gsap.fromTo(
    ".hero-ecg polyline",
    {
        strokeDasharray: 1500,
        strokeDashoffset: 1500
    },
    {
        strokeDashoffset: 0,
        duration: 3,
        ease: "power2.out",
        delay: 1
    }
);



gsap.to(".hero-floating-card", {
    y: -10,
    duration: 2.2,
    repeat: -1,
    yoyo: true,
    ease: "power1.inOut"
});



gsap.to(".hero-heart-bg", {
    scale: 1.05,
    opacity: 0.38,
    duration: 2.5,
    repeat: -1,
    yoyo: true,
    ease: "power1.inOut"
});