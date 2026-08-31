// ================= MOBILE MENU =================

const menuBtn = document.getElementById("menuBtn");

const navMenu = document.getElementById("navMenu");


menuBtn.addEventListener("click", function () {

    navMenu.classList.toggle("active");

});


document.querySelectorAll("#navMenu a").forEach(function (link) {

    link.addEventListener("click", function () {

        navMenu.classList.remove("active");

    });

});


// ================= CONTACT FORM =================

const contactForm =
    document.getElementById("contactForm");


contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    alert(
        "Thank you for contacting me! " +
        "Your message has been submitted."
    );

    contactForm.reset();

});


// ================= PROJECT PLACEHOLDER =================

function comingSoon(event) {

    event.preventDefault();

    alert(
        "Add your Expense Tracker GitHub or Live Demo link here."
    );

}