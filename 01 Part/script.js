// var let const 
// Declaration and Initialization 
    // var a; Declaration 
    // var a = 10; First Value Assign (Declaration and Initialization)

const { createElement } = require("react")

// Global Scope
            //   var x = 1; 
            //   {
            //     var x = 2;
            //   }
            //   console.log(x);

 // Block Scope
            // let x = 1;
            // {
            //     let x = 2;
            //     console.log("Inside block: " , x);
            // }
            // console.log("Outside block: " , x);


// Dynamic Typing -> js me variable ka type change ho sakta hai 


// type coercion -> concept jisme apka ek type automatically dusre type me convert ho jata hai

/*
let x = 10;
let y = 20;
 if(x>5 && y<30){
    console.log('A');
 }else{
    console.log('B');
 }

 let isAdmin = false;
 let isLoggedIn = true; 
 if(isAdmin && isLoggedIn){
 console.log('Access Granted')
 }else{
    console.log('Access Denied')
 }


 let temp  = 30;
 if(!(temp>20)){
    console.log('Yeahhh!!!!!')
 }else{
    console.log('Yooolooo')
 }


 let a = 0;
 if(a){
    console.log('true');
 }else{
    console.log('false')
 }

 let score = 25;

 let grade = score >= 90 ? 'A' : score >= 75 ? 'B' : score >= 60 ? 'C' : 'Fail';
 
 console.log(grade);

 let Range = 70;

 let status = Range > 100 ? "GOLD" : Range > 70 ? "SILVER" : "BRONZE" 
 
 console.log(status)


 let loggedIn = true;
 let token = false;

 let access = loggedIn && token ? "Allow" : "Deny";

 console.log(access)

 let p = 3
 p++;
 console.log(p)

 let i = 3
 let m = i++
 console.log(i,m)


 let q = 3
 let u = ++q

 console.log(q,u)

*/

/*
function Getgrade(score){
    if(score >= 90 && score <= 100) return 'A'
    if(score >= 80 && score <= 89) return 'B'
    if(score >= 60 && socre <= 79) return 'C'
    if(score >= 30 && score <= 59) return 'D'
    if(score >= 0) return 'Fail'
    else return 'Invalid Score❌'
}
console.log(Getgrade(89))

*/


// function rps(user , computer){
//     if(user === computer) return "Drew"
//     if(user === "rock" && computer === "scissor") return "user"
//     if(user === "paper" && computer === "rock") return "user"
//     if(user === "scissor" && computer === "paper") return "user"
    
//     return "computer"

// }
// console.log(rps("scissor" , "paper"))


// Q1 Print numbrs from 1 to 10 using a for loop 
// for(let i = 1; i<=10; i++){
//     console.log(i);
// }

// Q2 Print numbers from 10 to 1 using a while loop 

// for(let i = 10; i>0; i--){
//     console.log(i)
// }

// let k = 10;
// while(k>0){
//     console.log(k)
//     k--;
// }


// Q3 Print even numbers from 1 to 20 using a for loop 

// for(let i =1; i<=20; i++){
//     if(i%2 === 0){
//         console.log(i)
//     }
// }


// Q4 Print even numbers from 1 to 20 using a for loop 

// let i = 1;
// while(i<=15){
//     if(i%2 === 1){
//         console.log(i)
//     }
//     i++;
// }


// Q5 Print the multiplication table of 5 (i.e., 5 x 1 = 5.... 5 x 10 = 50)

// for(let i = 1; i<=10; i++){
//     console.log(`5 X ${i} = ${5 * i}`)
// }

// let  i = 1;
// while(i<=10){
//     console.log(`5 x ${i} = ${5 * i}`);
//     i++;
// }

// Q6 Find the sum of numbers from 1 to 100 using a loop 

// let sum = 0;
// for(let i = 1; i<=100; i++){
//     sum = sum + i;
// }

// console.log(sum)


// Q7 Print all numbers between 1 to 50 that are divisible by 3

// for(let i = 1; i<=50; i++){
//     if(i%3 === 0){
//         console.log(i)
//     }
// }

// Q8 Ask the user for a number and print whether each number form 1 of that number is even or odd (i.e, "1 is odd" , "2 is even",...)

