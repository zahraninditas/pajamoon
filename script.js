
document.addEventListener("DOMContentLoaded", function () {

  /* =================================
     MOBILE NAVBAR
  ================================= */

  const menuButton = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");

  if (menuButton && navLinks) {
    menuButton.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", isOpen);
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
      });
    });
  }


  /* =================================
   SHOP BY STYLE CAROUSEL
================================= */

const catalogueTrack = document.querySelector(".catalogue-track");
const nextCatalogue = document.querySelector(".arrow-right");
const prevCatalogue = document.querySelector(".arrow-left");

if (catalogueTrack && nextCatalogue && prevCatalogue) {

    function getScrollAmount() {
    const items = catalogueTrack.querySelectorAll(".catalogue-item");

    if (items.length < 2) return catalogueTrack.clientWidth;

    const firstItem = items[0];
    const secondItem = items[1];

    const itemWidth = firstItem.getBoundingClientRect().width;
    const gap = secondItem.offsetLeft - firstItem.offsetLeft - itemWidth;

    // Geser sebanyak 3 produk
    return (itemWidth + gap) * 3;
  }

  // NEXT / RIGHT
  nextCatalogue.addEventListener("click", function (event) {
    event.preventDefault();

    catalogueTrack.scrollBy({
      left: getScrollAmount(),
      behavior: "smooth"
    });
  });

  // PREVIOUS / LEFT
  prevCatalogue.addEventListener("click", function (event) {
    event.preventDefault();

    catalogueTrack.scrollBy({
      left: -getScrollAmount(),
      behavior: "smooth"
    });
  });

}

/* =================================
   HERO AUTO SLIDER
================================= */

const heroSlides = document.querySelectorAll(".hero-slide");
if (heroSlides.length > 1) {
  let currentSlide = 0;
  setInterval(function () {
    heroSlides[currentSlide].classList.remove("active");
    currentSlide = (currentSlide + 1) % heroSlides.length;
    heroSlides[currentSlide].classList.add("active");
  }, 3000);

}


});
