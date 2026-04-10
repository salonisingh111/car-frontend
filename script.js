document.addEventListener("DOMContentLoaded", () => {
    // Basic GSAP Setup if loaded
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);

        function initAnimations() {
            // Global Nav Animation
            gsap.from("nav", {
                y: -100,
                opacity: 0,
                duration: 1,
                ease: "power3.out"
            });

            // Setup Fade Up Elements
            const fadeUpElements = document.querySelectorAll('.fade-up');
            fadeUpElements.forEach((el, index) => {
                gsap.to(el, {
                    scrollTrigger: {
                        trigger: el,
                        start: "top 85%",
                        toggleActions: "play none none reverse"
                    },
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    ease: "power2.out",
                    delay: el.dataset.delay || 0
                });
            });

            // Parallax effects for hero images
            const parallaxImages = document.querySelectorAll('.parallax-img');
            parallaxImages.forEach((img) => {
                gsap.to(img, {
                    scrollTrigger: {
                        trigger: img.parentElement,
                        start: "top bottom",
                        end: "bottom top",
                        scrub: true
                    },
                    y: 50,
                    ease: "none"
                });
            });

            // Middle Showcase Car Animation
            const midCarImage = document.querySelector('.mid-car-image');
            if (midCarImage) {
                gsap.to(midCarImage, {
                    scrollTrigger: {
                        trigger: '.mid-showcase',
                        start: "top bottom",
                        end: "center center",
                        scrub: true
                    },
                    scale: 1,
                    ease: "power1.out"
                });
            }
        }

        // Check if Splash Screen exists (home page primarily)
        const splashScreen = document.querySelector('.splash-screen');
        if (splashScreen) {
            document.body.style.overflow = "hidden"; // Prevent scrolling during splash
            const tl = gsap.timeline();

            // 1. Logo and Subtitle fade in
            tl.fromTo(['.splash-logo', '.splash-subtitle'],
                { opacity: 0, scale: 0.9, y: 20 },
                { opacity: 1, scale: 1, y: 0, duration: 2, ease: "power2.out", stagger: 0.3 }
            )
            // 2. Pause, then fade out text
            .to(['.splash-logo', '.splash-subtitle'], { opacity: 0, scale: 1.1, duration: 0.8 }, "+=1.5")
            // 3. Entire splash screen slides up to reveal homepage
            .to(splashScreen, {
                y: '-100vh', 
                duration: 1.2, 
                ease: "power3.inOut",
                onComplete: () => {
                    document.body.style.overflow = "auto";
                    splashScreen.style.display = "none";
                    initAnimations(); // Trigger website logic
                }
            }, "-=0.2");
        } else {
            // Not on homepage, just init normal animations
            initAnimations();
        }

    } else {
        console.warn("GSAP not loaded. Animations will fall back to static.");
        document.querySelectorAll('.fade-up, .fade-in').forEach(el => {
            el.style.opacity = 1;
            el.style.transform = 'none';
        });
        const splashScreen = document.querySelector('.splash-screen');
        if(splashScreen) splashScreen.style.display = "none";
    }

    // Hamburger Menu Logic
    const hamburger = document.getElementById("hamburger");
    const navMenu = document.getElementById("nav-menu");

    if (hamburger && navMenu) {
        hamburger.addEventListener("click", () => {
            hamburger.classList.toggle("active");
            navMenu.classList.toggle("active");
        });

        // Close menu when clicking a link
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener("click", () => {
                hamburger.classList.remove("active");
                navMenu.classList.remove("active");
            });
        });
    }
});
