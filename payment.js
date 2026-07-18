function payNow() {

    let method= document.querySelector('input[name="payment"]:checked');
    if (method==null) {
        alert("please select a payment method!");
        return;
    }
    alert("Payment Successful!");
    window.location.href="success.html";
    
}
    let product=JSON.parse(localStorage.getItem("cartProduct"));
    if (product) {
         document.getElementById("paymentTotal").innerHTML=product.price;      
    }