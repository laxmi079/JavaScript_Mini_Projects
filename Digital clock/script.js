let clock=document.querySelector("#clock")



setInterval(() => {
    let time=new Date();
    clock.textContent=time.toLocaleTimeString();
}, 1000);