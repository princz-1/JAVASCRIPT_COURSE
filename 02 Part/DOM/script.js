
// document.getElementById("id")
// console.dir(id)


// let franch = document.getElementsByClassName("franch")
// console.dir(franch)

// let h1 = document.querySelector("h1")
// h1.textContent = "Sorry my name is Pinchuuu"

// let h3 = document.querySelector("h3")
// h3.innerHTML = "<i>Hello</i>"


// let h4 = document.querySelector("h4")
// h4.innerText = "meowwwwwwww!!!"


// let h2 = document.querySelectorAll("h2")
// // h2.innerHTML = "<i> Bonjour!</i>"
// console.log(h2)

// let a = document.querySelector("a")
// a.removeAttribute("href")

// a = document.querySelector("a")
// a.setAttribute("href", "https://google.com")
 
// let img = document.querySelector("img")
// img.setAttribute("src", "https://plus.unsplash.com/   premium_photo-1786552941093-cfa31e3fe2d0?q=80&w=875&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D")

// img.removeAttribute("src")

// console.log(img.getAttribute("src"))


// let h5 = document.createElement("h5");
// h5.innerText = "My Name Is Shubh"
// document.body.prepend(h5)

// let h6 = document.createElement("h6")
// console.log(h6)

// let h1 = document.createElement("h1")
// h1.textContent = "Me bhar se aaya hu "
// document.querySelector("div").prepend(h1)


// let p1  = document.querySelector("#p1")
// p1.textContent = "My name is Prince Panchal"

// Select all <li> elements and print their text using a loop.
// let lis= document.querySelectorAll("li")
// lis.forEach(function(val){
//     console.log(val.textContent);
// })
            // OR
// for(i=0; i<lis.length; i++){
//     console.log(lis[i].textContent)
// }

// Select a paragarph and replace its content with : <b> Updated</b> by JS
// let p = document.querySelector("p")
// p.innerHTML = "<b> Updated</b> by JS"

// How do you get the src of an image using JS?
// let img = document.querySelector("img")
// console.log(img.getAttribute("src"))

// What does setAttribute() do?
// document.querySelector("img").setAttribute("src", "https://plus.unsplash.com/premium_photo-1661869578542-60e408846cbf?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D")

// Select a link and update its href to point to https://google.com
// document.querySelector("a").setAttribute("href", "https://google.com")

//Add a title attribute to a div dynamically.
// document.querySelector("div").setAttribute("title", "Some info")

// Remove the disabled attribute from a button
// let btn = document.querySelector("button")
// btn.removeAttribute("disabled")

// Can you remove an element using removeChild()
// document.querySelector("div button").remove();
// Create a new list them <li> New task</li> and add it to the end of a <ul>.
// let ul = document.querySelector("ul");
// let li = document.createElement("li");
// li.textContent = "New Task";
// ul.appendChild(li);

// Create a new image element with a placeholder source and add it at the top of a div.
// let img = document.createElement("img")
// img.setAttribute("src","https://plus.unsplash.com/premium_photo-1742493663512-4155bf0cc343?q=80&w=1033&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D")
// img.classList.add("placeholder");
// document.querySelector("div").prepend(img);

// Select the first item in a list and delete it from the DOM
// let ul = document.querySelector("ul")
// let li = document.querySelector("li")
// ul.removeChild(li)

// How do you change the background color of an element?
// let h1 = document.querySelector("h1")
// h1.style.backgroundColor = "red";

// Add a highlight class to every even item in a list.
// let li = document.querySelectorAll("ul li:nth-child(2n)");
// console.log(li)
// li.forEach(function(ele){
//     ele.classList.add("highlight");
// })

// Set the font size of all <p> elements to 8px using .style
let p = document.querySelectorAll("p");
p.forEach(function(ele){
    ele.style.fontSize = "18px";
})