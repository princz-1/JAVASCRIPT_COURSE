// Code Splitting :- splitting the code into multiple bundles that can be loaded on demand. This can improve the performance of your application by reducing the initial load time.


let btn = document.querySelector('button');

btn.addEventListener('click', async function(){ 
    let heavy  = await import('./heavy.js')
    heavy.VeryHeavy();
})