
const chars = document.querySelectorAll(".ads-craft span");
const hero = document.querySelector(".hero");

window.addEventListener("scroll", () => {
    const rect = hero.getBoundingClientRect();
    const progress = Math.min(
        Math.max(-rect.top / rect.height, 0),
        1
    );

    chars.forEach((char, i) => {
        const moveX = progress * (i + 1) * 120;
        const stretch = 1 + progress * 0.35;
        const squash = 1 - progress * 0.15;

        char.style.transform = `
        translateX(${moveX}px)
        scaleX(${squash})
        scaleY(${stretch})
      `;
    });
});


const about = document.querySelector(".about");
const title = document.querySelector(".about-title");
const text = document.querySelector(".about-text");

window.addEventListener("scroll", () => {
    const rect = about.getBoundingClientRect();
    const windowHeight = window.innerHeight;

    // Progress as section enters viewport
    const progress = Math.min(
        Math.max((windowHeight - rect.top) / (windowHeight * 0.9), 0),
        1
    );

    // Heading motion
    title.style.opacity = progress;
    title.style.transform = `
      translateY(${80 - progress * 80}px)
    `;

    // Paragraph follows slightly delayed
    text.style.opacity = Math.max(progress - 0.2, 0);
    text.style.transform = `
      translateY(${40 - progress * 40}px)
    `;
});

// services

const servicesIntro = document.querySelector(".services-intro");
const servicesTitle = document.querySelector(".services-title");

window.addEventListener("scroll", () => {
    if (!servicesIntro) return;

    const rect = servicesIntro.getBoundingClientRect();
    const vh = window.innerHeight;

    const progress = Math.min(
        Math.max((vh - rect.top) / (vh * 0.6), 0),
        1
    );

    servicesTitle.style.opacity = progress;
    servicesTitle.style.transform = `
        translateX(${-40 + progress * 40}vw)
    `;
});

// 

const servicesSection = document.querySelector(".services-intro");
const serviceItems = document.querySelectorAll(".services-list li");

window.addEventListener("scroll", () => {
    if (!servicesSection) return;

    const rect = servicesSection.getBoundingClientRect();
    const vh = window.innerHeight;

    // Use SECTION, not list
    const progress = Math.min(
        Math.max((vh - rect.top) / (vh * 1.2), 0),
        1
    );

    serviceItems.forEach((item, i) => {
        const delay = i * 0.12;
        const p = Math.min(Math.max(progress - delay, 0), 1);

        item.style.opacity = p;
        item.style.transform = `
            translateY(${24 - p * 24}px)
        `;
    });
});


// 

const workCards = document.querySelectorAll(".work-card");
const arrows = document.querySelectorAll(".arrow");

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                workCards.forEach((card, i) => {
                    setTimeout(() => {
                        card.classList.add("show");
                        if (arrows[i]) {
                            arrows[i].classList.add("show");
                        }
                    }, i * 180); // 🔥 stagger timing
                });
                observer.disconnect(); // run once
            }
        });
    },
    { threshold: 0.3 }
);

observer.observe(document.querySelector(".how-we-work"));



// rocket

const rocket = document.querySelector(".paper-rocket");

let mobileRocketFired = false;

window.addEventListener("scroll", () => {
    if (!rocket) return;

    // 📱 MOBILE BEHAVIOR
    if (window.innerWidth <= 768) {
        if (window.scrollY > window.innerHeight * 0.6 && !mobileRocketFired) {
            rocket.classList.add("fly-in");
            mobileRocketFired = true;
        }
        return;
    }

    // 💻 DESKTOP BEHAVIOR
    const scrollY = window.scrollY;
    const maxScroll = document.body.scrollHeight - window.innerHeight;
    const progress = Math.min(scrollY / maxScroll, 1);

    const startX = 200;
    const endX = -window.innerWidth - 200;
    const startY = -100;
    const endY = window.innerHeight + 200;

    const x = startX + (endX - startX) * progress;
    const y = startY + (endY - startY) * progress;

    const wobble = Math.sin(scrollY * 0.01) * 3;
    const rotation = -20 + progress * 40 + wobble;

    rocket.style.transform = `
        translate(${x}px, ${y}px)
        rotate(${rotation}deg)
    `;
});


// reviews

const reviewCards = document.querySelectorAll(".review-card");

const reviewObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = 1;
                entry.target.style.transform = "translateY(0)";
            }
        });
    },
    { threshold: 0.25 }
);

reviewCards.forEach(card => reviewObserver.observe(card));