// let val = prompt("Give a number: ");

// for(let i = 1; i<=val; i++){
//     if(i%2 === 0){
//         console.log(`${i} is even`);
//     }else{
//         console.log(`${i} is odd`)
//     }
// }


// Q9 Count how many numbers between 1 to 100 are divisible by both 3 and 5 

// for(let i = 1; i<=100; i++){
//        if(i%3 === 0 && i%5 === 0){
//         console.log(i)
//     }
// }

// Q10 Stop at first Multiple of 7 

// for(let i = 1; i<=100; i++){
//     console.log(i)

//     if(i % 7 === 0){
//         break;
//     }
// }


// Q11 Skip Multiples of 3 
// write a loop from 1 to 20 That 
// [i] Skips numbers divisible by 3
// [ii] Prints all others
// use continue

// for(let i = 1; i<=20; i++){
//     if(i%3 === 0) continue;
//     console.log(i)
// }


// Q13 Print First 5 odd numbers only 
// Write a loop from 1 to 100 that:
// [i] Prints only 5 odd numbers 
// [ii] then stop the loop 
// use both if, continue, and a counter + break
// Expected Output:
// 1 3 5 7 9

// let count = 0;
// for(let i = 1; i<=100; i++){
//     if(i%2 === 1){
//         count++;
//         console.log(i)
//     }
//     if(count === 5) break;
// }


// Q1 What's the diferent between function declaration(statment) and expression in terms of hoisting ?


// // function declaration(statement)
// abc();
// function abc(){

// }


// // Function Expression = its not working throw error
// abc();
// let abc = function(){

// }


// it is a function hoisting 
// greet();
// function greet(){
//    console.log("Hello!")
// }


// Q2 what is fat arrow function ?

// let multiply = (a,b) =>{
//    return a*b;
// }

// console.log(multiply(5,5));


// Q3 Identify  Perameters and arguments 
// function welcome(name){ // Perameter
//    console.log(name);
// }
// welcome("Prince"); //Argument


// // Q4 
// function Sayhi(name = "Guest"){
//    console.log("Hi", name);
// }
// Sayhi();


// Q5  What does the ...operator mean in Parameters?

// function abc(a,b,c, ...val){
//    console.log(a,b,c,val);
// }
// abc(1,2,3,4,5,6);

// Q6 Use rest parameter to accept any number  of scores and return the total 

// function getScore(...scores){
//    let total = 0;
//    scores.forEach(function(val){
//       total = total + val;
//    });
//       return total;
// }
//    console.log(getScore(10,20,30,40));


// Q7 Using Early return 

// function checkAge(age){
//    if(age<18) return "Too Young";
//    return "Allowed";
// }
// console.log(checkAge(25));



// Q8 Pass a function into another function and execute it inside.

// function abc(val){
//    val(); 
// }
// abc(function a(){
//    console.log("Prince");
// })



// Q9 Convert the above function into a pure function 
// let total = 0;

// function addTotal(num){
//    let newtotal = total;
//    newtotal += num;
// }

// What is a closure? When is it created ?
// function abc(){
//    let val = 0;
//    return function(){
//       console.log(val);
//    }
// }

// function outer(){
//    let count = 0;
//    return function(){
//       count++;
//       console.log(count);
//    };
// }
// const counter = outer();
// counter();
// counter();



// Convert this normal function into an IIFE 
// (function init(){
//    console.log("Initialized");
// })();

// //Write a BMI calculator
// function bmi(weight,height){
//    return weight / (height * height);
// }

// console.log(bmi(69, 1.7).toFixed(2))


// Create  a resuable discount calculator(HOF)
// function discountCalculator(discount){
//    return function(price){
//       return price - price * (discount / 100);
//    };
// }
// let ten = discountCalculator(10);
// let twenty = discountCalculator(20);
// console.log(ten(1200));
// console.log(twenty(1200));


// Build a counter using closure

// function counter(){
//    let count = 0;
//    return function(){
//       count++;
//       return count;
//    }
// }

// let c = counter();
// console.log(c());
// console.log(c());
// console.log(c());
// console.log(c());

// let d = counter();
// console.log(d());
// console.log(c());


// Create a pure function to transform a value 
// function double(val){
//    return val*2;
// }

