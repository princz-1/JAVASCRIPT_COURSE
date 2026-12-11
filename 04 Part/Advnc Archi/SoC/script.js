// DOM ka code and logic ka code alag rehna chahiye 
// Separation of Concerns (SoC) ka matlab hai ki code ko alag-alag modules me divide karna taki har module ka apna ek specific responsibility ho. Isse code maintainable aur reusable banta hai.

const btn = document.querySelector('#btn');
const ul = document.querySelector('ul');


function add(n1, n2) {
    return n1 + n2;
}

btn.addEventListener('click', () => {
    const num1 = Math.floor(Math.random() * 10);
    const num2  = Math.floor(Math.random()* 10);
    console.log(`${num1} + ${num2} = ${add(num1, num2)}`);
    let li = document.createElement('li');
    li.textContent = add(num1, num2);
    ul.appendChild(li);
});


// Call Stack (Execution Context) :- Call Stack ek data structure hai jo function calls ko track karta hai. Jab bhi koi function call hota hai, to uska execution context stack me push hota hai aur jab function execute ho jata hai, to wo pop ho jata hai. Isse pata chalta hai ki kaunsa function abhi execute ho raha hai aur kaunsa function call hua tha.  

// JS single-threaded hai, iska matlab hai ki ek time me sirf ek hi kaam execute hota hai. Agar koi function long-running task perform karta hai, to wo thread ko block kar deta hai aur dusre tasks ko execute nahi hone deta. Isliye asynchronous programming ka use kiya jata hai taki long-running tasks ko background me execute kiya ja sake aur main thread free rahe. 

