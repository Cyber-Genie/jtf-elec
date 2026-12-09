console.log("JTF ELEC JavaScript connected!");

const menuButton = document.querySelector(".menu-toggle");
console.log(menuButton);

menuButton.addEventListener("click", function() {
    navLinks.classList.toggle("is-open");

    const isOpen = navLinks.classList.contains("is-open");
    menuButton.setAttribute("aria-expanded", isOpen);
    menuButton.textContent = isOpen ? "×" : "☰";
});

const navLinks = document.querySelector("#mobile-menu");
console.log(navLinks);

const menuLinks = navLinks.querySelectorAll("a");
console.log(menuLinks);

document.addEventListener("click", function(event) {

    if (
        navLinks.classList.contains("is-open") &&
        !navLinks.contains(event.target) &&
        !menuButton.contains(event.target)
    ) {
        navLinks.classList.remove("is-open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.textContent = "☰";
    }

});

menuLinks.forEach(function(link) {
    link.addEventListener("click", function() {
        navLinks.classList.remove("is-open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.textContent = "☰";
    });
});

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        navLinks.classList.remove("is-open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.textContent = "☰";
    }

});

document.querySelectorAll(".category-card").forEach((card) => {
    card.addEventListener("toggle", () => {
        if (!card.open) return;

        const endTime = performance.now() + 450;

        function followCard() {
            if (!card.open) return;

            const distance =
                card.getBoundingClientRect().bottom -
                window.innerHeight + 12;

            if (distance > 0) {
                window.scrollBy({
                    top: distance,
                    behavior: "instant"
                });
            }

            if (performance.now() < endTime) {
                requestAnimationFrame(followCard);
            }
        }

        requestAnimationFrame(followCard);
    });
});

const revealPoint = document.querySelector(".reveal-target");

document.addEventListener("scrollend", () => {

    if (window.innerWidth > 600) return;

    if (document.querySelector(".category-card[open]")) return;

    const target =
        revealPoint.getBoundingClientRect().top + window.scrollY;

    const position = window.scrollY;

    if (position <= 10 || position >= target - 10) return;

    window.scrollTo({
        top: position < target * 0.4 ? 0 : target,
        behavior: "smooth"
    });

});