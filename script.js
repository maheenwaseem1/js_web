// GLOWMUSE CART
var cart = [];
var addButtons = document.getElementsByClassName("add-cart");
var cartCount = document.getElementById("cart-count");
var cartItems = document.querySelector(".cart-items");
var totalPrice = document.getElementById("total-price");
// ADD PRODUCT TO CART
for (var i = 0; i < addButtons.length; i++) {
    addButtons[i].onclick = function () {
        var product = this.parentElement;
        var productName = product.getElementsByTagName("h3")[0].innerText;
        var productPrice = product.getElementsByTagName("h4")[0].innerText;
        productPrice = productPrice.replace("$", "");
        // Check if already in cart
        var alreadyAdded = false;
        for (var j = 0; j < cart.length; j++) {
            if (cart[j].name == productName) {
                alreadyAdded = true;
                break;
            }
        }
        if (alreadyAdded) {
            alert("This product is already added to cart.");
        }
        else {
            var item = {
                name: productName,
                price: Number(productPrice)
            };
            cart.push(item);
            showCart();
            alert(productName + " added to cart.");
        }
    };
}
// DISPLAY CART
function showCart(){
    cartItems.innerHTML = "";
    var total = 0;
    for(var i = 0; i < cart.length; i++){
        var item = document.createElement("div");
        item.innerHTML = 
        "<p>" + cart[i].name + "</p>" +
        "<span>$" + cart[i].price + "</span>";
        cartItems.appendChild(item);
        total = total + cart[i].price;
    }
    cartCount.innerHTML = cart.length;
    totalPrice.innerHTML = total;
}
// SEARCH PRODUCTS
var search = document.getElementById("search");
search.onkeyup = function(){
    var value = search.value.toLowerCase();
    var products = document.getElementsByClassName("product-card");
    for(var i = 0; i < products.length; i++){
        var name = products[i]
        .getElementsByTagName("h3")[0]
        .innerText
        .toLowerCase();
        if(name.indexOf(value) > -1){
            products[i].style.display = "block";
        }
        else{
            products[i].style.display = "none";
        }
    }
};
// CATEGORY FILTER
var filters = document.getElementsByClassName("filter");
for(var i = 0; i < filters.length; i++){
    filters[i].onclick = function(){
        var category = this.getAttribute("data-filter");
     var products = document.getElementsByClassName("product-card");
    for(var j = 0; j < products.length; j++){
            if(category == "all" || products[j].getAttribute("data-category") == category){
                products[j].style.display = "block";
            }
            else{
                products[j].style.display = "none";
            }
        }
    };
}
// CHECKOUT
document.getElementById("checkout").onclick = function(){
    if(cart.length == 0){
        alert("Your cart is empty");
    }
    else{
        alert("Thank you for shopping with GlowMuse");
        cart = [];
        showCart();
    }
};
// CONTACT FORM
document.getElementById("contact-form").onsubmit = function(event){
    event.preventDefault();
    alert("Your message has been sent successfully");
    this.reset();
};