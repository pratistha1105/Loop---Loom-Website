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