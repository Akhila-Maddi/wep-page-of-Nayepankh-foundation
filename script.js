document.addEventListener("DOMContentLoaded", function(){

let form = document.getElementById("volunteerForm");

if(form){

form.addEventListener("submit", function(e){

e.preventDefault();

alert("Thank You For Volunteering!");

});

}

});