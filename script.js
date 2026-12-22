
// 1. Welcome message

console.log("Welcome to Iyazi's Portfolio!");


// 2. Creating a back-to-top button

const topButton = document.createElement("button");

topButton.textContent = "↑";

topButton.id = "topButton";

document.body.appendChild(topButton);


// To show button when scrolling

window.addEventListener("scroll", function () {

    if (window.scrollY > 300) {
        topButton.style.display = "block";
    } else {
        topButton.style.display = "none";
    }

});


// To return to the top when clicked

topButton.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// To reveal sections when scrolling

const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver(function (entries) {

    entries.forEach(function (entry) {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }

    });

}, {
    threshold: 0
});

sections.forEach(function (section) {
    observer.observe(section);
});