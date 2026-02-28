
function signup(){

var email=document.getElementById("email").value;

var password=document.getElementById("password").value;

localStorage.setItem(email,password);

alert("Signup Success");

}



function login(){

var email=document.getElementById("email").value;

var password=document.getElementById("password").value;

var stored=localStorage.getItem(email);

if(stored==password){

alert("Login Success");

localStorage.setItem("login","true");

window.location="index.html";

}
else{

alert("Invalid Login");

}

}


function logout(){

localStorage.removeItem("login");

location.reload();

}