  
 let shirts=[
                   "image/shirt1.webp" ,  
                   "image/shirt2.webp",
                   "image/shirt3.webp",
                   "image/kurti3.webp",
                   "image/kurti2.webp",
                   "image/kurti1.webp",
                   "image/shirt4.webp",
                   "image/saree2.webp"
           ];
           //Shop Now Button

    function changeShirt() {

        let random= Math.floor(Math.random()*shirts.length);

      let image=  document.getElementById("shirtImage");
      image.style.opacity="0";
      setTimeout(function(){
        image.src=shirts[random];
        image.style.opacity="1";
      },300);
        
    }
    
    //Auto Image Slider
    let index=0;
    setInterval(function(){
        index++;
        if(index>=shirts.length){
            index=0;
        }
        document.getElementById("shirtImage").src=shirts[index]
    },3000);
    let cart = 0;

function addToCart(name,price,image){
          let product={
            name:name,
            price:price,
            image:image
          };
          localStorage.setItem("cartProduct",JSON.stringify(product));
           window.location.href="cart.html";
}

function searchProduct(){

    let input = document.getElementById("search").value.toUpperCase();
    let card = document.querySelectorAll(".product-card");
    let title = document.querySelectorAll(".product-card h3");

    for(let i=0;i<title.length;i++){
        if(title[i].innerHTML.toUpperCase().indexOf(input)>-1){
            card[i].style.display="block";
        }
        else{
            card[i].style.display="none";
        }

    }

}

