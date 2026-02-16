// Scroll reveal
window.addEventListener("scroll", () => {
  document.querySelectorAll(".section").forEach((sec) => {
    if (sec.getBoundingClientRect().top < window.innerHeight - 100) {
      sec.style.opacity = 1;
      sec.style.transform = "translateY(0)";
    }
  });
});

// Carousel
const track = document.querySelector(".carousel-track");
document.querySelector(".next").onclick = () => track.scrollBy(300, 0);
document.querySelector(".prev").onclick = () => track.scrollBy(-300, 0);
