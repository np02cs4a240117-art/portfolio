/** 
 * Handles skill section animation when it enters the viewport.
 * @param {IntersectionObserverEntry[]} entries
 * @param {IntersectionObserver} observer
 * @returns {void}
 */
function handleSkills(entries, observer) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {

            /** @type {HTMLElement} */
            document.getElementById('html').style.width = '80%';

            /** @type {HTMLElement} */
            document.getElementById('css').style.width = '70%';

            /** @type {HTMLElement} */
            document.getElementById('js').style.width = '65%';

            /** @type {HTMLElement} */
            entry.target.classList.add('visible');

            observer.unobserve(entry.target);
        }
    });
}

/** @type {IntersectionObserver} */
const skillsObserver = new IntersectionObserver(handleSkills, {
    threshold: 0.5
});

/** @type {HTMLElement} */
skillsObserver.observe(document.getElementById('skills'));

/** @type {HTMLButtonElement} */
const themeBtn = document.getElementById("themeToggle");

/**
 * Toggles dark mode theme on click.
 * @returns {void}
 */
themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    /** @type {string} */
    themeBtn.textContent = document.body.classList.contains("dark-mode")
        ? "☀️"
        : "🌙";
});

/** @type {HTMLButtonElement} */
const topBtn = document.getElementById("backToTop");

/**
 * Shows/hides the Back To Top button during scrolling.
 * @returns {void}
 */
window.addEventListener("scroll", () => {
    topBtn.style.display = window.scrollY > 200 ? "block" : "none";
});

/**
 * Scrolls smoothly to the top of the page.
 * @returns {void}
 */
topBtn.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

/**
 * Handles form submission, validates fields, and saves data.
 * @param {MouseEvent} e
 * @returns {void}
 */
document.getElementById("snd").addEventListener("click", (e) => {
    e.preventDefault();

    /** @type {string} */
    const name = document.getElementById("name").value.trim();

    /** @type {string} */
    const email = document.getElementById("email").value.trim();

    /** @type {string} */
    const message = document.getElementById("message").value.trim();

    /** @type {HTMLElement} */
    const msgBox = document.getElementById("formMsg");

    if (!name || !email || !message) {
        msgBox.textContent = "Please fill all fields!";
        msgBox.style.color = "red";
        return;
    }

    localStorage.setItem("formName", name);
    localStorage.setItem("formEmail", email);
    localStorage.setItem("formMessage", message);

    window.location.href = "form-details.html";
});

/** @type {HTMLCanvasElement} */
const canvas = document.getElementById("myCanvas");

/** @type {CanvasRenderingContext2D} */
const ctx = canvas.getContext("2d");

/** Draws background rectangle */
ctx.fillStyle = "#6ec8ff";
ctx.fillRect(40, 40, 220, 80);

/** Draws text */
ctx.fillStyle = "#0f172a";
ctx.font = "16px Arial";
ctx.fillText("PORTFOLIO", 10, 25);
ctx.fillText("IT'S ME AMIT GANGAI !!!", 60, 80);

/** @type {number} */
let slideIndex = 1;

showSlides(slideIndex);

/**
 * Moves the slideshow forward/backward.
 * @param {number} n
 * @returns {void}
 */
function plusSlides(n) {
    showSlides(slideIndex += n);
}

/**
 * Changes the slideshow to a specific slide.
 * @param {number} n
 * @returns {void}
 */
function currentSlide(n) {
    showSlides(slideIndex = n);
}

/**
 * Shows the correct slide and updates dots.
 * @param {number} n
 * @returns {void}
 */
function showSlides(n) {
    /** @type {HTMLCollectionOf<HTMLElement>} */
    const slides = document.getElementsByClassName("mySlides");

    /** @type {HTMLCollectionOf<HTMLElement>} */
    const dots = document.getElementsByClassName("dot");

    if (n > slides.length) slideIndex = 1;
    if (n < 1) slideIndex = slides.length;

    for (let slide of slides) {
        slide.style.display = "none";
    }

    for (let dot of dots) {
        dot.classList.remove("active");
    }

    slides[slideIndex - 1].style.display = "block";
    dots[slideIndex - 1].classList.add("active");
}
