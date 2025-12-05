const toggleBtn = document.getElementById("nav-toggle");
const menu = document.getElementById("nav-menu");

toggleBtn.addEventListener("click", () => {
    menu.classList.toggle("show");
});