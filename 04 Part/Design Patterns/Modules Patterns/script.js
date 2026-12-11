// Module Pattern (IIFE) immidiatily invoke function 

// Module Pattern ek design pattern jai jisme hum apna code ek self executing function (IIFE) ke ander likhte he, taki variables aur functions private rahe.

// Iske ander se hum sirf wahi chize return karte he jo bahar use karni he.

// Is pattern ka main fyda hai data hiding (encpsulation), aur clean structure, taaki code secure, reusable aur manageable ban sake.


// (IIFE) immidiatily invoke function 
let Bank = (function (){
    let BankBalance = 12000;

    function checkBalance(){
        console.log(BankBalance);
    }

    function setBalance(val){
        BankBalance = val;
    }

    function withdraw(val){
        if(val <= BankBalance){
            BankBalance -= val;
            console.log(BankBalance);
        }
    }
    return {
        checkBalance,
        setBalance,
        withdraw
    }
})();

Bank.checkBalance();
Bank.withdraw(11000);
Bank.checkBalance();
