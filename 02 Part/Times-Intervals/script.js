//INTERVALS
let cou = 10; 

let interval = setInterval(()=>{
    if(cou>=0){
        console.log(cou);
        cou--;
    }else{
        clearInterval(interval);
    }
},1000)


//DOWNLOADER 
let count = 0;
let seconds = 5;
let progress = document.querySelector(".progress-bar");
let text = document.querySelector("#percentText");

let intv = setInterval(()=>{
    if(count<=99){
        count++;
        progress.style.width = `${count}%`; 
        text.textContent = `${count}%`; 
    }else{
        document.querySelector(".title").textContent = "Downloaded.";
        clearInterval(intv);
    }

},(seconds * 1000) / 100);

