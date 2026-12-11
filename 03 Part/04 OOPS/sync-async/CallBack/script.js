
// Call Back pettern and call back hell :- 
function getProfile(username, cb){
    console.log("Fetching Profile.......")
    setTimeout(() => {
        cb({username:`${username}`,id:101, age:21, email:"Prince@gmail.com"})
    }, 1000);
}

function getPost(username,id,cb){ 
    console.log("Fetching Posts......")
    setTimeout(() => {
        cb({username:username,id: id, posts:["new", "Good Mornin", "hlw"]})
    }, 2000);
}

function getLikes(username,id,posts,cb){
    console.log("Fetching Likes......")
    setTimeout(()=>{
        cb({username:username,id:id,posts:posts,likes:"200k"})
    }, 3000);
    
} 

function getViews(username,id,posts,likes,cb){
    console.log("Fetching Views......")
    setTimeout(() => {
        cb({username:username,id:id, posts:posts, likes:likes,views:"20.5M"}) 
    }, 4000);
}


getProfile("Dora.Techh",function(data){
    console.log(data);
    getPost( data.username,data.id, function(posts){
        console.log(posts);
         getLikes( data.username,data.id, posts.posts, function(likes){
        console.log(likes);
        getViews( data.username,data.id, posts.posts, likes.likes, function(views){
            console.log(views);
        })
        })
    })
   
});