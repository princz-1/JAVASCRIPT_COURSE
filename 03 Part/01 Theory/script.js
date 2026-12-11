// Scope hai ke aap apne created variables and functions kaha tak use kar skte ho 
// line 1 --- variable ko kaha tak use kar skta hu yahi scope hai 

// Function Scope :- Function ke ander he use ho sakti he 
// Global Scope :- Poore code main kahi bhi use ho skti he
// Bock Scope :- {} Curly braces mein he use ho skti he 

// Agar aapka code kisi bhi {} ke under he to aapka code global hai 


// ===================================


// Execution content
// js sabse pelhe jaise he aapka function dekhta he sabse pelhe js banaata  he  execution context, ye ek process he jo ki do different phases mein chalta he, memory phase doosre ka naam he execution phase (Hypothetical scenerio)


// ===================================


// JS - Lexical Scoping -> ki aap kaha per physically available ho ye poori tareeke se depend karta he ki aap kya access kar paoge 


// ===================================

// Dynamic Scoping -> kaha se call kar rahe ho uspe depend karega ki kya value milegi example:- 

let a  = 20;
function abc(){
    console.log(a);
}

function def(){
    let a = 15;
    abc();
}

// NOTE :- This is not using in JS


// ===================================


// Closures hote he function jo kisi parent function k under ho or ander wala funtion return ho raha ho, and returning function use  kare, parent function ka koi variable example:-

    function abcd(){
        let a = 12;
        return function (){
            console.log(a);
        };
    }

// Advantage and Disadvantage
// Private variables 
// Global pollution 

    function ABC(){
        let a = 12;
        return function(){
            console.log(a);
        };
    }
    let fun = ABC();
    fun(); // 12
    
// ye sach he function ke khatam hone pe aapka funtion and uske variables khtm hojate he, per jab bhi closure banta he to aapka function aur uske variables ka ek backlink banaya jaata he aur uska naam hota he [[environment]]



// ===================================


// Private Counter

function countForME(){
    let c = 0;
    return function (){
        c++;
        console.log(c);
    }
}
let fnc = countForME();
fnc(); // It is increasing own C 
fnc();
fnc();

let fnc2 = countForME();
fnc2(); // It is increasing own C 
fnc2();
fnc2();
fnc2();
fnc2();
fnc2();
fnc2();