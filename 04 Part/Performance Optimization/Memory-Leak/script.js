// Memory Leak :- A memory leak occurs when a program consumes memory but fails to release it back to the operating system. This can lead to increased memory usage over time, which can eventually cause the program to crash or become unresponsive.

let count = 0;
const int  = setInterval(()=>{
    if(count < 10){
        count++;
        console.log(count);
    }else{
        clearInterval(int);
        console.log('Clearing Interval');
    }
},500);