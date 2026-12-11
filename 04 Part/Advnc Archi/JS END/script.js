// Stack :- Stack ek data structure hai jo Last In First Out (LIFO) principle pe kaam karta hai. Isme last me jo item add hota hai, wo pehle remove hota hai. Call stack bhi ek stack data structure hai jo function calls ko track karta hai. Jab koi function call hota hai, to uska execution context stack me push hota hai aur jab function execute ho jata hai, to wo pop ho jata hai.

// Call Stack (Execution Context) :- Call Stack ek data structure hai jo function calls ko track karta hai. Jab bhi koi function call hota hai, to uska execution context stack me push hota hai aur jab function execute ho jata hai, to wo pop ho jata hai. Isse pata chalta hai ki kaunsa function abhi execute ho raha hai aur kaunsa function call hua tha.  

// JS single-threaded hai, iska matlab hai ki ek time me sirf ek hi kaam execute hota hai. Agar koi function long-running task perform karta hai, to wo thread ko block kar deta hai aur dusre tasks ko execute nahi hone deta. Isliye asynchronous programming ka use kiya jata hai taki long-running tasks ko background me execute kiya ja sake aur main thread free rahe. 

// Web APIs :- Web APIs browser ke dwara provide kiye gaye features hote hain jo JavaScript ke liye available hote hain. Ye APIs asynchronous tasks ko handle karne me help karte hain jaise ki setTimeout, fetch, DOM manipulation, etc. Jab hum in APIs ka use karte hain, to ye tasks background me execute hote hain aur jab wo complete ho jate hain, to unka callback function call stack me push hota hai.  


// Event Loop :- Event Loop ek mechanism hai jo call stack aur task queue ke beech me kaam karta hai. Jab call stack empty hota hai, to event loop task queue me se next task ko call stack me push karta hai aur execute karta hai. Isse asynchronous tasks ko handle kiya jata hai aur main thread free rahta hai.

// Task Queue :- Task Queue ek data structure hai jo asynchronous tasks ke callbacks ko store karta hai. Jab koi asynchronous task complete hota hai, to uska callback function task queue me push hota hai. Event loop continuously check karta hai ki call stack empty hai ya nahi, agar empty hai to wo task queue me se next task ko call stack me push karta hai aur execute karta hai.

