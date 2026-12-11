let users = [
    {
        name: "Kanika",
        pic: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=500&auto=format&fit=crop&q=60",
        bio: "silent chaos in a loud world | not for everyone"
    },
    {
        name: "Aarav",
        pic: "https://images.unsplash.com/photo-1581382575275-97901c2635b7?w=500&auto=format&fit=crop&q=60",
        bio: "building dreams one line of code at a time"
    },
    {
        name: "Meera",
        pic: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&auto=format&fit=crop&q=60",
        bio: "coffee, code, repeat | creating my own path"
    },
    {
        name: "Rohan",
        pic: "https://images.unsplash.com/photo-1453396450673-3fe83d2db2c4?w=500&auto=format&fit=crop&q=60",
        bio: "lost in thoughts | found in creativity"
    },
    {
        name: "Ananya",
        pic: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=500&auto=format&fit=crop&q=60",
        bio: "calm mind | wild ideas | endless possibilities"
    },
    {
        name: "Vihaan",
        pic: "https://plus.unsplash.com/premium_photo-1671656349322-41de944d259b?w=500&auto=format&fit=crop&q=60",
        bio: "debugging life one problem at a time"
    },
    {
        name: "Ishita",
        pic: "https://images.unsplash.com/photo-1514315384763-ba401779410f?w=500&auto=format&fit=crop&q=60",
        bio: "making memories while chasing big dreams"
    },
    {
        name: "Aditya",
        pic: "https://images.unsplash.com/photo-1615109398623-88346a601842?w=500&auto=format&fit=crop&q=60",
        bio: "less perfection | more progress"
    }
];


const cards = document.querySelector(".cards");
const input = document.querySelector(".inp");


function showUsers(arr) {

    arr.forEach(user => {
 
        const card = document.createElement("div");
        card.classList.add("card");

        card.innerHTML = `
            <img class="bg-img" src="${user.pic}" alt="${user.name}">

            <div class="blurred-layer"
                style="background-image: url('${user.pic}')">
            </div>

            <div class="content">
                <h3>${user.name}</h3>
                <p>${user.bio}</p>
            </div>
        `;

        cards.appendChild(card);
    });
}


input.addEventListener("input", () => {

    const searchValue = input.value.toLowerCase();

    const filteredUsers = users.filter(user =>
        user.name.toLowerCase().startsWith(searchValue)
    );

    cards.innerHTML = "";

    showUsers(filteredUsers);
});


showUsers(users);