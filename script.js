
// FORM KONTAK
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    alert("Terima kasih! Pesan Anda berhasil dikirim.");

    contactForm.reset();
});

// MENU NAVIGASI MOBILE
const navLinks = document.querySelectorAll(".nav-link");
const navbarMenu = document.getElementById("navbarMenu");

navLinks.forEach(function(link) {
    link.addEventListener("click", function() {

        if (navbarMenu.classList.contains("show")) {
            bootstrap.Collapse.getOrCreateInstance(navbarMenu).hide();
        }

    });
});
