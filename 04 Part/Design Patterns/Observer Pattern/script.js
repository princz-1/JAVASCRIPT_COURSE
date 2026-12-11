// Observer Pattern :- Observer Pattern ek design pattern hai jisme ek main object ke saath multiple observers (users) connected hote hain. Jab main object mein koi event hota hai, to woh apne connected observers ko notify karta hai.

class YoutubeChannel {
    constructor(){
     this.subscribers = [];   
    }

    subscribe(user){
        this.subscribers.push(user);
        user.update(`You have subscribed the channel.`);
    }
    unsubscribe(user){
        this.subscribers = this.subscribers.filter((sub) => sub !== user);
        user.update(`You Have un-subscribed the channel.`);
    }
    notify(message){
        this.subscribers.forEach((sub) => sub.update(message));
    }
}

class Users {
    constructor(name){
        this.name = name;
    }
    update(data){
        console.log(` ${this.name}, ${data}`);
    }
}

let doraTechh = new YoutubeChannel();
let user1 = new Users("Prince");

doraTechh.subscribe(user1);
doraTechh.notify("we are closing the channel!");