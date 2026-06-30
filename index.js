const clock = document.getElementById('clock');

setInterval(()=>{
    let time = new Date();
    clock.textContent = time.toLocaleTimeString();
},1000)