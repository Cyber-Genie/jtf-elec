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