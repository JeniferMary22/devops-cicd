
// Shopping cart
let cartCount = 0;

function addToCart() {
    cartCount++;

    document.getElementById("cart-count").innerText = cartCount;

    alert("🍫 Chocolate added to your cart!");
}

// Contact form
document.getElementById("contact-form").addEventListener("submit",
    function(event) {

        event.preventDefault();

        let name = document.getElementById("name").value;

        document.getElementById("form-message").innerText =
            "Thank you " + name + "! Your message has been received.";

        document.getElementById("contact-form").reset();
    }
);
