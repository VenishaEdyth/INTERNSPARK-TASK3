document.addEventListener("DOMContentLoaded", () => {
    const thumbnails = document.querySelectorAll(".thumb");
    const productCanvas = document.getElementById("product-canvas");
    const addToCartBtn = document.getElementById("add-to-cart-btn");
    const cartCountSpan = document.querySelector(".cart-count");
    const qtySelect = document.getElementById("qty");

    // Live Color Variant Engine Switcher Modulator Loop
    thumbnails.forEach(thumbnail => {
        thumbnail.addEventListener("click", function() {
            // Read target variant class name string tokens
            const targetColorTheme = this.getAttribute("data-variant");
            
            // Overwrite class designations on main canvas node
            productCanvas.className = `earbuds-mockup ${targetColorTheme}`;
            
            // Drop historical active highlight outline frames
            const currentActive = document.querySelector(".thumb.active");
            if (currentActive) {
                currentActive.classList.remove("active");
            }
            this.classList.add("active");
        });
    });

    // Real-Time Nav-Bar Cart Counter Incrementor Tracker
    addToCartBtn.addEventListener("click", () => {
        const addedQuantity = parseInt(qtySelect.value, 10);
        const currentCartTotal = parseInt(cartCountSpan.textContent, 10);
        cartCountSpan.textContent = currentCartTotal + addedQuantity;
    });
});
