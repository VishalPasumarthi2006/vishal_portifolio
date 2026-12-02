

// Portfolio welcome message
console.log("Welcome to Vishal's Portfolio!");

// Display current year in footer
const footer = document.querySelector("footer p");

if (footer) {
    footer.innerHTML =
        `© ${new Date().getFullYear()} Vishal Pasumarthi | All Rights Reserved.`;
}

