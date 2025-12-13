document.addEventListener("DOMContentLoaded", () => {

    // Smooth scroll
    document.querySelectorAll("nav a").forEach(link => {
        link.addEventListener("click", function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute("href"));
            target.scrollIntoView({ behavior: "smooth" });
        });
    });

    // Project details toggle
    document.querySelectorAll(".details-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            const details = btn.nextElementSibling;

            if (details.style.display === "block") {
                details.style.display = "none";
                btn.textContent = "View Details";
            } else {
                details.style.display = "block";
                btn.textContent = "Hide Details";
            }
        });
    });

});
