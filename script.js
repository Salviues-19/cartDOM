let count = document.getElementById("count")
let msg = document.getElementById("message")
let cartItems = document.getElementById("cartItems")
let productList = document.getElementById("productList")
let cart=[];
let products = [  { id: 1, name: "Shirt", price: 500 },
    { id: 2, name: "Shoes", price: 1200 },
    { id: 3, name: "Watch", price: 2000 }]

    //ADD a product
    products.forEach(function(item){
        let div=document.createElement("div")
        div.innerHTML=`<h2>${item.name}</h2>
        <p>${item.price}</p>
        <button data-id="${item.id}">AddToCart</button>
        `
        productList.appendChild(div)
    })
   
    //ADD TO CART

    productList.addEventListener("click", function(e){
        if(e.target.tagName="BUTTON"){
        let id = parseInt(e.target.getAttribute("data-id"))
        let selectedProduct = products.find((item)=>item.id===id)
  cart.push(selectedProduct)
        count.innerText =cart.length
        msg.innerText = `${selectedProduct.name} is added to cart`
        renderCart();
        }
      
    })

    //create cart structure
    function renderCart(){
        cart.forEach((item,index)=>{
            let div = document.createElement("div")
            div.innerHTML=`
            <h2>${item.name} , ${item.price}</h2>
            <button data-action="${index}">Remove product</button>
            `
            cartItems.appendChild(div)
        })
    }

    //remove product from cart

cartItems.addEventListener("click", function(e){
    if(e.target.tagName="BUTTON"){
        let index= e.target.getAttribute("data-action")
        cart.splice(index, 1)
        msg.innerText="Item removed"
       count.innerText= cart.length
       renderCart()
    }


})