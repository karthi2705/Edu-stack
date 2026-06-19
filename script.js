const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });
});

const form = document.getElementById("courseForm");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    alert("🎉 Registration Successful!");

    form.reset();
});