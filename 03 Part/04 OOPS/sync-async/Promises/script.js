// Promises:- A promise is an object that represents the eventual completion or failure of an asynchronous operation and its resulting value.

let pr = new Promise(function(res,rej){
    setTimeout(() => {
    let rn = Math.floor(Math.random() * 10);    
    if(rn > 5) res("Resolved With "+rn);
    else rej("Rejected With "+rn);
    },3000);
});

// pr.then(function(val){
//     console.log(val);
// }).catch(function(val){
//     console.log(val);
// })  instead of this lines we are mostly using async things 


async function abcd(){
    try{
        let val = await pr;
        console.log(val);
    }
    catch(err){
        console.log(err);
    }
}
abcd();