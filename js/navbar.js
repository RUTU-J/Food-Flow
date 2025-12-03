function toggleMenu() {
    const navMenu = document.getElementById("navMenu");
    const ham = document.getElementById("hamburgerBtn");

    ham.classList.toggle("active");
    navMenu.classList.toggle("active");

    // Change icon
    const icon = ham.querySelector(".material-symbols-outlined");
    icon.textContent = ham.classList.contains("active") ? "close" : "menu";
}


// ========= NAVBAR HIDE/SHOW ON SCROLL =========

let lastScroll = 0;
let navbar = document.querySelector('.navbar');
let threshold = 10;  // ignore tiny scroll movements

window.addEventListener('scroll', () => {
    let currentScroll = window.scrollY;

    // Avoid immediate hide on tiny scroll
    if (Math.abs(currentScroll - lastScroll) < threshold) return;

    // scrolling DOWN → SHOW navbar
    if (currentScroll > lastScroll && currentScroll > 50) {
        navbar.classList.add('show');
        navbar.classList.remove('hide');
    } 
    // scrolling UP → HIDE navbar
    else {
        navbar.classList.add('hide');
        navbar.classList.remove('show');
    }

    lastScroll = currentScroll;
});


// function toggletheme() {
//     document.body.classList.toggle('dark-mode')
// }