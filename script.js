// Simple script to handle active navigation state
const navLinks = document.querySelectorAll("nav ul li a");

navLinks.forEach((link) => {
  link.addEventListener("click", function () {
    navLinks.forEach((l) => l.classList.remove("active"));
    this.classList.add("active");
  });
});

document.getElementById('contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // In a real scenario, you'd use EmailJS or a backend API here
    alert("Thanks for reaching out, John Pater will get back to you soon!");
    this.reset();
});
