
// ==================================
// 1. CHRISTMAS COUNTDOWN
// ==================================

function updateCountdown() {

    const christmas = new Date(
        "December 25, 2026 00:00:00"
    );

    const now = new Date();

    const difference = christmas - now;

    if (difference <= 0) {

        document.getElementById("timer").innerHTML =
            "🎄 Merry Christmas! 🎄";

        return;
    }

    const days = Math.floor(
        difference / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (difference / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
        (difference / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
        (difference / 1000) % 60
    );

    document.getElementById("timer").innerHTML =
        days + " Days " +
        hours + " Hours " +
        minutes + " Minutes " +
        seconds + " Seconds";
}

setInterval(updateCountdown, 1000);

updateCountdown();


// ==================================
// 2. CHRISTMAS WISH
// ==================================

function showWish() {

    document.getElementById("wish").innerHTML =
        "🎁 May Santa bring you endless joy, " +
        "love and happiness! ❤️";
}


// ==================================
// 3. SNOW EFFECT
// ==================================

let snowEnabled = true;

function createSnow() {

    const snow = document.getElementById("snow");

    for (let i = 0; i < 50; i++) {

        const flake = document.createElement("div");

        flake.className = "snowflake";

        flake.innerHTML = "❄";

        flake.style.left =
            Math.random() * 100 + "vw";

        flake.style.fontSize =
            (Math.random() * 15 + 10) + "px";

        flake.style.animationDuration =
            (Math.random() * 5 + 5) + "s";

        flake.style.animationDelay =
            Math.random() * 5 + "s";

        snow.appendChild(flake);
    }
}

function toggleSnow() {

    const snow = document.getElementById("snow");

    snowEnabled = !snowEnabled;

    snow.style.display =
        snowEnabled ? "block" : "none";
}

createSnow();


// ==================================
// 4. 25 DAYS CHRISTMAS TASKS
// ==================================

const christmasTasks = [

    "Decorate your Christmas tree 🎄",

    "Listen to your favourite Christmas song 🎵",

    "Watch a Christmas movie 🎬",

    "Make a Christmas greeting card 💌",

    "Decorate your room with lights ✨",

    "Bake Christmas cookies 🍪",

    "Take a Christmas selfie 🤳",

    "Help someone today ❤️",

    "Wear something red or green 🎅",

    "Make a Christmas playlist 🎶",

    "Read a Christmas story 📖",

    "Make a handmade decoration ⭐",

    "Call a friend or relative 📞",

    "Wrap a Christmas gift 🎁",

    "Enjoy hot chocolate ☕",

    "Share a meal with someone 🍽️",

    "Do a random act of kindness 🤝",

    "Make a paper snowflake ❄️",

    "Take a festive walk 🚶",

    "Write a Christmas wish 🌟",

    "Play a Christmas game 🎲",

    "Give someone a surprise gift 🎀",

    "Prepare your Christmas outfit 👗",

    "Spend time with loved ones 🥰",

    "Celebrate Christmas! Merry Christmas! 🎄"

];


// ==================================
// 5. SAVE COMPLETED TASKS
// ==================================

let completedTasks = JSON.parse(

    localStorage.getItem("completedChristmasTasks") || "[]"

);


// ==================================
// 6. DISPLAY TASKS
// ==================================

function displayTasks() {

    const grid = document.getElementById("taskGrid");

    grid.innerHTML = "";

    christmasTasks.forEach((task, index) => {

        const completed =
            completedTasks.includes(index);

        const card = document.createElement("div");

        card.className = "task-card";

        if (completed) {

            card.classList.add("completed");

        }

        const heading = document.createElement("h3");

        heading.textContent = "Day " + (index + 1);

        const description = document.createElement("p");

        description.textContent = task;

        const status = document.createElement("span");

        status.textContent = completed
            ? "✅ Completed"
            : "⭕ Mark as Done";

        card.append(heading, description, status);


        // Task click event

        card.addEventListener("click", function() {

            if (completedTasks.includes(index)) {

                completedTasks = completedTasks.filter(
                    item => item !== index
                );

            } else {

                completedTasks.push(index);

            }

            localStorage.setItem(
                "completedChristmasTasks",
                JSON.stringify(completedTasks)
            );

            displayTasks();

        });

        grid.appendChild(card);

    });


    // Update progress

    const count = completedTasks.length;

    document.getElementById("progress").textContent =

        count + " / 25 Tasks Completed";


    // Update progress bar

    document.getElementById("progressFill").style.width =

        (count / 25 * 100) + "%";

}


// ==================================
// 7. START CHRISTMAS CHALLENGE
// ==================================

displayTasks();
