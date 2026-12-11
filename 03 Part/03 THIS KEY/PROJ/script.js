let form = document.querySelector("form");
let userName = document.querySelector("#name");
let role = document.querySelector("#role");
let bio = document.querySelector("#bio");
let photo = document.querySelector("#photo");
const section = document.querySelector("#usersContainer");
 

const userManager = {
    users: [],
    init: function(){
        form.addEventListener("submit",this.submitForm.bind(this))
    },
    submitForm:function(e){
        e.preventDefault();
        this.addUser();
    },
    addUser:function(){
        this.users.push({
        userName:userName.value,
        role:role.value,
        bio:bio.value,
        photo:photo.value
    })
    form.reset();
    this.renderUi();
},
renderUi: function(){
        section.innerHTML = "";   
        this.users.forEach(function(user,index){
            
            //PHOTO
            const img = document.createElement("img");
            img.src = user.photo;
            img.alt = user.userName;

            //NAME 
            const h3 = document.createElement("h3");
            h3.textContent = user.userName;

            //ROLE
            const p = document.createElement("p");
            p.classList.add("role");
            p.textContent = user.role;

            //BIO
            const p2 = document.createElement("p");
            p2.classList.add("bio");
            p2.textContent = user.bio;

            //BUTTON
            const button = document.createElement("button");
            button.type = "button";
            button.classList.add("remove-btn");
            button.textContent = "Remove"
           
            button.addEventListener("click", function(){
                userManager.removeUser(index);
            })

            const article = document.createElement("article");
            article.classList.add("user-card");

            // const section = document.createElement("section");
            // section.classList.add("users-container");
            // section.id = "usersContainer";

            article.appendChild(img);
            article.appendChild(h3);
            article.appendChild(p);
            article.appendChild(p2);
            article.appendChild(button);

            section.appendChild(article);
            // document.body.appendChild(section);
        })
    },
    removeUser: function(index){
        this.users.splice(index,1);
        this.renderUi();
    },
 }

userManager.init();


