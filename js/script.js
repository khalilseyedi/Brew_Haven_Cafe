const hamburgerMenu = document.querySelector('.hamburger-menu');
const dropMenu = document.querySelector('.dropdown');
const closeIcon = document.querySelector('.close-icon');
const overlay = document.querySelector('.menu-overlay');
const menuLinks = document.querySelectorAll('.menu-links');
// open hamburger menu
hamburgerMenu.addEventListener('click', () => {
    dropMenu.classList.toggle('active');
    overlay.classList.toggle('active');
    if (dropMenu.classList.contains('active')) {
        hamburgerMenu.setAttribute('aria-expanded', 'true');
    }else {
        hamburgerMenu.setAttribute('aria-expanded', 'false');
    }
})
// close menu with icon and click on overlay
closeIcon.addEventListener('click', () => {
    dropMenu.classList.remove('active');
    overlay.classList.remove('active');
    hamburgerMenu.setAttribute('aria-expanded', 'false');
})
overlay.addEventListener('click', () => {
    dropMenu.classList.remove('active');
    overlay.classList.remove('active');
    hamburgerMenu.setAttribute('aria-expanded', 'false');
})
menuLinks.forEach(link => {
    link.addEventListener('click', () => {
        dropMenu.classList.remove('active');
        overlay.classList.remove('active');
        hamburgerMenu.setAttribute('aria-expanded', 'false');
    })
})


