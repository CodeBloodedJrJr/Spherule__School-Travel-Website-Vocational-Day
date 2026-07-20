console.log("Hello World");

let dropdownMenu = document.querySelector(".nav__dropdown");
let dropdownButton = document.querySelector("#dropdownButton");
let header = document.querySelector("#header");
let logoLink = document.querySelector(".nav__image a");

let dropdownOpen = false;

function openDropdown() {
    dropdownMenu.style.display = "flex";
    dropdownOpen = true;
}

function closeDropdown() {
    dropdownMenu.style.display = "none";
    dropdownOpen = false;
}

dropdownButton.addEventListener("click", (e) => {
    e.stopPropagation();
    if (dropdownOpen) {
        closeDropdown();
    } else {
        openDropdown();
    }
});

document.addEventListener("click", (e) => {
    if (
        dropdownOpen &&
        !dropdownMenu.contains(e.target) &&
        !dropdownButton.contains(e.target)
    ) {
        closeDropdown();
    }
});

// Optional: close dropdown when clicking a link inside it
dropdownMenu.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        closeDropdown();
    });
});

const slider = document.querySelector(".secondpage__images");

slider.innerHTML += slider.innerHTML;