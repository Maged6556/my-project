// ==========================
// Toggle Menu (Mobile)
// ==========================
const menuIcon = document.querySelector(".icon");
const menu = document.querySelector(".header .link ul");

menuIcon.addEventListener("click", () => {
    menu.classList.toggle("active");
});

// ==========================
// Smooth Scroll
// ==========================
document.querySelectorAll('.header a').forEach(link => {
    link.addEventListener('click', function (e) {
        e.preventDefault();

        const targetId = this.getAttribute("href");
        const targetSection = document.querySelector(targetId);

        targetSection.scrollIntoView({
            behavior: "smooth"
        });
    });
});

// ==========================
// Scroll Animation
// ==========================
const sections = document.querySelectorAll("section, .features, .services, .portfolio, .about, .contact");

window.addEventListener("scroll", () => {
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 200;
        const sectionHeight = section.offsetHeight;
        const scroll = window.scrollY;

        if (scroll >= sectionTop && scroll < sectionTop + sectionHeight) {
            section.classList.add("show");
        }
    });
});

// ==========================
// Active Link Highlight
// ==========================
const navLinks = document.querySelectorAll(".header ul li a");

window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 300;
        if (window.scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${current}`) {
            link.classList.add("active");
        }
    });
});
// ==========================
//  Scroll To Top Button
// ==========================
const scrollBtn = document.createElement("div");
scrollBtn.className = "scroll-top";
scrollBtn.innerHTML = "↑";
document.body.appendChild(scrollBtn);

window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
        scrollBtn.style.display = "block";
    } else {
        scrollBtn.style.display = "none";
    }
});

scrollBtn.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// ==========================
//  Navbar Scroll Effect
// ==========================
const header = document.querySelector(".header");

window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
});

// ==========================
//  Close Menu On Click Outside
// ==========================
document.addEventListener("click", (e) => {
    if (!menu.contains(e.target) && !menuIcon.contains(e.target)) {
        menu.classList.remove("active");
    }
});

// ==========================
//  Close Menu After Click Link
// ==========================
navLinks.forEach(link => {
    link.addEventListener("click", () => {
        menu.classList.remove("active");
    });
});

// ==========================
//  Dark Mode Toggle
// ==========================
const darkBtn = document.createElement("button");
darkBtn.innerText = "🌙";
darkBtn.style.position = "fixed";
darkBtn.style.bottom = "80px";
darkBtn.style.right = "20px";
darkBtn.style.padding = "10px";
darkBtn.style.border = "none";
darkBtn.style.borderRadius = "5px";
darkBtn.style.cursor = "pointer";
darkBtn.style.zIndex = "1000";

document.body.appendChild(darkBtn);

darkBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
});

// ==========================
//  Throttle Scroll Performance
// ==========================
let ticking = false;

window.addEventListener("scroll", () => {
    if (!ticking) {
        window.requestAnimationFrame(() => {
           
            ticking = false;
        });
        ticking = true;
    }
});