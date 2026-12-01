
// ==============================
// ELEMENTS
// ==============================

const introScreen = document.getElementById("introScreen");
const introCaption = document.getElementById("introCaption");

const dogContainer = document.getElementById("dogContainer");
const dogLetter = document.getElementById("dogLetter");
const dogHint = document.getElementById("dogHint");

const mainPage = document.getElementById("mainPage");

const letter = document.getElementById("letter");
const greeting = document.getElementById("greeting");
const message = document.getElementById("message");
const againButton = document.getElementById("againButton");

const heartsContainer = document.getElementById("hearts");


// ==============================
// CONFESSION MESSAGE
// ==============================

const confessionMessage = `Hiii Precious!

My heart has been whispering something to me, and I think it's finally time to tell you.... 😣😣😣

I just can't stop thinking about how truly amazing you are. You're honestly so attractive,
but....
it's more than just that.

There's something about you that keeps me thinking about you all the time.

Anoooooo.....
    Ahmmmmm.....
	  Hmmmmmm.....
						
						I LIKE YOU 🥰💗
						
For so many reasons.... 
I like your flaws, your imperfection, and the way they make you so perfectly you 💖

I love your personality, your vibe, and how you just light up everything around you 💖

Your style is effortless, your smile and laugh... it just makes everything better 💖

I made this code just to show you how deeply I'm in love with you😣😣
Every line of it reflects how I feel 🥰

But no pressure, no expectations. I just wanted you to know.
You don't have to feel the same way
I just needed to get this off my chest for my own peace of mind.

Maybe this is just a simple way of saying that I appreciate you and I'm glad to have crossed paths with you.

And if this little confession made you smile, then I'm already happy❤️
Take care palagi ☺💖`;


// ==============================
// DOG WALKING ANIMATION
// ==============================

let dogArrived = false;
let letterOpened = false;

function stopDogWalking() {

    if (dogArrived) return;

    dogArrived = true;

    dogContainer.classList.add("arrived");

    // Stop the dog's legs
    document.querySelectorAll(".dog-leg").forEach(leg => {
        leg.style.animation = "none";
        leg.style.transform = "rotate(0deg)";
    });

    // Keep the tail wagging
    const tail = document.querySelector(".dog-tail");

    if (tail) {
        tail.style.animation =
            "tailWag 0.35s ease-in-out infinite alternate";
    }

    introCaption.textContent =
        "A little surprise, just for you... 💌";

    dogHint.textContent =
        "Click the letter in my mouth! ❤️";
}


// WAIT UNTIL DOG REACHES CENTER

dogContainer.addEventListener("animationend", (event) => {

    if (
        event.target === dogContainer &&
        event.animationName === "dogWalkIn"
    ) {
        stopDogWalking();
    }

});


// ==============================
// OPEN LOVE LETTER
// ==============================

dogLetter.setAttribute("role", "button");
dogLetter.setAttribute("tabindex", "0");
dogLetter.setAttribute("aria-label", "Open love letter");

function openLoveLetter() {

    if (!dogArrived || letterOpened) return;

    letterOpened = true;

    dogLetter.style.transform =
        "translateY(-40px) scale(1.5)";

    dogHint.textContent =
        "Opening your special letter... ❤️";

    setTimeout(() => {

        // Hide dog intro
        introScreen.style.opacity = "0";
        introScreen.style.visibility = "hidden";
        introScreen.style.pointerEvents = "none";

        // Show confession page
        mainPage.classList.remove("content-hidden");
        mainPage.classList.add("content-visible");

        // Personalized greeting
        greeting.textContent =
            "To you Precious Anne, 💌";

        // Reveal letter
        letter.classList.remove("letter-hidden");
        letter.classList.add("letter-visible");

        setTimeout(() => {
            typeMessage();
        }, 500);

    }, 1000);
}


// CLICK LETTER

dogLetter.addEventListener("click", openLoveLetter);

dogLetter.addEventListener("keydown", (event) => {

    if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openLoveLetter();
    }

});


// ==============================
// TYPING ANIMATION
// ==============================

let typingTimer;

function typeMessage() {

    clearInterval(typingTimer);

    message.textContent = "";

    againButton.style.display = "none";

    let index = 0;

    typingTimer = setInterval(() => {

        if (index < confessionMessage.length) {

            message.textContent += confessionMessage.charAt(index);
            index++;

        } else {

            clearInterval(typingTimer);
            againButton.style.display = "inline-block";

        }

    }, 50);
}


// ==============================
// READ AGAIN
// ==============================

againButton.addEventListener("click", () => {
    typeMessage();
});


// ==============================
// FLOATING HEARTS
// ==============================

function createHeart() {

    if (!heartsContainer) return;

    const heart = document.createElement("div");

    heart.classList.add("heart");
    heart.textContent = "♥";

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize =
        (12 + Math.random() * 20) + "px";

    const duration = 5 + Math.random() * 5;

    heart.style.animationDuration = duration + "s";

    heartsContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, duration * 1000);
}

setInterval(createHeart, 700);
