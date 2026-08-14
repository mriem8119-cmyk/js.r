

var themeButton = document.getElementById("theme-toggle-button");
var html = document.documentElement;

themeButton.addEventListener("click", function () {
    html.classList.toggle("dark");
});


var sections = document.querySelectorAll("section");
var navLinks = document.querySelectorAll("#header a");


window.addEventListener("scroll", function () {

    let currentSection = "";

    sections.forEach(function (section) {

        let sectionTop = section.offsetTop;
        let sectionHeight = section.offsetHeight;

        if (window.scrollY >= sectionTop - 150) {
            currentSection = section.getAttribute("id");
        }

    });


    navLinks.forEach(function (link) {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }

    });

});



var filterButtons = document.querySelectorAll(".portfolio-filter");
var portfolioItems = document.querySelectorAll(".portfolio-item");


filterButtons.forEach(function (button) {

    button.addEventListener("click", function () {


        filterButtons.forEach(function (btn) {

            btn.classList.remove(
                "active",
                "bg-linear-to-r",
                "from-primary",
                "to-secondary",
                "text-white"
            );

            btn.classList.add(
                "bg-white",
                "text-slate-600"
            );

            btn.setAttribute("aria-pressed", "false");

        });


        button.classList.add(
            "active",
            "bg-linear-to-r",
            "from-primary",
            "to-secondary",
            "text-white"
        );

        button.classList.remove(
            "bg-white",
            "text-slate-600"
        );

        button.setAttribute("aria-pressed", "true");


        let filterValue = button.getAttribute("data-filter");


        
        portfolioItems.forEach(function (item) {

            let category = item.getAttribute("data-category");


            if (filterValue === "all" || filterValue === category) {

                item.style.display = "block";

            } else {

                item.style.display = "none";

            }

        });

    });

});


let testimonialCarousel = document.getElementById("testimonials-carousel");
let nextTestimonial = document.getElementById("next-testimonial");
let prevTestimonial = document.getElementById("prev-testimonial");

let testimonialCards = document.querySelectorAll(".testimonial-card");

let currentIndex = 0;

let cardWidth = testimonialCards[0].offsetWidth;


nextTestimonial.addEventListener("click", function () {

    if (currentIndex < testimonialCards.length - 1) {
        currentIndex++;

        testimonialCarousel.style.transform =
            `translateX(${currentIndex * cardWidth}px)`;
    }

});


prevTestimonial.addEventListener("click", function () {

    if (currentIndex > 0) {
        currentIndex--;

        testimonialCarousel.style.transform =
            `translateX(${currentIndex * cardWidth}px)`;
    }

});


let settingsToggle = document.getElementById("settings-toggle");
let settingsSidebar = document.getElementById("settings-sidebar");
let closeSettings = document.getElementById("close-settings");



settingsToggle.addEventListener("click", function () {

    settingsSidebar.classList.remove("translate-x-full");
    settingsToggle.setAttribute("aria-expanded", "true");

});



closeSettings.addEventListener("click", function () {

    settingsSidebar.classList.add("translate-x-full");
    settingsToggle.setAttribute("aria-expanded", "false");

});


// Choose Font
let fontOptions = document.querySelectorAll(".font-option");

fontOptions.forEach(function (option) {

    option.addEventListener("click", function () {

        let font = option.getAttribute("data-font");

        document.body.classList.remove(
            "font-alexandria",
            "font-tajawal",
            "font-cairo"
        );

        document.body.classList.add(`font-${font}`);


        // active style
        fontOptions.forEach(function (btn) {
            btn.classList.remove("active");
            btn.setAttribute("aria-checked", "false");
        });


        option.classList.add("active");
        option.setAttribute("aria-checked", "true");

    });

});



let resetSettings = document.getElementById("reset-settings");

resetSettings.addEventListener("click", function () {

    // default font
    document.body.classList.remove(
        "font-alexandria",
        "font-cairo"
    );

    document.body.classList.add("font-tajawal");


    fontOptions.forEach(function (btn) {
        btn.classList.remove("active");
        btn.setAttribute("aria-checked", "false");
    });


    document.querySelector('[data-font="tajawal"]')
    .classList.add("active");

});




let scrollTopBtn = document.getElementById("scroll-to-top");


// إظهار وإخفاء الزرار حسب السكرول
window.addEventListener("scroll", function () {

    if (window.scrollY > 500) {

        scrollTopBtn.classList.remove("opacity-0", "invisible");

    } else {

        scrollTopBtn.classList.add("opacity-0", "invisible");

    }

});


scrollTopBtn.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});