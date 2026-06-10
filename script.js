let total = 0;

function addToCart(productName, price){

    const cartItems = document.getElementById("cartItems");

    const li = document.createElement("li");

    li.innerHTML = `
        ${productName} - ₹${price}
        <button onclick="removeItem(this, ${price})">
            Remove
        </button>
    `;

    cartItems.appendChild(li);

    total += price;

    document.getElementById("total").innerText = total;
}

function removeItem(button, price){

    button.parentElement.remove();

    total -= price;

    document.getElementById("total").innerText = total;
}