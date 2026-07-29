console.log("JavaScript Connected");

const cartButton = document.querySelector("#cart-button");
const cartSidebar = document.querySelector(".cart-sidebar");
const closeButton = document.querySelector("#close-cart");

cartButton.addEventListener("click", function(){
    cartSidebar.classList.add("open");
});

closeButton.addEventListener("click", function(){
    cartSidebar.classList.remove("open");
});

let cartCount = 0;

const countDisplay = document.querySelector("#cart-count");
const addButtons = document.querySelector(".product-card button");

addButtons.forEach(function(button){
    button.addEventListener("click", function(){
        cartCount++;
        countDisplay.textContent = cartCount;
    });
});