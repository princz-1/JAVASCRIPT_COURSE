// document.querySelector("#nav").addEventListener("click", () =>{
//     alert("clicked!");
// })



// let ul = document.querySelector("ul");
// console.dir(ul)
// ul.addEventListener("click", (dets) => {
//     dets.target.classList.toggle("lt");
// })  


let a  = document.querySelector("#a")
let b  = document.querySelector("#b")
let c  = document.querySelector("#c")
let button  = document.querySelector("button")

button.addEventListener("click", () => {
    console.log("Button");
});
c.addEventListener("click", () => {
    console.log("c clicked!");
});
b.addEventListener("click", () => {
    console.log("b clicked!");
});
a.addEventListener("click", () => {
    console.log("a clicked!");
}, true);


// let inp = document.querySelector("input");
// let span = document.querySelector("span");

// inp.addEventListener("input", () => {
//     let  left  = 20 - inp.value.length;
//     span.textContent = left;

//     if(left < 0){
//         span.style.color = "red";
//     }
//     else{
//         span.style.color = "white";
//     }
// });

 