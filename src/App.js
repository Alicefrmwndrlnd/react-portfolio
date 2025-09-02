let currentSlide = 0;
const track = document.querySelector('.carousel-track');
const items = document.querySelectorAll('.card');
const nextBtn = document.querySelector('.carousel-btn.next');
const prevBtn = document.querySelector('.carousel-btn.prev');

function updateCarousel() {
  const cardWidth = items[0].offsetWidth;
  track.style.transform = `translateX(-${currentSlide * cardWidth}px)`;
}


nextBtn.addEventListener('click', () => {
  currentSlide = (currentSlide + 1) % items.length;
  updateCarousel();
});

prevBtn.addEventListener('click', () => {
  currentSlide = (currentSlide - 1 + items.length) % items.length;
  updateCarousel();
});

const toggleButton = document.getElementById("toggle-theme");

toggleButton.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  toggleButton.textContent = document.body.classList.contains("dark-mode") ? "☀️" : "🌙";
});
