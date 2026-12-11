// Constructor
// humein sheekna factories banaana, matlab ki aap ek bar blueprint bana do ki har object kaisa dikhega and hum log naye naye objects with different values bana paaye, yahi uper uper se poora kaam hai OOPS mein

function CreatePecil(name, price, color,comapny){ //jo function ham new se chalate he usko ham constructor kehhte he jiske function ke name ka first letter captial rehta he 
    this.name = name;
    this.price = price;
    this.color = color;
    this.comapny = comapny;    
}

CreatePecil.prototype.write = function(text){
        let h1 = document.createElement("h1");
        h1.textContent = text;
        h1.style.color = this.color;
        document.body.appendChild(h1);
    }
let pencil1 = new CreatePecil("Apsara", 20, "Balck","Natraj");
let pencil2 = new CreatePecil("Doms", 15, "red","Doms");




// Prototype
// agar tumhaara constructor function koi field apne prototype per attach karle to us constructor se banne waale sabhi new instances yaani ki objects ke pass wo field automatically chali jaati hai 

// CreatePecil.prototype.company = "Natraj"


