const display = document.getElementById("display");
const reset = document.querySelector("#reset");
const stop = document.querySelector("#stop");
const start = document.querySelector("#start");


const toggle = document.querySelector("#myToggle");


toggle.addEventListener("change",()=>{
   if(toggle.checked){ 
    document.querySelector(".card").style.backgroundColor = "black";

   }
   else{
    document.querySelector(".card").style.removeProperty("background-color");
   }
})