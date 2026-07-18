function placeOrder(event) {
    event.preventDefault();
    let name=document.getElementById("name").value.trim();
    let email=document.getElementById("email").value.trim();
    let Phone=document.getElementById("Phone").value.trim();
    let Address=document.getElementById("Address").value.trim();

    if (name===""||email===""||Phone===""||Address==="") {
        alert("please fill all the details!");
        return;
        
    }
    alert("Order Placed Successfully!");
    window,location.href="payment.html";
}

       let product=JSON.parse(localStorage.getItem("cartProduct"));
        if (product) {
            document.getElementById("checkoutName").innerHTML=product.name;
            document.getElementById("checkoutPrice").innerHTML=product.price;
            document.getElementById("totalPrice").innerHTML=product.price;  
        }