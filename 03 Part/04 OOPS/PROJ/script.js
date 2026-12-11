function getUser(){
    fetch("https://randomuser.me/api/?results=3")
.then((raw)=>raw.json())
.then((raw)=>{
    document.querySelector(".con").innerHTML = "";
    raw.results.forEach((ele)=> {
         
        
var article = document.createElement("article");
article.className = "w-full overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 text-center shadow-2xl shadow-black/40 md:w-[calc((100%-3rem)/3)]";

var div = document.createElement("div");
div.className = "flex flex-col items-center px-8 pt-10 pb-8";

var img = document.createElement("img");
img.src = ele.picture.large;
img.alt = "User profile";
img.className = "h-28 w-28 rounded-full border-4 border-slate-700 object-cover shadow-lg";

var h1 = document.createElement("h1");
h1.className = "mt-5 text-2xl font-bold tracking-wide";
h1.textContent = ele.name.first + " " + ele.name.last;

var p = document.createElement("p");
p.className = "mt-2 break-all text-sm text-slate-400";
p.textContent = ele.email;

// Append elements
div.appendChild(img);
div.appendChild(h1);
div.appendChild(p);

article.appendChild(div);

// Add article to existing parent container
document.querySelector(".con").appendChild(article);


    });
})

}
getUser();
document.querySelector("#refresh").addEventListener("click",function(){
    getUser();
})