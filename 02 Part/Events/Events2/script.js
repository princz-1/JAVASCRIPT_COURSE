// MOUSE EVENTS
// let abcd = document.querySelector("#abcd");

// abcd.addEventListener("mouseover", () => {
//     abcd.style.backgroundColor = "blue";
// })

// abcd.addEventListener("mouseout", () =>{
//     abcd.style.backgroundColor = "red";
// })


let abcd = document.querySelector("#abcd");
let img = document.querySelector("img")
window.addEventListener("mousemove", (dets) =>{
    abcd.style.top = dets.clientY + "px";
    abcd.style.left = dets.clientX + "px";
});

