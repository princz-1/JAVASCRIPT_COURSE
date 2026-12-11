// let p = document.querySelector("p");
// p.addEventListener("dblclick", function(){
//     p.style.color = "yellow";
// })




// let h1 = document.querySelector("h1");
// function click(){
//     h1.style.color = "red";
// }
// h1.addEventListener("click",click)

// h1.removeEventListener("click",click); 

// INPUT
// let inp = document.querySelector("input")
// inp.addEventListener("input", function(dets){
//     if(dets.data !== null){
//         console.log(dets.data)
//     }
// })

//CHANGE
// let slt = document.querySelector("select")
// let device = document.querySelector("#device")
// slt.addEventListener("change", function(dets){
// device.textContent = `${dets.target.value} Device Selected!`
// })


// let h1 = document.querySelector("h1");
// h1.style.color = "red";
// window.addEventListener("keydown", function(dets){
//     if(dets.key === " "){
//         h1.textContent = "SPC";
//     }
//     else{
//         h1.textContent = dets.key;
//     }
// }) 

//CHANGE
// let btn = document.querySelector("#btn");
// let fileinp = document.querySelector("#fileinp"); 

// btn.addEventListener("click", function(){
//     fileinp.click();
// });


// fileinp.addEventListener("change",function(dets){
//     const file = dets.target.files[0];
//     if(file){
//         btn.textContent = file.name;
//     }
// })


let form = document.querySelector("form");
let inputs = document.querySelectorAll("input");
let main = document.querySelector("#main");
form.addEventListener("submit", function(dets){
    dets.preventDefault();

    let card = document.createElement("div");
    card.classList.add("card");

    let profile = document.createElement("div");
    profile.classList.add("profile");

    let img = document.createElement("img");
    img.setAttribute("src", inputs[0].value);

    let h3 = document.createElement("h3");
    h3.textContent = inputs[1].value;
    let h5 = document.createElement("h5");
    h5.textContent = inputs[2].value;
    let p = document.createElement("p");
    p.textContent = inputs[3].value;

    profile.appendChild(img);
    card.appendChild(profile); 

    card.appendChild(h3);
    card.appendChild(h5);
    card.appendChild(p);

    main.appendChild(card);
    
    inputs.forEach((inp) =>{
        if(inp.type !== "submit"){
            inp.value = "";
        }
    });
});
