function calculate() {
    let customerName = document.getElementById("name").value;
    let category = document.getElementById("category").value;
    let price = parseFloat(document.getElementById("price").value);
    let quantity = parseInt(document.getElementById("quantity").value);
    let coupon = document.getElementById("coupon").value.toUpperCase();
    let payment = document.getElementById("payment").value;

    let subtotal = price * quantity;

    let categoryDiscount = 0;

    switch (category) {
        case "Electronics":
            categoryDiscount = subtotal * 0.10;
            break;
        case "Clothing":
            categoryDiscount = subtotal * 0.20;
            break;
        case "Food":
            categoryDiscount = subtotal * 0.05;
            break;
    }

    let total = subtotal - categoryDiscount;

    let couponDiscount = 0;

    if (coupon === "SAVE10") {
        couponDiscount = total * 0.10;
    } else if (coupon === "SAVE20") {
        couponDiscount = total * 0.20;
    }

    total -= couponDiscount;

    let paymentDiscount = 0;

    if (payment === "Visa" || payment === "Wallet") {
        paymentDiscount = total * 0.05;
    }

    total -= paymentDiscount;

    if (total < 0) {
        total = 0;
    }

    let vat = total * 0.14;
    let finalBill = total + vat;

    document.getElementById("result").innerHTML = `
        <h3>Invoice</h3>
        <p>Customer: ${customerName}</p>
        <p>Category: ${category}</p>
        <p>Price: ${price}</p>
        <p>Quantity: ${quantity}</p>
        <p>Subtotal: ${subtotal.toFixed(2)}</p>
        <p>Category Discount: ${categoryDiscount.toFixed(2)}</p>
        <p>Coupon Discount: ${couponDiscount.toFixed(2)}</p>
        <p>Payment Discount: ${paymentDiscount.toFixed(2)}</p>
        <p>VAT: ${vat.toFixed(2)}</p>
        <h2>Final Bill: ${finalBill.toFixed(2)}</h2>
    `;
}