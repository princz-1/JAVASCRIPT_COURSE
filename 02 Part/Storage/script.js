//LocalStorage ->  aapke browser ke ander data store karna jo ki browser band hone par bhi delete nahi hoga  5mb tak ka data store krta he 

// Store kaise kare -> setItem
// data fetch kaise kare -> getItem
// remove kaise kare -> removeItem
// update kaise kare -> setItem
// clear -> clear

// localStorage.removeItem("name","shubh");

// -----------------------------------------------------------------

// SessionStorage -> ye temporary data  save karta he agar web refresh ho jaye toh data clear ho jata he 5mb tak ka data store krta he

// Store kaise kare -> setItem
// data fetch kaise kare -> getItem
// remove kaise kare -> removeItem
// update kaise kare -> setItem
// clear -> clear

// sessionStorage.setItem("name", "prince");
// let val = sessionStorage.getItem("name");
// console.log(val);
// sessionStorage.setItem("name", "Shubh");
// sessionStorage.clear("name");

// localStorage.setItem("friends", JSON.stringify(["prince", "shubh", "parth"]));
// let fr = JSON.parse(localStorage.getItem("friends"));
// console.log(fr);

// -----------------------------------------------------------------

//Cookies -> browser mein chota data store karne k liye cookie ka istemaal karte he hai 
// cookie mein jo bhi data store karoge wo data page reload per automatically sever per jaayega

// document.cookie =   "email  = prince@gmail.com";
// document.cookie = "age = 21";

// -----------------------------------------------------------------

const isDark = window.matchMedia(
    '(prefers-color-scheme: dark)'
).matches;

document.body.classList.add(
    isDark ? "dark" : "light"
);









