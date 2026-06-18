// Search Functionality

const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("keyup", () => {

const filter = searchInput.value.toLowerCase();

const cards = document.querySelectorAll(".movie-card");

cards.forEach(card => {

const title = card.querySelector("h3").textContent.toLowerCase();

if(title.includes(filter)){

card.style.display = "block";

}else{

card.style.display = "none";

}

});

});

// Watch Button

const watchBtn = document.querySelector(".watch-btn");

watchBtn.addEventListener("click", () => {

alert("🎬 Enjoy Your Movie!");

});

// Trailer Button

const trailerBtn = document.querySelector(".trailer-btn");

trailerBtn.addEventListener("click", () => {

alert("🍿 Trailer Coming Soon!");

});

// Navbar Background Change

window.addEventListener("scroll", () => {

const navbar = document.querySelector(".navbar");

if(window.scrollY > 50){

navbar.style.background = "#000";

}else{

navbar.style.background = "rgba(0,0,0,0.8)";

}

});

// Smooth Scroll

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

anchor.addEventListener("click", function(e){

e.preventDefault();

document.querySelector(this.getAttribute("href"))
.scrollIntoView({

behavior:"smooth"

});

});

});