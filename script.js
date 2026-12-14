document.querySelectorAll(".wishlist-button").forEach((button) => {
    button.addEventListener("click", () => {
        const isWishlisted = button.getAttribute("aria-pressed") !== "true";
        const productName = button.dataset.productName;

        button.setAttribute("aria-pressed", String(isWishlisted));
        button.setAttribute(
            "aria-label",
            `${isWishlisted ? "Remove" : "Add"} ${productName} ${isWishlisted ? "from" : "to"} wishlist`
        );
    });
});

const productCarousel = document.querySelector("#product-carousel");

document.querySelectorAll("[data-carousel-direction]").forEach((button) => {
    button.addEventListener("click", () => {
        const firstCard = productCarousel.querySelector(".product-card");
        const gap = Number.parseFloat(getComputedStyle(productCarousel).columnGap) || 0;
        const direction = Number(button.dataset.carouselDirection);

        productCarousel.scrollBy({
            left: direction * (firstCard.getBoundingClientRect().width + gap),
            behavior: "smooth"
        });
    });
});