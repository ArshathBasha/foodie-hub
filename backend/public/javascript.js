
let cart = [];


function addToCart(foodId) {

    fetch('/menu')
        .then(response => response.json())
        .then(data => {

            const selectedFood = data.find(food => food.id === foodId);

            if (selectedFood) {
                cart.push(selectedFood);
            }

            // Update cart count
            document.getElementById('cart-count').textContent = cart.length;

            // Display cart items
            const cartList = document.getElementById('cart-list');

            cartList.innerHTML = '';

            cart.forEach(food => {
                cartList.innerHTML += `
                    <li>${food.food_name} - ₹${food.price}</li>
                `;
            });

            // Calculate total amount
            const total = cart.reduce((sum, food) => {
                return sum + Number(food.price);
            }, 0);

            document.getElementById('cart-total').textContent = total.toFixed(2);

        })
        .catch(error => console.log(error));
}



function welcomeMessage() {
    alert("Welcome to Foodie Hub! Enjoy our delicious food.");
}

function showMenu() {
    alert("Our Special Menu:\n\nChicken Biryani - ₹180\nGrilled Chicken - ₹220\nVeg Pizza - ₹150");
}

// Fetch food items from the backend
function loadMenu() {

    fetch('/menu')
        .then(response => response.json())
        .then(data => {

            const menuContainer = document.getElementById('menu-container');

            menuContainer.innerHTML = '';

            data.forEach(food => {

                menuContainer.innerHTML += `
                    <div class="food">
                        <h3>${food.food_name}</h3>
                        <p>₹${food.price}</p>
                        <p>${food.description || ''}</p>

                        <button onclick="addToCart(${food.id})">
                            Add to Cart
                        </button>
                    </div>
                `;

            });

        })
        .catch(error => {
            console.log('Error loading menu:', error);
            document.getElementById('menu-container').innerHTML =
                '<p>Unable to load menu. Please try again.</p>';
        });
}

// Load menu when the page opens
document.addEventListener('DOMContentLoaded', loadMenu);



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
        console.log("Backend response:", data);
    })
    .catch(error => {
        console.log("Order error:", error);
        alert("Unable to place order");
    });
}


