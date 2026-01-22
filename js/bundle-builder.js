
// Bundle Builder Logic
const bundleItems = [
    { id: 'pillowcases', name: 'Pillowcase Set (Pair)', price: 950 },
    { id: 'fitted-sheet', name: 'Fitted Sheet', price: 1800 },
    { id: 'flat-sheet', name: 'Flat Sheet', price: 1450 },
    { id: 'duvet-cover', name: 'Duvet Cover', price: 3100 }
];

let selectedItems = {
    'pillowcases': 1,
    'fitted-sheet': 1,
    'duvet-cover': 1
};

function calculateTotal() {
    let subtotal = 0;
    for (const [id, qty] of Object.entries(selectedItems)) {
        const item = bundleItems.find(i => i.id === id);
        if (item) subtotal += item.price * qty;
    }

    const discount = subtotal * 0.15;
    const total = subtotal - discount;

    updateUI(subtotal, discount, total);
}

function updateUI(subtotal, discount, total) {
    // This would update the summary sidebar in a real implementation
    console.log(`Subtotal: R${subtotal}, Discount: -R${discount}, Total: R${total}`);
}

// Event Listeners would be attached here to +/- buttons
// This is a foundational script for the bundle functionality
calculateTotal();
