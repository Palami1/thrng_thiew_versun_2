// ===================================================
// Luang Prabang Tourism - Premium Scroll Animations
// (ອະນິເມຊັນເວລາເລື່ອນໜ້າຈໍສຳລັບເວັບໄຊທ່ອງທ່ຽວຫຼວງພະບາງ)
// ===================================================

// --- 1. Header: Sticky + Active Nav Link (ເຮັດໃຫ້ເມນູຕິດຢູ່ດ້ານເທິງ ແລະ ປ່ຽນແຖບເມນູປັດຈຸບັນ) ---
const header = document.querySelector("header");
const menuIcon = document.querySelector("#menu-icon");
const navbar = document.querySelector(".navbar");
const navLinks = document.querySelectorAll(".navbar li a");
const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {
    header.classList.toggle("sticky", window.scrollY > 100);

    let current = "";
    sections.forEach((section) => {
        const sectionTop = section.offsetTop;
        if (window.scrollY >= sectionTop - 200) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach((link) => {
        link.classList.remove("active");
        if (link.getAttribute("href") && link.getAttribute("href").includes(current)) {
            link.classList.add("active");
        }
    });
});

// --- 2. Mobile Menu Toggle (ສະຫຼັບການສະແດງເມນູສຳລັບໜ້າຈໍມືຖື) ---
menuIcon.addEventListener("click", () => {
    menuIcon.classList.toggle("bx-x");
    navbar.classList.toggle("open");
});

navLinks.forEach(link => {
    link.addEventListener("click", () => {
        menuIcon.classList.remove("bx-x");
        navbar.classList.remove("open");
    });
});

// --- 3. Scroll Reveal with Intersection Observer (ເຮັດໃຫ້ອົງປະກອບສະແດງຂຶ້ນມາເມື່ອເລື່ອນໜ້າຈໍໄປຮອດ) ---
const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -60px 0px"
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target); // animate only once
        }
    });
}, observerOptions);

// --- 3a. Home Text: staggered cascade ---
const homeSubTitle = document.querySelector(".home-text .sub-title");
const homeH1 = document.querySelector(".home-text h1");
const homeP = document.querySelector(".home-text p");
const homeCta = document.querySelector(".home-text .cta-btns");

[homeSubTitle, homeH1, homeP, homeCta].forEach((el, i) => {
    if (el) {
        el.classList.add("reveal", "reveal-up");
        el.style.transitionDelay = `${i * 0.18}s`;
        observer.observe(el);
    }
});

// --- 3b. Stats counter items ---
document.querySelectorAll(".stat-item").forEach((el, i) => {
    el.classList.add("reveal", "reveal-up");
    el.style.transitionDelay = `${i * 0.15}s`;
    observer.observe(el);
});

// --- 3c. Section title animations ---
document.querySelectorAll(".section-title").forEach(el => {
    el.classList.add("reveal", "reveal-up");
    observer.observe(el);
});

// --- 3d. Destination cards: scale + stagger ---
document.querySelectorAll(".dest-card").forEach((card, i) => {
    card.classList.add("reveal", "reveal-up");
    card.style.transitionDelay = `${(i % 4) * 0.12}s`; // stagger in rows of 4
    observer.observe(card);
});

// --- 3e. Detail sections: image + text + feature list items ---
document.querySelectorAll(".detail-section").forEach(section => {
    const img = section.querySelector(".detail-img");
    const text = section.querySelector(".detail-text");
    const isReverse = section.querySelector(".detail-container.reverse");

    if (img) {
        img.classList.add("reveal", isReverse ? "reveal-right" : "reveal-left");
        observer.observe(img);
    }
    if (text) {
        text.classList.add("reveal", isReverse ? "reveal-left" : "reveal-right");
        text.style.transitionDelay = "0.15s";
        observer.observe(text);
    }

    // Stagger each feature list item
    section.querySelectorAll(".features li").forEach((li, i) => {
        li.classList.add("reveal", "reveal-up");
        li.style.transitionDelay = `${0.25 + i * 0.1}s`;
        observer.observe(li);
    });
});

// --- 3f. Culture section ---
const cultureImg = document.querySelector(".culture-img");
const cultureText = document.querySelector(".culture-text");
if (cultureImg) {
    cultureImg.classList.add("reveal", "reveal-right");
    observer.observe(cultureImg);
}
if (cultureText) {
    cultureText.classList.add("reveal", "reveal-left");
    cultureText.style.transitionDelay = "0.15s";
    observer.observe(cultureText);
}

// --- 3g. About section ---
const aboutImg = document.querySelector(".about-img");
const aboutInfo = document.querySelector(".about-info");
if (aboutImg) {
    aboutImg.classList.add("reveal", "reveal-left");
    observer.observe(aboutImg);
}
if (aboutInfo) {
    aboutInfo.classList.add("reveal", "reveal-right");
    aboutInfo.style.transitionDelay = "0.2s";
    observer.observe(aboutInfo);
}

// About personal detail items stagger
document.querySelectorAll(".personal-details .detail-item").forEach((el, i) => {
    el.classList.add("reveal", "reveal-up");
    el.style.transitionDelay = `${0.35 + i * 0.12}s`;
    observer.observe(el);
});

// --- 3h. Newsletter card ---
const newsletter = document.querySelector(".newsletter-card");
if (newsletter) {
    newsletter.classList.add("reveal", "reveal-scale");
    observer.observe(newsletter);
}

// --- 3i. Footer columns ---
document.querySelectorAll(".footer-grid > div").forEach((col, i) => {
    col.classList.add("reveal", "reveal-up");
    col.style.transitionDelay = `${i * 0.12}s`;
    observer.observe(col);
});

// Footer bottom
const footerBottom = document.querySelector(".footer-bottom");
if (footerBottom) {
    footerBottom.classList.add("reveal", "reveal-fade");
    footerBottom.style.transitionDelay = "0.5s";
    observer.observe(footerBottom);
}

// --- 4. Number Counter Animation for Stats (ສ້າງອະນິເມຊັນນັບຕົວເລກໃນພາກສ່ວນສະຖິຕິ) ---
function animateCounter(el, target, duration = 1500) {
    let start = 0;
    const isPercent = target.includes("%");
    const isPlus = target.includes("+");
    const num = parseInt(target);
    const step = num / (duration / 16);
    
    const timer = setInterval(() => {
        start += step;
        if (start >= num) {
            clearInterval(timer);
            el.textContent = target;
        } else {
            el.textContent = Math.floor(start) + (isPlus ? "+" : isPercent ? "%" : "");
        }
    }, 16);
}

const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const h3 = entry.target.querySelector("h3");
            if (h3) {
                const original = h3.textContent;
                animateCounter(h3, original);
            }
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll(".stat-item").forEach(el => statsObserver.observe(el));
