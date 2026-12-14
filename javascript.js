
function placeOrder() {

    const name = document.getElementById('customer-name').value;
    const phone = document.getElementById('customer-phone').value;

    if (cart.length === 0) {
        alert("Please add food items to your cart!");
        return;
    }

    if (name === "" || phone === "") {
        alert("Please enter your name and phone number!");
        return;
    }

    const total = cart.reduce((sum, food) => {
        return sum + Number(food.price);
    }, 0);

    fetch('/place-order', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            customer_name: name,
            phone: phone,
            total_amount: total
        })
    })
    .then(response => response.json())
    .then(data => {
        alert(data.message);
        console.log(data);
    })
    .catch(error => {
        console.log("Order error:", error);
        alert("Unable to place order");
    });
}
