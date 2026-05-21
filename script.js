let users = [
    {
        name: "Geeta Parmar",
        pic: "https://i.pinimg.com/736x/f9/e3/e2/f9e3e25f9ba6bf4c7b541ceb39a2d884.jpg",
        bio: "i dont give a dammm"
    },
    {
        name: "Arjun Mehta",
        pic: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500",
        bio: "Code enthusiast. Chronic coffee drinker. ☕"
    },
    {
        name: "Aanya Iyer",
        pic: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500",
        bio: "Living life one pixel at a time. Digital artist & cat mom."
    },
    {
        name: "Kabir Singh",
        pic: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500",
        bio: "Probably at the gym or thinking about tacos. 🌮"
    },
    {
        name: "Riya Sharma",
        pic: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=500",
        bio: "Not all who wander are lost... some are just looking for good Wi-Fi."
    },
    {
        name: "Zayn Malik",
        pic: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=500",
        bio: "Quiet mind. Loud playlist."
    },
    {
        name: "Priya Das",
        pic: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500",
        bio: "Sarcasm is my love language. Proceed with caution."
    },
    {
        name: "Rohan Verma",
        pic: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=500",
        bio: "An introvert trying to survive in an extroverted world."
    }
];
function ShowUser(arr) {
    arr.forEach(function (user) {

        //main card container
        const card = document.createElement('div');
        card.classList.add('card');

        // image elecment
        const img = document.createElement('img');
        img.src = user.pic;
        img.style.backgroundImage = `url(${user.pic})`;

        //overlay div
        const overlay = document.createElement('div');
        overlay.classList.add('overlay');

        // glass container
        const glass = document.createElement('div');
        glass.classList.add('glass');

        // name of the card
        const h3 = document.createElement('h3');
        h3.textContent = user.name;

        // paragraph creation
        const p = document.createElement('p');
        p.textContent = user.bio;

        glass.appendChild(h3);
        glass.appendChild(p);

        card.appendChild(img);
        card.appendChild(overlay);
        card.appendChild(glass);

        document.querySelector(".cards").appendChild(card);

    });
}

ShowUser(users);

let inp = document.querySelector(".inp");

inp.addEventListener("input", function () {

    let newUsers = users.filter((user) => {

        return user.name
            .toLowerCase()
            .startsWith(inp.value.toLowerCase());

    });

    let cardsContainer = document.querySelector(".cards");

    cardsContainer.innerHTML = "";

    // if user found
    if (newUsers.length > 0) {

        ShowUser(newUsers);

    }

    // if user  not found
    else {

        cardsContainer.innerHTML = `
            <h2 class="not-found">
                User Not Found 😢
            </h2>
        `;
    }
});