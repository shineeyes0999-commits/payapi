const modal = document.getElementById("modal");
const openModal = document.getElementById("openModal");
const closeModal = document.getElementById("closeModal");
const menuToggle = document.getElementById("menuToggle");
const nav = document.querySelector("nav");

// Modal ochish
openModal.addEventListener("click", () => {
    modal.style.display = "flex";
});

// X bosilganda yopish
closeModal.addEventListener("click", () => {
    modal.style.display = "none";
});

// Ekran (modal background) bosilganda yopish
window.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.style.display = "none";
    }
});

// Mobile menu
menuToggle.addEventListener("click", () => {
    nav.classList.toggle("active");
});


menuToggle.addEventListener("click", () => {
    nav.classList.toggle("active");
});