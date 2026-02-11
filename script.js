const noBtn = document.getElementById('no-button');
const yesBtn = document.getElementById('yes-button');
const mainCard = document.getElementById('main-card');
const displayImg = document.getElementById('display-image');
const questionText = document.getElementById('question-text');
const subText = document.getElementById('sub-text');
const successMessage = document.getElementById('success-message');

let hasClickedNo = false;

// Function to move the "No" button
const moveButton = () => {
    const padding = 20;
    const maxWidth = window.innerWidth - noBtn.offsetWidth - padding;
    const maxHeight = window.innerHeight - noBtn.offsetHeight - padding;

    const randomX = Math.max(padding, Math.floor(Math.random() * maxWidth));
    const randomY = Math.max(padding, Math.floor(Math.random() * maxHeight));

    noBtn.style.position = 'fixed';
    noBtn.style.left = randomX + 'px';
    noBtn.style.top = randomY + 'px';
    noBtn.style.zIndex = '1000';
};

// Event listener for mouse/touch on No button - Only moves AFTER first click
noBtn.addEventListener('mouseover', () => {
    if (hasClickedNo) moveButton();
});

noBtn.addEventListener('touchstart', (e) => {
    if (hasClickedNo) {
        e.preventDefault();
        moveButton();
    }
});

// Click logic: First click = Sad State; Subsequent = Move
noBtn.addEventListener('click', () => {
    if (!hasClickedNo) {
        hasClickedNo = true;

        // Sad Animation/State
        // Change background to raining/dark
        document.body.style.backgroundImage = "url('https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExaDd6amJzbWF5czdqenFjeWNybXhmYjB6eXkzbjZ4azU0d3k3cjU1YSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/fOQs20FLdvINW/giphy.gif')";
        document.body.style.backgroundSize = "cover";
        document.body.style.backgroundRepeat = "no-repeat";
        document.body.style.backgroundPosition = "center";

        // Change image to crying fish
        displayImg.src = "https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExdW5wdnN3cmtlYnFjcjc0Mmw4MDd3YzRsbzB0bWplM2RmcXh3YmpmdyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/TwPVBXmCkCl0URWrVj/giphy.gif";

        questionText.innerText = "Try again please please please...";
        subText.innerText = "You don't really mean that, do you? 😭";
        subText.style.color = "black"; // Make text visible on dark background

        // Make "Yes" button bigger
        yesBtn.style.transform = `scale(1.2)`;
        yesBtn.style.transition = "transform 0.3s ease";

    } else {
        // If they manage to click it again (very hard), just move it
        moveButton();
    }
});

// "Yes" button logic
yesBtn.addEventListener('click', () => {
    // Success State
    successMessage.classList.remove('hidden');

    // Launch Confetti
    const duration = 15 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    function randomInRange(min, max) {
        return Math.random() * (max - min) + min;
    }

    const interval = setInterval(function () {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
            return clearInterval(interval);
        }

        const particleCount = 50 * (timeLeft / duration);
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
    }, 250);

    // Heart shower
    setInterval(createHeart, 300);
});

function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.innerHTML = '❤️';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = Math.random() * 2 + 3 + 's';
    heart.style.opacity = Math.random();
    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 5000);
}
