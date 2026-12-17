
// =====================================
// PRIYA SAHOO - APP STYLE NAVIGATION
// =====================================

console.log("Welcome to Priya Sahoo's Portfolio!");

const sections = document.querySelectorAll("body > section");
const navLinks = document.querySelectorAll(".nav-links a");
const logo = document.querySelector(".logo");

let currentScreen = "home";

function showScreen(screenId, updateHistory = true) {
    const target = document.getElementById(screenId);

    if (!target || !target.matches("section")) return;

    // Hide every screen
    sections.forEach(section => {
        section.classList.remove("active");
    });

    // Show only the selected screen
    target.classList.add("active");
    currentScreen = screenId;

    // Update active navigation link
    navLinks.forEach(link => {
        link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${screenId}`
        );
    });

    // Start the selected screen at the top
    target.scrollTop = 0;

    // Update browser history
    if (updateHistory) {
        history.pushState({ screen: screenId }, "", `#${screenId}`);
    }
}

// Add a Back button to every screen except Home
sections.forEach(section => {
    if (section.id === "home") return;

    const backButton = document.createElement("button");
    backButton.className = "screen-back";
    backButton.textContent = "← Back";

    backButton.addEventListener("click", () => {
    history.back();
    });

    section.prepend(backButton);
});

// Handle navigation links
navLinks.forEach(link => {
    link.addEventListener("click", event => {
        const screenId = link.getAttribute("href").substring(1);

        if (document.getElementById(screenId)) {
            event.preventDefault();
            if (screenId !== currentScreen) {
                showScreen(screenId);
            }
        }
    });
});

// Logo always returns Home
if (logo) {
    logo.addEventListener("click", event => {
        event.preventDefault();

        if (currentScreen !== "home") {
            showScreen("home");
        }
    });
}

// Handle links such as "Explore My Work"
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", event => {
        const screenId = link.getAttribute("href").substring(1);

        if (document.getElementById(screenId)) {
            event.preventDefault();

            if (screenId !== currentScreen) {
                showScreen(screenId);
            }
        }
    });
});

// Support browser Back and Forward buttons
window.addEventListener("popstate", () => {
    const screenId = window.location.hash.substring(1) || "home";
    showScreen(screenId, false);
});

// Open Home when the website loads
const initialScreen = window.location.hash.substring(1) || "home";

history.replaceState(
    { screen: initialScreen },
    "",
    `#${initialScreen}`
);

showScreen(initialScreen, false);
