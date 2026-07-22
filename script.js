const symbols = [
    "🍒",
    "🍋",
    "🍉",
    "🍇",
    "🍓",
    "🍊",
    "💎",
    "7️⃣"
];

let coins = 1000;
let bet = 50;
let isSpinning = false;

const reels = [
    document.getElementById("r1"),
    document.getElementById("r2"),
    document.getElementById("r3")
];

const lever = document.getElementById("lever");
const spinBtn = document.querySelector(".spin");

// ===============================
// Update UI
// ===============================

function update() {
    document.getElementById("coins").innerHTML = coins;
    document.getElementById("betAmount").innerHTML = bet;
}

update();

// ===============================
// Change Bet
// ===============================

function changeBet(amount) {

    if (isSpinning) return;

    bet += amount;

    if (bet < 10) bet = 10;
    if (bet > 500) bet = 500;

    update();

}

// ===============================
// Random Symbol
// ===============================

function randomSymbol() {
    return symbols[Math.floor(Math.random() * symbols.length)];
}

// ===============================
// Pull Lever Animation
// ===============================

function pullLever() {

    if (isSpinning) return;

    lever.classList.add("pull");

    setTimeout(() => {
        spin();
    }, 200);

    setTimeout(() => {
        lever.classList.remove("pull");
    }, 550);

}

lever.addEventListener("click", pullLever);

// ===============================
// Spin
// ===============================

function spin() {

    if (isSpinning) return;

    if (coins < bet) {

        document.getElementById("message").innerHTML =
            "❌ Not enough coins!";

        return;
    }

    isSpinning = true;

    spinBtn.disabled = true;

    coins -= bet;

    update();

    document.getElementById("message").innerHTML =
        "🎰 Spinning...";

    reels.forEach(reel => {
        reel.classList.add("spinAnimation");
    });

    const interval = setInterval(() => {

        reels.forEach(reel => {
            reel.innerHTML = randomSymbol();
        });

    }, 70);

    setTimeout(() => {

        clearInterval(interval);

        const s1 = randomSymbol();
        const s2 = randomSymbol();
        const s3 = randomSymbol();

        reels[0].innerHTML = s1;
        reels[1].innerHTML = s2;
        reels[2].innerHTML = s3;

        reels.forEach(reel => {
            reel.classList.remove("spinAnimation");
        });

        checkWin(s1,s2, s3);

        update();

        isSpinning = false;

        spinBtn.disabled = false;

    }, 2500);

}

// ===============================
// Win Checker
// ===============================

function checkWin(a, b, c) {

    let reward = 0;

    if (a === b && b === c) {

        reward = bet * 10;

    } else if (a === b || b === c || a === c) {

        reward = bet * 3;

    }

    if (reward > 0) {

        coins += reward;

        document.getElementById("message").innerHTML =
            "🎉 YOU WON " + reward + " COINS!";

        document
            .querySelector(".container")
            .classList.add("win");

        setTimeout(() => {

            document
                .querySelector(".container")
                .classList.remove("win");

        }, 2000);

    } else {

        document.getElementById("message").innerHTML =
            "😢 Try Again!";

    }

}
const heartsContainer = document.getElementById("hearts-container");

function createHeart(){

    const heart = document.createElement("div");

    heart.className = "heart";

    heart.innerHTML = Math.random() > .5 ? "❤" : "💖";

    heart.style.left = Math.random()*100 + "vw";

    heart.style.animationDuration =
        (8 + Math.random()*6) + "s";

    heart.style.fontSize =
        (14 + Math.random()*18) + "px";

    heartsContainer.appendChild(heart);

    setTimeout(()=>{
        heart.remove();
    },14000);

}

setInterval(createHeart,700);
const sparklesContainer =
document.getElementById("sparkles-container");

function createSparkle(){

    const sparkle = document.createElement("div");

    sparkle.className = "sparkle";

    sparkle.innerHTML = "✦";

    sparkle.style.left =
        Math.random()*100 + "vw";

    sparkle.style.animationDuration =
        (5 + Math.random()*5) + "s";

    sparkle.style.fontSize =
        (10 + Math.random()*12) + "px";

    sparklesContainer.appendChild(sparkle);

    setTimeout(()=>{
        sparkle.remove();
    },10000);

}

setInterval(createSparkle,350);
const coinContainer = document.getElementById("coin-container");

function flyCoins(){

    const coinsText = document.getElementById("coins");

    const target = coinsText.getBoundingClientRect();

    for(let i=0;i<12;i++){

        const coin=document.createElement("div");

        coin.className="flying-coin";

        coin.innerHTML="🪙";

        coin.style.left=window.innerWidth/2+"px";

        coin.style.top=window.innerHeight/2+"px";

        const x=
        target.left-window.innerWidth/2+
        Math.random()*40;

        const y=
        target.top-window.innerHeight/2+
        Math.random()*20;

        coin.style.setProperty("--x",x+"px");
        coin.style.setProperty("--y",y+"px");

        coinContainer.appendChild(coin);

        setTimeout(()=>{
            coin.remove();
        },800);

    }

}
coins += reward;

flyCoins();
const confettiContainer =
document.getElementById("confetti-container");

const colors=[
"#ff5fa2",
"#ffd4e7",
"#ff8fc3",
"#ffffff",
"#ffcce0"
];

function launchConfetti(){

    for(let i=0;i<120;i++){

        const piece=document.createElement("div");

        piece.className="confetti";

        piece.style.left=Math.random()*100+"vw";

        piece.style.background=
        colors[Math.floor(Math.random()*colors.length)];

        piece.style.animationDuration=
        (2+Math.random()*2)+"s";

        piece.style.transform=
        "rotate("+Math.random()*360+"deg)";

        confettiContainer.appendChild(piece);

        setTimeout(()=>{

            piece.remove();

        },4000);

    }

}
if(reward>0){

    coins+=reward;

    flyCoins();

    launchConfetti();

    document.querySelector(".container").classList.add("win");

}
const stars = document.getElementById("stars");

function createStar(){

    const star=document.createElement("div");

    star.className="star";

    star.innerHTML="✦";

    star.style.left=Math.random()*100+"vw";

    star.style.top=Math.random()*100+"vh";

    star.style.fontSize=
    (6+Math.random()*10)+"px";

    star.style.animationDuration=
    (2+Math.random()*4)+"s";

    stars.appendChild(star);

}

for(let i=0;i<80;i++){

    createStar();

}