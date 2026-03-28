const heroSlides = [
  {
    image: "assets/images/home/home1.jpg",
    eyebrow: "COVENANT KEEPERS CEBU AND LAPU-LAPU",
    title: "A HOME FOR WORSHIP, DISCIPLESHIP, AND PRAYER",
  },
  {
    image: "assets/images/home/home2.jpg",
    eyebrow: "RAISING DISCIPLES IN THE VISAYAS",
    title: "GROW IN GOD'S WORD AND SERVE YOUR COMMUNITY",
  },
  {
    image: "assets/images/home/home3.jpg",
    eyebrow: "JOIN OUR CHURCH FAMILY",
    title: "BELONG, BE EQUIPPED, AND BUILD OTHERS IN CHRIST",
  },
];

let currentSlide = 0;

const heroSection = document.querySelector(".hero");
const heroEyebrow = document.getElementById("hero-eyebrow");
const heroTitle = document.getElementById("hero-title");
const prevSlideButton = document.getElementById("prev-slide");
const nextSlideButton = document.getElementById("next-slide");
const menuToggle = document.getElementById("menu-toggle");
const mainNav = document.getElementById("main-nav");

function renderSlide(index) {
  const slide = heroSlides[index];
  heroSection.style.backgroundImage = `url("${slide.image}")`;
  heroEyebrow.textContent = slide.eyebrow;
  heroTitle.textContent = slide.title;
}

function goToNextSlide() {
  currentSlide = (currentSlide + 1) % heroSlides.length;
  renderSlide(currentSlide);
}

function goToPreviousSlide() {
  currentSlide = currentSlide === 0 ? heroSlides.length - 1 : currentSlide - 1;
  renderSlide(currentSlide);
}

nextSlideButton.addEventListener("click", goToNextSlide);
prevSlideButton.addEventListener("click", goToPreviousSlide);

menuToggle.addEventListener("click", function () {
  mainNav.classList.toggle("show");
});

mainNav.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () {
    mainNav.classList.remove("show");
  });
});

renderSlide(currentSlide);
