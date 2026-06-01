let box1=document.querySelector("#box1");
let box2=document.querySelector("#box2");
let box3=document.querySelector("#box3");
let box4=document.querySelector("#box4");
let box5=document.querySelector("#box5");

let boxes=document.querySelectorAll(".box");
let body=document.querySelector("body")
for(let i=0;i<boxes.length;i++){
    boxes[i].addEventListener("click",()=>{
              body.style.backgroundColor=getComputedStyle(boxes[i]).backgroundColor
    })
}