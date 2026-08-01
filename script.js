function toggleSidebar() {
    var sidebar = document.getElementById("mobileSidebar");
    if (sidebar) {
        sidebar.classList.toggle("active");
    }
}
const themeButtons = document.querySelectorAll(".theme-btn");

themeButtons.forEach(button => {
    button.addEventListener("click", () => {
        document.body.classList.toggle("dark-mode");

        const dark = document.body.classList.contains("dark-mode");
        localStorage.setItem("theme", dark ? "dark" : "light");

        document.querySelectorAll(".theme-btn i").forEach(icon => {
            icon.classList.toggle("fa-moon", !dark);
            icon.classList.toggle("fa-sun", dark);
        });
    });
});

if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");

    document.querySelectorAll(".theme-btn i").forEach(icon => {
        icon.classList.remove("fa-moon");
        icon.classList.add("fa-sun");
    });
}