


let start=document.querySelector("#start");
let stop=document.querySelector("#stop");
let body=document.querySelector("body");


let intervalID=true;

let randomcolor=()=>{
    let hex="0123456789ABCDEF"
    let color="#";
    for(let i=0;i<6;i++)
    {
        color+=hex[Math.floor(Math.random()*16)]
    }
    return color;
}

let funcstart=()=>{
    body.style.backgroundColor=randomcolor();
}

start.addEventListener("click",()=>{
  if(intervalID==true)
  {
     intervalID=setInterval(funcstart, 10);
  }
})

stop.addEventListener("click",()=>{
     clearInterval(intervalID);
     intervalID=true;
})