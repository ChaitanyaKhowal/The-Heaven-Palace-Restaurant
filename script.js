/* ==================================================
   THE HEAVEN PALACE
   script.js
   Premium Restaurant Website
================================================== */

document.addEventListener("DOMContentLoaded", () => {

    initLoader();
    initStickyNavbar();
    initMobileMenu();
    initScrollToTop();
    initScrollReveal();
    initCounters();
    initTestimonialSlider();
    initSmoothScrolling();
    initActiveNavLinks();

});

/* ==================================================
   LOADER
================================================== */

function initLoader() {

    const loader = document.getElementById("loader");

    window.addEventListener("load", () => {

        setTimeout(() => {

            loader.classList.add("loader-hide");

            setTimeout(() => {

                loader.style.display = "none";

            }, 600);

        }, 1200);

    });

}

/* ==================================================
   STICKY NAVBAR
================================================== */

function initStickyNavbar() {

    const header = document.querySelector(".header");

    window.addEventListener("scroll", () => {

        if (window.scrollY > 80) {

            header.classList.add("scrolled");

        } else {

            header.classList.remove("scrolled");
        }
    });

}

/* ==================================================
   MOBILE MENU
================================================== */

function initMobileMenu() {

    const hamburger = document.querySelector(".hamburger");
    const navLinks = document.querySelector(".nav-links");

    if (!hamburger || !navLinks) return;

    hamburger.addEventListener("click", () => {

        hamburger.classList.toggle("active");
        navLinks.classList.toggle("active");

        document.body.style.overflow =
            navLinks.classList.contains("active")
                ? "hidden"
                : "auto";
    });

    document.querySelectorAll(".nav-links a")
        .forEach(link => {

            link.addEventListener("click", () => {

                hamburger.classList.remove("active");
                navLinks.classList.remove("active");

                document.body.style.overflow = "auto";
            });

        });

}

/* ==================================================
   SMOOTH SCROLLING
================================================== */

function initSmoothScrolling() {

    document.querySelectorAll(
        '.navbar a[href^="#"]'
    )
        .forEach(anchor => {

            anchor.addEventListener("click", function (e) {

                const targetId = this.getAttribute("href");

                if (targetId === "#") return;

                const target = document.querySelector(targetId);

                if (!target) return;

                e.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            });

        });

}

/* ==================================================
   SCROLL TO TOP
================================================== */

function initScrollToTop() {

    const scrollBtn = document.getElementById("scrollTop");

    if (!scrollBtn) return;

    window.addEventListener("scroll", () => {

        if (window.scrollY > 400) {

            scrollBtn.classList.add("show");

        } else {

            scrollBtn.classList.remove("show");
        }

    });

    scrollBtn.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}

/* ==================================================
   SCROLL REVEAL ANIMATION
================================================== */

function initScrollReveal() {

    const reveals = document.querySelectorAll(".reveal");

    if (!reveals.length) return;

    const observer = new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("active");

                    observer.unobserve(entry.target);
                }

            });

        },

        {
            threshold: 0.15
        }

    );

    reveals.forEach(item => observer.observe(item));

}

/* ==================================================
   COUNTER ANIMATION
================================================== */

function initCounters() {

    const counters = document.querySelectorAll(".counter");

    if (!counters.length) return;

    const counterObserver = new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (!entry.isIntersecting) return;

                const counter = entry.target;
                const target = parseInt(counter.dataset.target);
                const speed = 200;

                let current = 0;

                const updateCounter = () => {

                    const increment = Math.ceil(target / speed);

                    current += increment;

                    if (current < target) {

                        counter.innerText = current.toLocaleString();

                        requestAnimationFrame(updateCounter);

                    } else {

                        counter.innerText =
                            target.toLocaleString() + "+";
                    }

                };

                updateCounter();

                counterObserver.unobserve(counter);

            });

        },

        {
            threshold: 0.5
        }

    );

    counters.forEach(counter =>
        counterObserver.observe(counter)
    );

}

/* ==================================================
   TESTIMONIAL SLIDER
================================================== */

function initTestimonialSlider() {

    const testimonials =
        document.querySelectorAll(".testimonial");

    if (!testimonials.length) return;

    let currentIndex = 0;

    const showSlide = index => {

        testimonials.forEach(item =>
            item.classList.remove("active")
        );

        testimonials[index].classList.add("active");
    };

    showSlide(currentIndex);

    setInterval(() => {

        currentIndex++;

        if (currentIndex >= testimonials.length) {

            currentIndex = 0;
        }

        showSlide(currentIndex);

    }, 5000);

}

/* ==================================================
   ACTIVE NAVIGATION LINK
================================================== */

function initActiveNavLinks() {

   const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-links a");

if (!sections.length) return;

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop =
            section.offsetTop - 140;

        const sectionHeight =
            section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY <
            sectionTop + sectionHeight
        ) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        const href = link.getAttribute("href");

        if (href === `#${current}`) {

            link.classList.add("active");
        }

    });

});

}


/* ==================================================
   LAZY IMAGE FADE-IN
================================================== */

const images = document.querySelectorAll("img");

if (images.length) {

    images.forEach(img => {

        img.addEventListener("load", () => {

            img.classList.add("loaded");

        });

    });

}

/* ==================================================
   HEADER SHADOW ON SCROLL
================================================== */

window.addEventListener("scroll", () => {

    const navbar =
        document.querySelector(".navbar");

    if (!navbar) return;

    if (window.scrollY > 100) {

        navbar.style.boxShadow =
            "0 10px 30px rgba(0,0,0,0.15)";

    } else {

        navbar.style.boxShadow = "none";
    }

});

/* ==================================================
   CONTACT FORM DEMO SUBMISSION
================================================== */

const contactForm =
    document.querySelector(".contact-form");

if (contactForm) {

    contactForm.addEventListener("submit", () => {

        const submitBtn =
            contactForm.querySelector("button");

        submitBtn.innerText = "Sending...";

    });

}

/* ==================================================
   PERFORMANCE OPTIMIZATION
================================================== */

let resizeTimer;

window.addEventListener("resize", () => {

    clearTimeout(resizeTimer);

    resizeTimer = setTimeout(() => {

        console.log("Layout updated");

    }, 250);

});

/* ==================================================
   CONSOLE BRANDING
================================================== */

console.log(
    "%cThe Heaven Palace",
    "color:#d4af37;font-size:24px;font-weight:bold;"
);

console.log(
    "%cPremium Family Restaurant & Cafe",
    "color:white;font-size:14px;"
);


/* ========================================
   ORDER NOW Zomato & Swiggy Integration
========================================= */

const orderBtn = document.getElementById("openOrderModal");
const orderModal = document.getElementById("orderModal");
const closeModal = document.querySelector(".close-modal");

orderBtn.addEventListener("click", function (e) {

    e.preventDefault();

    this.blur();

    orderModal.classList.add("show");
});

closeModal.addEventListener("click", function () {
    orderModal.classList.remove("show");
});

window.addEventListener("click", function (e) {
    if (e.target === orderModal) {
        orderModal.classList.remove("show");
    }
});

/* ==================================================
   END OF SCRIPT.JS
================================================== */