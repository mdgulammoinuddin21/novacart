function calculateTotal(price, quantity) {
    const subtotal = price * quantity;

    const tax = subtotal * 0.18;

    const total = subtotal + tax;

    return total;
}

const result = calculateTotal(100, 5);

console.log("Final Total:", result);