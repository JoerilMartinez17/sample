const form = document.querySelector("form");


form.addEventListener("submit", function(event){

event.preventDefault();


alert(
"Thank you! Your reservation has been submitted."
);


form.reset();


});



console.log("Lutong Bahay Grill Website Loaded");