// console.log(double(5));

// Use IIFE to isolate variables 
// (function (){
//    const password = "Secret Password"
//    console.log(password)
// })();

//// ARRAYS 

// Push
// let arr = [1,2,3,4,5]
// arr.push(2);  add value in the back side

// Pop 
// let arr = [1,2,3,4,5];
// arr.pop();  remove one value in the back side 

// Shift
// let arr = [1,2,3,4,5];
// arr.shift(); remove one value form the front

// Unshift
// let arr = [1,2,3,4,5];
// arr.unshift(2);  add the value from font side 

// Splice
// let arr  = [1,2,3,4,5];
// arr.splice(0,2); //cut the mention part and remining are printed


// Slice
// let arr = [1,2,3,4,5];  main element are same
// let newarr = arr.slice(0,3); create a copy from another variable and then give the cut part 

// Reverse
// let arr = [1,2,3,4,5]
// arr.reverse(); it is the reverse the main array 


// Sort accept the function
// let arr = [2,1,5,3,6,7];
// let sr = arr.sort(function(a,b){
//    return a - b
// })    sorting the array in acending(a - b) and decending(b - a) order 


// forEach accept the function
// let arr = [12,4,5,76,8];
// let fr = arr.forEach(function(val){
//    console.log(val+5);    it's going the single single element and then print 
// })


// Map accept the function 

// let arr = [1,22,34,4,25];
// map sirf tab use krna hai jab aapko ek naya array banana hai pichle array ke data ke basis per

// map dikhte he sath man mein ek blank array bana liya karo 

// let newarr = arr.map(function(val){
//    if(val > 10) return val; else return 10
// })
// use of map :- jab bhi aapko esa koi case dikh jaye jaha per ek array se naya array banega and wo naya array kuch values ko rakhega tab map lagega 


// Filter accept the function 
// let arr = [1,2,3,4,5,6,7,8];
// let newarr = arr.filter(function(val){
//    if(val > 4) return true ;   // in this array function are using the current array and filter the values like (val > 4)  wohs the smaller then 4 values are cut and then other print  
// })  
 

// Reduce accept the function 
// let arr = [1,2,3,4,5];
// let ans = arr.reduce(function(accumulator , val){
//    return accumulator + val;   it is the using for adding the all elements of the array 
// },0);


// Find accept the function
// let arr = [1,2,3,4,5,6,7];
// let va  = arr.find(function(val){
//    return val === 6;  in this function array are find the perfect value and print
// })


// Some accept the function
// let arr = [10,59 ,80,90];
// let ans = arr.some(function(val){
//    return val > 85; in this array function if any element are setisfy by my condition then the print on the console (True or False)     
// })

// Every accept the function 
// let arr = [10,20,30,40,50,60];
// let eve = arr.every(function(val){
//    return val > 10;  it is the opposite of the some array function
// })


// let arr = [1,2,3,4,5,6,7];
// let arr2 = [...arr]; Spread

// Create an aaray with 3 fruits and print the second fruit.
// let fruit = ["Apple", "Guava", "Banana"];


// Add "Mangoes" at the end and "Pinepple" at the beginning of this array:
// let fruits = ["Apple", "Banana"];
// fruits.push("Mangoes");
// fruits.unshift("Pineapple");


// Replace "Banana" with "Kiwi" in the array above.
// let fruits = ["Apple", "Banana"]
// fruits.pop();
// fruits.push("Kiwi");


// What's the difference between .push() and .unshift()?
// .push() is the add element in the end og array 
// .unshift() is the add front of the element tin the array 

//Remove the last item from this array using a method: 
// let numbers = [1,2,3,4,5];
// numbers.pop();

// Insert "Red" and "Blue" at index 1 in this array:
// let colors = ["Yellow" , "Green"];
// colors.splice(1,0, "Red" , "Blue")

// Extract only the middle 3 elements from this array 
// let items = [1,2,3,4,5,6,7];
// let newarr = items.slice(2,5)
// console.log(newarr)

// Sort this array alphabetically and then reverse it:
// let names = ["Zara", "Arjun", "Mira", "Bhavya"];
// names.sort().reverse();

