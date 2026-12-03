// Display the current year in the footer.
document.getElementById("year").textContent = new Date().getFullYear();

// Show the back-to-top button after scrolling.
window.addEventListener("scroll", function () {
  const topButton = document.getElementById("topBtn");
  topButton.style.display = window.scrollY > 300 ? "block" : "none";
});

// Scroll smoothly to the top of the page.
function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

// Open the browser print dialog, where the CV can be saved as a PDF.
function downloadCV() {
  window.print();
}
