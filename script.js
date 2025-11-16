// Loader
window.onload = () => {
    setTimeout(() => {
        document.getElementById("loader").style.display = "none";
    }, 1200);
};

// Add to Cart popup
function addToCart(item) {
    alert(item + " added to cart 🎉");
}

// Order form popup
function placeOrder() {
    let name = document.getElementById("name").value;
    let item = document.getElementById("item").value;
    let qty = document.getElementById("qty").value;

    if (name && item && qty) {
        alert("Thank you " + name + "! Your order for " + qty + " " + item + " has been received 💖");
    } else {
        alert("Please fill all fields");
    }
}
