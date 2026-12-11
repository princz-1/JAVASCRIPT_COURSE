// (By AI)Throttling = limiting the number of times a function can be called over time. It ensures that a function is not called too frequently, which can improve performance and prevent resource exhaustion. 


// (By Sheriyans) Throttle -> interval per chalunga, action agar hota raha and aapne ek interval bataya toh utne interval me aapka event chalega 

let input = document.querySelector("input");

function throttle(fnc, delay){
    let timer = 0;
    return function(...args){
        let now = Date.now();
        if(now - timer >= delay){
            timer = now;
            fnc(...args);
        }
    };
}

input.addEventListener("input", throttle(function(){
    console.log("Prince")
}, 1000)
);