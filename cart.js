let qty = 1;
let price = 999;

function increase(){
    qty++;
    document.getElementById("qty").innerHTML = qty;
    document.getElementById("total").innerHTML = qty * price;
}

function decrease(){
    if(qty > 1){
        qty--;
        document.getElementById("qty").innerHTML = qty;
        document.getElementById("total").innerHTML = qty * price;
    }

    }

    function goToCheckout(){
        window.location.href="checkout.html";
    }
   
    let product= JSON.parse(localStorage.getItem("cartProduct"));
    if(product){
        document.querySelector(".cart-item img").src=product.image;
         document.querySelector(".cart-item h3").innerHTML=product.name;
        document.querySelector(".cart-item p").innerHTML="₹"+product.price;
                   price=product.price;
                   document.getElementById("total").innerHTML=product.price;

    }
