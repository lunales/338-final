let lightbox = document.querySelector("#lightbox");
let lightboxImage = document.querySelector("#lightbox-image");
let closeButton = document.querySelector("#close-lightbox");

let photoButtons = document.querySelectorAll(".photo-button");

for (let button of photoButtons) {
    button.addEventListener("click", function () {
        let photo = button.querySelector("img");

        lightboxImage.src = photo.src;
        lightboxImage.alt = photo.alt;

        lightbox.showModal();
    });
}

closeButton.addEventListener("click", function () {
    lightbox.close();
});