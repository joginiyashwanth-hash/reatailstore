
var products=[

{
id:1,
name:"Apple",
price:100,
image:"https://images.unsplash.com/photo-1567306226416-28f0efdc88ce"
},

{
id:2,
name:"Tomato",
price:40,
image:"https://images.unsplash.com/photo-1546094096-0df4bcaaa337"
},

{
id:3,
name:"Rice",
price:60,
image:"https://images.unsplash.com/photo-1586201375761-83865001e31c"
}

];


function loadProducts(){

var html="";

products.forEach(function(p){

html+=`

<div class="product-card">

<img src="${p.image}">

<h3>${p.name}</h3>

<p>₹${p.price}</p>

<button onclick="addToCart(${p.id})">

Add To Cart

</button>

</div>

`;

});

document.getElementById("productList").innerHTML=html;

}


function addToCart(id){

var cart=

JSON.parse(localStorage.getItem("cart"))||[];

cart.push(id);

localStorage.setItem("cart",JSON.stringify(cart));

alert("Added To Cart");

}