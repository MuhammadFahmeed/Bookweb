const updateTotalPrice = () => {
    const totalPriceElement = document.querySelector(".total-price");
    const totalItemsElement = document.querySelector(".total-items"); // Add this line

    const cartBoxes = cartContent.querySelectorAll(".cart-box");
    let total = 0;
    let totalItems = 0;

    cartBoxes.forEach(cartBox => {
        const priceElement = cartBox.querySelector(".cart-price");
        const quantityElement = cartBox.querySelector(".number");

        const price = parseFloat(priceElement.textContent.replace("$", ""));
        const quantity = parseInt(quantityElement.textContent);

        total += price * quantity;
        totalItems += quantity;
    });

    totalPriceElement.textContent = `$${total.toFixed(2)}`;
    totalItemsElement.textContent = `Items: ${totalItems}`; // Add this line
};
