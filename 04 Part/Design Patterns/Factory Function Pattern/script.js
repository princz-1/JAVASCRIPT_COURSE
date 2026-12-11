// Factory Function Pattern 

// Ek Function banate ho jo objects create krta hai (factory = object banane ki machine)

// Factory Function Pattern ek aisa design pattern hai jisme hum ek simple function likhte hai jo naye objects banakar return karta hai, bina class ya new keyword use kiye. 

// Is pattern ka main idea hai -> object creation ko ek function ke through control karna. 

// Har baar jab tum factory function call karte ho, tumhe ek naya object milta hai jisme apne methods aur (agar chaho to) private data ho skta he.
 
// Yeh pattern specially useful hai jab tumhe ek hi type ke bohot saare objects chahiye, jaise users, products, tasks, etc.

function createProduct(name,price){
    let stock = 10;
    return {
        name,
        price,
        checkStock(){
            console.log(stock);
        },
        buy(qty){
            if(qty <= stock){
              stock -= qty;
              console.log(`${qty} pieces Booked and ${stock} pieces Left.`);
              } else{
                console.error(`We only have ${stock} pieces left.`);  
            }
        },
        refill(qty){
            stock += qty;
            console.log(`Refilled the stock - ${stock} pieces now.`);
        }
    };
}

let iphone = createProduct("iphone", 70000);
iphone.buy(5);
iphone.refill(50);

let car = createProduct("Verna", 1200000)
car.checkStock();
car.buy(2);


