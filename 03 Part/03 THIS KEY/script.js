// this keyword special keyword hai, kyuki jaise baki saare keyword ki value ya unka nature same rehta hai this ki value ya nature badal jaata hai is baat se ki aap usse kaha use kar rahe ho
// this ki value 
// ---------------------------
// global - window
// function - window 
// method with ES5 function - Object
// method with ES6 arrow function - window
// ES5 function inside ES5 function method - window 
// arrow function inside ES5 function method - Object
// event handler - Element
// class - blank Object


//global scope

console.log(this); // Window

// function scope
function abcd(){
    console.log(this);
}
abcd(); // Window

// Method 
let obj = {
    name:"Harsh",
    sayName: function (){  // ek function jo kisi object me ho usse method kehte hai  
        console.log(this.name); //object me this keyword pura object ho jata he 
    },
};
obj.sayName(); // this ki value method me object ho jati hai 

// event handler 
document.querySelector("h1").addEventListener("click", function(){
    console.log(this.style.color="red");
})

// Class
class Abcd{
    constructor(){
        console.log("hyehye")
        this.a = 12; // class k under this ki value blank object hoti hai jab aap usko new keyword k sath call karte ho tb 
    }
}
let val = new Abcd(); 
console.log(val) 



// call, apply, bind 
// function ko call karte waqt aap set kr sakte ho ki uski this ki value kya hogi 

let OBJ = {
    name: "Prince",
    age: 22
}

function ABCD(a,b,c){
    console.log(this, a, b, c)
}
ABCD.call(OBJ,1,2,3);// call method me aap pehle this ki value set karte ho fir uske baad function ke arguments ko pass karte ho

ABCD.apply(OBJ,[1,2,3]); // apply method me aap pehle this ki value set karte ho fir uske baad function ke arguments ko array me pass karte ho

ABCD.bind(OBJ,1,2,3); 
let fnc = ABCD.bind(OBJ,1,2,3); // bind method me aap pehle this ki value set karte ho fir uske baad function ke arguments ko pass karte ho aur fir usko call karte ho
fnc();