//Use .map() to square each number:
// let arr = [1,2,3,4];
// let newarr =arr.map(function(val){
//    return val*val;   
// })


// Use .filter() to keep numbers greater thant 10.
// let arr = [1,20,4,50];
// let newarr = arr.filter((val)=>{
//    return val > 10;
// });                                 

// Use .reduce() to find the sum of this array:
// let arr = [10,20,30,450,70];
// let newarr = arr.reduce((accu, val)=>{
//    return accu + val;
// });


// Use .find() to get the first number less then 10:
// let arr = [12,15,3,8,20];
// let newarr =  arr.find((val)=>{
//    return val < 10;
// });


// Use .some() to check if any student has scored below 35:
// let arr = [45,60,28,90];
// let newarr = arr.some((val)=>{
//    return val < 20;
// });

// Use .every() to check if all numbers are even:
// let arr = [2,4,6];
// let newarr = arr.every((val)=>{
//    return val%2 === 0;
// });

// Destructure this array to get firstName and lastName
// let fullName = ["Harsh" , "Sharma"];
// let [firstName, lastName] = fullName;

// Merge two arrays using spread operator:
// let a = [1,2];
// let b = [3,4];
// let c = [...a, ...b];

// Add "India" to the start of this array using spread:
// let countries  = ["USA", "UK"];
// countries = ["India", ...countries];

// Clone this array properly (not by reference)
// let arr = [1,2,3];
// let arr2 = [...arr];


// Create an object for a student with name , age, and isEnrolled.
// let obj = {
//    name : "Prince",
//    age : 21,
//    isEnrolled : true,
// };

// Can an object key be a number or boolean? try this 
// const obj = {
//    true : "Yes",
//    42 : "answer",
// };
// console.log(obj[true]);

// Access the value of "first-name" from this object: 
// const user = {
//    "first-name" : "Prince"
// };
// user["first-name"];


// Given a dynamic key let = "age", how will you access user[key]?
// let key = "age";
// const user = {
//    age : 21,
// };

// From the object below, print the latitude:

// const address = {
//    city: "Banglore",
// coordinates: {
//       lat: 23.2,
//       lng: 77.4,
//    },
// };
// address.coordinates.lat;

// What will happen if coordinates is missing? How can you prevent errors?
// const address = {
//    city: "Banglore",
// coordinate: {
//       lat: 23.2,
//       lng: 77.4,
//    },
// };
// address?.coordinates?.lat;


// Destructure the city and lat from the location object above. 
// const profile = {
//    name: "Prince Panchal",
//    username: "Princz.1",
//    contact: {
//       mob: 8690914465,
//       email: "dixitpanchal001@gmail.com",
//    },
// };

// let {name} = profile;
// let {email} = profile.contact;

// Destructure the key "first-name" as a variable called firstName.
// const user = {
//    "first-name": "Prince",
// }

// let {"first-name": firstName} = user;

// Use for-in to log all keys in this objects:
// const course ={
//    title: "JavaScript",
//    duraction: "4 Week",
// };
// for(let key in course){
//    console.log(key);
// }

// Use Object.entries() to print all key-values paird as:
// title: JavaScript
// duraction: 4 Week
// const course ={
//    title: "JavaScript",
//    duraction: "4 Week",
// };

// Object.entries(course).forEach((val)=>{
// console.log(val[0] + ": " + val[1]);
// });

// Spread copy original
// const original = {
//    a: 1,
//    b: 2,
// };
// const copy= {...original};

// What is the issue?
// const obj1 = {
//    info:{
//       score: 80
//    },
// };
// const clone = {...obj1};
// clone.info.score = 100;
// console.log(obj1.info.score); //?

// Deep clone the obj1 safely.
// const obj1 = {
//    info:{
//       score: 80,
//    },
// };

// let newobj = JSON.parse(JSON.stringify(obj1));
// newobj.info.score = 100;


//Rewrite this safely optional chaining:

// const person = {}
// console.log(person?.profile?.name); // ❌ 

// Use a variable to dynamically assign a property 
// const key = "Role";
// let obj = {
//    name: "Prince",
//    [key]: "Admin",
// };


// let nums = [10,20,30];
// nums.forEach((num)=>{
//    console.log(num);
// });

