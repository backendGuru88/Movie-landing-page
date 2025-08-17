document.addEventListener("DOMContentLoaded", () => {
  const icons = document.querySelectorAll("nav ul li > a .menu-icon");

  icons.forEach(icon => {
    let link = icon.parentElement;          // <a>
    let subMenu = link.nextElementSibling;  // <ul>

    if (subMenu) {
      icon.addEventListener("click", function(e) {
        e.preventDefault();
        e.stopPropagation();

        if (subMenu.classList.contains("open")) {
          // Close this submenu + its children
          closeSubMenu(subMenu, icon);
        } else {
          // Open submenu
          subMenu.classList.add("open");
          icon.classList.add("open");
        }
      });
    }
  });

  function closeSubMenu(ul, icon) {
    ul.classList.remove("open");
    if (icon) icon.classList.remove("open");

    // Close ALL nested children when parent closes
    ul.querySelectorAll("ul.open").forEach(childUl => childUl.classList.remove("open"));
    ul.querySelectorAll(".menu-icon.open").forEach(childIcon => childIcon.classList.remove("open"));
  }

  // Close ALL menus if clicking outside nav
  document.addEventListener("click", (e) => {
    if (!e.target.closest("nav")) {
      document.querySelectorAll("nav ul li ul.open").forEach(ul => ul.classList.remove("open"));
      document.querySelectorAll(".menu-icon.open").forEach(ic => ic.classList.remove("open"));
    }
  });
});





window.addEventListener('DOMContentLoaded', () => {
    const allCards = Array.from(document.querySelectorAll('.card'));

    // Hide all cards initially
    allCards.forEach(card => card.style.display = 'none');

    // Show first 12 cards
    allCards.slice(0, 12).forEach(card => card.style.display = 'flex');

    // Load more function
    document.getElementById('load-more-btn').onclick = () => {
      const hiddenCards = allCards.filter(c => c.style.display === 'none');
      for (let i = 0; i < 6 && i < hiddenCards.length; i++) {
        hiddenCards[i].style.display = 'flex';
      }
    };
});

let currentIndex = 0;
const totalSlides = 3;

function updateCarousel() {
  const wrapper = document.getElementById('slidesWrapper');
  wrapper.style.transform = `translateX(-${currentIndex * 100}%)`;

  for(let i=0;i<totalSlides;i++){
    document.getElementById('dot'+i).style.background = i === currentIndex ? '#fff' : '#ccc';
  }
}

function nextSlide() {
  currentIndex = (currentIndex + 1) % totalSlides;
  updateCarousel();
}

function prevSlide() {
  currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
  updateCarousel();
}

function goToSlide(index) {
  currentIndex = index;
  updateCarousel();
}