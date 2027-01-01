const display = document.getElementById("display");
const reset = document.querySelector("#reset");
const stop = document.querySelector("#stop");
const start = document.querySelector("#start");
const closebtn = document.getElementById("modbtn");
const modal = document.querySelector(".modal");

const toggle = document.querySelector("#myToggle");


toggle.addEventListener("change",()=>{
   if(toggle.checked){ 
    modal.show();
   }
   else{
   modal.close()
   }
})

closebtn.addEventListener("click",()=>{
    modal.close();
})