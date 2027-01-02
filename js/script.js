const hamburgerMenu = document.querySelector('.hamburger-menu');
const dropMenu = document.querySelector('.dropdown');
const closeIcon = document.querySelector('.close-icon');
const overlay = document.querySelector('.menu-overlay');
const menuLinks = document.querySelectorAll('.menu-links');
const searchInputs = document.querySelectorAll('.search-field');
const productCards = document.querySelectorAll('.card-product');
const productSliders = document.querySelectorAll('.products-slider');
const searchGrid = document.querySelector('.search-grid');
const searchResult = document.querySelector('.search-results');
const titleSections = document.querySelectorAll('.title-section');
const noResult = document.querySelector('.no-result');
const titleResult = document.querySelector('.title-result');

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

// search input
searchInputs.forEach((input) => {
    input.addEventListener('input', () => {
        const searchText = input.value.trim();

        searchInputs.forEach((searchInput) => {
            if (searchInput !== input) {
                searchInput.value = input.value;
            }
        })

        searchGrid.innerHTML = ''
        // search empty
        if (searchText === ''){
            searchResult.style.display = 'none';
            titleSections.forEach(title => {
                title.style.display = '';
            })

            productSliders.forEach((slider) => {
                slider.style.display = '';
            });
        // search full
        }else{
            searchResult.style.display = 'block';
            titleSections.forEach(title => {
                title.style.display = 'none';
            })
            titleResult.textContent = `نتایج جستجو برای: ${searchText}`;

            productSliders.forEach(slider => {
                slider.style.display = 'none';
            })

            let isMatch = false;
            noResult.style.display = 'none';
            productCards.forEach(card => {
                const productTitle = card.querySelector('.title-product').textContent;

                if (productTitle.includes(searchText)) {
                    const cardClone = card.cloneNode(true);
                    searchGrid.appendChild(cardClone)
                    isMatch = true;
                }
            })
            if (!isMatch) {
                noResult.style.display = 'block';
            }
        }
    })
})







