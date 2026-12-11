// sync or async 

// aisa code jo line by line chale hota he sync code

// or 

// aisa code jab chalne ke liye ready ho jaye tab chale wo hai asnyc 

function KuchDerBaad(fnc){
    setTimeout(fnc,Math.floor(Math.random()*20)*1000);
}
 KuchDerBaad(function(){console.log("hey");}); // Ek function ko agar aap ek aur function bhej rahe ho paremeter mein, to wo perameter waala function keehlata he CALLBACK  

