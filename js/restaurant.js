// 🔘 HAMBURGER MENU TOGGLE
function toggleMenu() {
    const navMenu = document.getElementById("navMenu");
    const hamburgerBtn = document.getElementById("hamburgerBtn");

    navMenu.classList.toggle("active");
    hamburgerBtn.classList.toggle("open");
}



// 🔍 FILTER ITEMS
function filterItems(category) {

    // highlight active button
    document.querySelectorAll(".filter-btn").forEach(btn => btn.classList.remove("active"));

    // add active to clicked button
    event.target.classList.add("active");

    // get all cards
    let cards = document.querySelectorAll("[data-category]");

    // show all
    if (category === "all") {
        cards.forEach(card => card.classList.remove("d-none"));
        return;
    }

    // category filter
    cards.forEach(card => {
        if (card.getAttribute("data-category") === category) {
            card.classList.remove("d-none");
        } else {
            card.classList.add("d-none");
        }
    });
}



// 🔽 CLOSE MENU WHEN CLICK OUTSIDE
document.addEventListener("click", function (event) {
    const navMenu = document.getElementById("navMenu");
    const hamburgerBtn = document.getElementById("hamburgerBtn");

    if (!navMenu.contains(event.target) && !hamburgerBtn.contains(event.target)) {
        navMenu.classList.remove("active");
        hamburgerBtn.classList.remove("open");
    }
});

