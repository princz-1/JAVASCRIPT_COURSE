// let nm = document.querySelector("#name");
// let form = document.querySelector("form");

// form.addEventListener("submit", (dets) => {
//     dets.preventDefault();
  
//     const regex = /^[a-zA-Z0-9_-]{3,16}$/;;

//     let ans  = regex.test("$prince-panchal");
//     console.log(ans);
// });

let email = document.querySelector("#email");
let password = document.querySelector("#password");
let form = document.querySelector("form");

form.addEventListener("submit", (dets) => {
    dets.preventDefault();
    
    document.querySelector("#emailError").textContent = "";
    document.querySelector("#passwordError").textContent = "";


    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
        
    let emailans = emailRegex.test(email.value);
    let passwordans = passwordRegex.test(password.value);
    let isValue = true;

        if(!emailans){
            document.querySelector("#emailError").textContent = "Email Is Incorrect!";
            document.querySelector("#emailError").style.display = "initial";
            isValue = false;
        }
        
        if(!passwordans){
            document.querySelector("#passwordError").textContent = "Password is Incorrect!"
            document.querySelector("#passwordError").style.display = "initial";
            isValue = false;
        }
         
        if(isValue){
            document.querySelector("#resultMessage").textContent = "Everything is correct!"
        }

});