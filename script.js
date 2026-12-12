let lightbox = document.querySelector("#lightbox");
let lightboxImage = document.querySelector("#lightbox-image");
let lightboxCaption = document.querySelector("#lightbox-caption");
let closeButton = document.querySelector("#close-lightbox");

let photoButtons = document.querySelectorAll(".photo-button");

for (let button of photoButtons) {
    button.addEventListener("click", function () {
        let photo = button.querySelector("img");

        lightboxImage.src = photo.src;
        lightboxImage.alt = photo.alt;

        if (lightboxCaption) {
            lightboxCaption.textContent =
                photo.dataset.caption || photo.alt;
        }

        lightbox.showModal();
    });
}
if (closeButton) {
    closeButton.addEventListener("click", function () {
        lightbox.close();
    });
}



let year = document.querySelector("#year");
if (year) {
    year.textContent = new Date().getFullYear();
}


let orderButtons = document.querySelectorAll(".order-button");

for (let button of orderButtons) {
    button.addEventListener("click", function () {
        let orderId = button.getAttribute("aria-controls");
        let order = document.getElementById(orderId);

        if (order.hidden) {
            order.hidden = false;
            button.textContent = "Hide my order";
            button.setAttribute("aria-expanded", "true");
        } else {
            order.hidden = true;
            button.textContent = "My usual order";
            button.setAttribute("aria-expanded", "false");
        }
    });
}

/* Background color picker */

let colorButtons = document.querySelectorAll(".color-button");

for (let button of colorButtons) {
    button.addEventListener("click", function () {
        let color = button.dataset.color;

        document.querySelector("header").style.backgroundColor = color;
        document.querySelector("main").style.backgroundColor = color;

        for (let colorButton of colorButtons) {
            colorButton.style.backgroundColor = "";
            colorButton.setAttribute("aria-pressed", "false");
        }

        button.style.backgroundColor = color;
        button.setAttribute("aria-pressed", "true");
    });
}

/* Breakfast filters */

let filterButtons = document.querySelectorAll(".filter-button");
let breakfastSpots = document.querySelectorAll("article[data-taste]");
let filterStatus = document.querySelector("#filter-status");

for (let button of filterButtons) {
    button.addEventListener("click", function () {
        let filter = button.dataset.filter;
        let count = 0;

        for (let spot of breakfastSpots) {
            if (filter === "all" || spot.dataset.taste.includes(filter)) {
                spot.hidden = false;
                count++;
            } else {
                spot.hidden = true;
            }
        }

        for (let filterButton of filterButtons) {
            filterButton.setAttribute("aria-pressed", "false");
        }

        button.setAttribute("aria-pressed", "true");

        if (filter === "all") {
            filterStatus.textContent =
                "Showing all " + count + " breakfast spots.";
        } else {
            filterStatus.textContent =
                "Showing " + count + " spots with " + filter + " options.";
        }
    });
}

/* Random Chicago day planner */

let breakfastOptions = [
    { name: "Allez Cafe", link: "breakfast.html#allez" },
    { name: "La Catedral Cafe", link: "breakfast.html#la-catedral" },
    { name: "Wildberry", link: "breakfast.html#wildberry" },
    { name: "Pochos", link: "breakfast.html#pochos" }
];

let lunchOptions = [
    { name: "D'Amato's Bakery", link: "lunch.html#damatos" },
    { name: "La Haciendita", link: "lunch.html#la-haciendita" },
    { name: "Fontano's", link: "lunch.html#fontanos" },
    { name: "Cecina Grill", link: "lunch.html#cecina-grill" }
];

let dinnerOptions = [
    { name: "Strings Ramen", link: "dinner.html#strings" },
    { name: "River Roast", link: "dinner.html#river-roast" },
    { name: "Trivoli Tavern", link: "dinner.html#trivoli" },
    { name: "Iron Age", link: "dinner.html#iron-age" }
];

let funOptions = [
    { name: "Explore Chinatown", link: "fun.html#neighborhoods" },
    { name: "Explore Wicker Park", link: "fun.html#neighborhoods" },
    { name: "Explore Pilsen", link: "fun.html#neighborhoods" },
    { name: "Explore West Loop", link: "fun.html#neighborhoods" },
    { name: "Go to a baseball game", link: "fun.html#baseball" },
    { name: "Watch a drive-in movie", link: "fun.html#drive-in" },
    { name: "Explore museums", link: "fun.html#museums" },
    { name: "Visit Navy Pier", link: "fun.html#navy-pier" }
];

// Pick an item and display its name and link.
function showRandomPick(options, linkId) {
    let number = Math.floor(Math.random() * options.length);
    let pick = options[number];
    let link = document.getElementById(linkId);

    link.textContent = pick.name;
    link.href = pick.link;

    return pick.name;
}

let planButton = document.querySelector("#plan-day");

if (planButton) {
    planButton.addEventListener("click", function () {
        let breakfast = showRandomPick(breakfastOptions, "day-breakfast");
        let lunch = showRandomPick(lunchOptions, "day-lunch");
        let activity = showRandomPick(funOptions, "day-fun");
        let dinner = showRandomPick(dinnerOptions, "day-dinner");

        document.querySelector("#day-results").hidden = false;
        planButton.textContent = "Try Another Day";

        // Announce the new picks to screen-reader users.
        document.querySelector("#planner-status").textContent =
            "Your new picks: breakfast at " + breakfast +
            ", lunch at " + lunch +
            ", activity: " + activity +
            ", and dinner at " + dinner + ".";
    });
}