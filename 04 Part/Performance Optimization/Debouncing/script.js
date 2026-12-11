//(By AI) Debouncing -> aap koi action kar rahe ho aur aap chahte ho ki woh action baar baar na ho, balki ek certain time ke baad hi execute ho. Isse performance improve hoti hai aur unnecessary function calls avoid hote hain.

// (By Sheriyans) Debouncing -> aap koi action kar rahe ho and aap ye nahi chaahte har action pe kuch ho, jab bhi mere actions ke beech mein koi specific gap aajaye to fir reaction performance 


let input = document.querySelector("input");

function debounce(fnc, delay){
    let timer;
    return function(...args){
        clearTimeout(timer);
        timer = setTimeout(()=>{
            fnc(...args)
        }, delay);
    };
}
input.addEventListener("input", debounce(function (dets){
    console.log(dets);
}, 1000));
