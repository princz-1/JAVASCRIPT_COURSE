
// Revealing Module Pattern :- iife me jo return value hoti he wo  
//        return {
//       check : checkBalance,
//       set : setBalance,
//        width : withdraw
//    }   return karte time ham object return kar rahe he toh usko key value pair me likh skte he then usko call kar skte hai 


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
       check :  checkBalance,
        set : setBalance,
        with : withdraw
    }
})();

Bank.check();
Bank.set(15000);
Bank.check();
Bank.with(5000);


