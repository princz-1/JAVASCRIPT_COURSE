
// class CreatePencil {
//     constructor(name,company,price,color){
//         this.name = name,
//         this.company = company,
//         this.price = price,
//         this.color = color
//     }
//     erase(){
//         document.body.querySelectorAll("h1").forEach((elem)=>{
//             if(elem.style.color === this.color)
//                 elem.remove();
//         })
//     }
//     write(text){
//         let h1 = document.createElement("h1");
//         h1.textContent = text;
//         h1.style.color = this.color;
//         document.body.appendChild(h1);
//     }
// }

// let p1 = new CreatePencil("Natraj", "Natraj", "20", "black");
// let p2 = new CreatePencil("apsara", "apsara", "20", "blue");



// Entends or Super
class Chat {
    constructor(name, address,username,email){
        this.name = name,
        this.address = address,
        this.username = username ,
        this.email = email,
        this.role = "User"
    }
    checkrole(){
        return `Your are an ${this.role}`;
    }

    write(text){
        let h1 = document.createElement("h1");
        h1.textContent = `${this.name} : ${text}`;
        document.body.appendChild(h1);
    }
}

class Admin extends Chat {
    constructor(name, address, username, email){
        super(name, address, username, email)
        this.role = "ADMIN"
    }    
    remove(){
        document.body.querySelectorAll("h1").forEach(function(elem){
            elem.remove();
        })
    }
}
let u1 = new Chat("Prince", "Partapur", "Prince@123", "prince@gmail.com");
let u2 = new Chat("Shubh", "Busstand", "shubh-1", "shubh12@gmail.com");
let a1 = new Admin("Kaloo", "Delhi", "boss-1", "boss01@gmail.com");


// Prototypal inheritance or classical inheritance 
// ek object hai aap chaho toh uski saari props/methods ko inherit kara dete ho doosre object se

let  Coffee = {
    color : "dark",
    drink : function(){
        console.log("Gut gut gut..............");
    }
}

let mocha = Object.create(Coffee);
mocha.test = "bitter";
mocha.drink();


