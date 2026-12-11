// ==========================================
// DADDY'S BIRTHDAY WEBSITE
// JAVASCRIPT FUNCTIONALITY
// ==========================================


// 1. SELECT WEBSITE ELEMENTS

const countdownScreen = document.getElementById("countdownScreen");
const birthdayReveal = document.getElementById("birthdayReveal");
const mainWebsite = document.getElementById("mainWebsite");

const daysElement = document.getElementById("days");
const hoursElement = document.getElementById("hours");
const minutesElement = document.getElementById("minutes");
const secondsElement = document.getElementById("seconds");

const enterWebsiteButton = document.getElementById("enterWebsite");

const backgroundMusic = document.getElementById("backgroundMusic");
const birthdayVideo = document.getElementById("birthdayVideo");
const musicButton = document.getElementById("musicButton");


// 2. BIRTHDAY DATE

const birthdayDate = new Date("December 4, 2026 00:00:00").getTime();


// 3. SCREEN NAVIGATION

function showBirthdayReveal() {

    countdownScreen.classList.add("hidden");
    birthdayReveal.classList.remove("hidden");

    startConfetti();
}


function showMainWebsite() {

    birthdayReveal.classList.add("hidden");
    mainWebsite.classList.remove("hidden");

    window.scrollTo(0, 0);
}


// 4. COUNTDOWN FUNCTION

function updateCountdown() {

    const currentTime = new Date().getTime();

    const difference = birthdayDate - currentTime;

    if (difference <= 0) {

        daysElement.textContent = "00";
        hoursElement.textContent = "00";
        minutesElement.textContent = "00";
        secondsElement.textContent = "00";

        showBirthdayReveal();

        clearInterval(countdownInterval);

        return;
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));

    const hours = Math.floor(
        (difference % (1000 * 60 * 60 * 24)) /
        (1000 * 60 * 60)
    );

    const minutes = Math.floor(
        (difference % (1000 * 60 * 60)) /
        (1000 * 60)
    );

    const seconds = Math.floor(
        (difference % (1000 * 60)) / 1000
    );

    daysElement.textContent = String(days).padStart(2, "0");
    hoursElement.textContent = String(hours).padStart(2, "0");
    minutesElement.textContent = String(minutes).padStart(2, "0");
    secondsElement.textContent = String(seconds).padStart(2, "0");
}


// 5. START COUNTDOWN

let countdownInterval;

function startBirthdayWebsite() {

    if (Date.now() >= birthdayDate) {

        showBirthdayReveal();

    } else {

        updateCountdown();

        countdownInterval = setInterval(updateCountdown, 1000);

    }

}

startBirthdayWebsite();


// 6. ENTER THE MAIN WEBSITE

enterWebsiteButton.addEventListener("click", function() {

    showMainWebsite();

});


// 7. BACKGROUND MUSIC CONTROL

let musicEnabled = false;

musicButton.addEventListener("click", async function() {

    if (!musicEnabled) {

        try {

            await backgroundMusic.play();

            musicEnabled = true;

            musicButton.textContent = "♫ Music On";

        } catch (error) {

            console.log("Music could not play:", error);

        }

    } else {

        backgroundMusic.pause();

        musicEnabled = false;

        musicButton.textContent = "♫ Turn Music On";

    }

});


// 8. VIDEO AND BACKGROUND MUSIC

birthdayVideo.addEventListener("play", function() {

    if (musicEnabled) {

        backgroundMusic.pause();

    }

});


birthdayVideo.addEventListener("pause", function() {

    if (musicEnabled && !birthdayVideo.ended) {

        backgroundMusic.play().catch(error => {

            console.log("Music could not resume:", error);

        });

    }

});


birthdayVideo.addEventListener("ended", function() {

    if (musicEnabled) {

        backgroundMusic.play().catch(error => {

            console.log("Music could not resume:", error);

        });

    }

});


// 9. CONFETTI ANIMATION

function startConfetti() {

    const colors = ["#3976B9", "#8BBcff", "#DCE8F5", "#FFFFFF"];

    for (let i = 0; i < 100; i++) {

        const confetti = document.createElement("div");

        confetti.style.position = "fixed";
        confetti.style.width = "9px";
        confetti.style.height = "12px";

        confetti.style.backgroundColor =
            colors[Math.floor(Math.random() * colors.length)];

        confetti.style.left = Math.random() * 100 + "vw";
        confetti.style.top = "-20px";

        confetti.style.zIndex = "2000";
        confetti.style.pointerEvents = "none";

        confetti.style.borderRadius = "2px";

        document.body.appendChild(confetti);

        const duration = Math.random() * 3000 + 2000;

        const distance = window.innerHeight + 100;

        const drift = (Math.random() - 0.5) * 300;

        confetti.animate(
            [
                {
                    transform: "translate(0, 0) rotate(0deg)",
                    opacity: 1
                },
                {
                    transform:
                        `translate(${drift}px, ${distance}px) rotate(720deg)`,
                    opacity: 0
                }
            ],
            {
                duration: duration,
                easing: "ease-in",
                fill: "forwards"
            }
        );

        setTimeout(() => {

            confetti.remove();

        }, duration);

    }

}