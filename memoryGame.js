let cards = [];
let firstCard= null;
let secondCard = null;
let lockBoard = false;
let memorizeTime = 3000;
let matches= 0;
let wrongAttempts = 0;
let score= 0;
let timer;
let timeLeft;

const imageList = [
  "https://picsum.photos/id/1025/200/200", 
  "https://picsum.photos/id/1074/200/200", 
  "https://picsum.photos/id/1084/200/200", 
  "https://picsum.photos/id/1069/200/200", 
  "https://picsum.photos/id/237/200/200", 
  "https://picsum.photos/id/1024/200/200" 
];

document.getElementById("startGame").addEventListener("click", startGame);

function startGame() {
  const numPairs = Number(document.getElementById("pairs").value);
  memorizeTime= Number(document.getElementById("difficulty").value);
  score = 0;  
  updateScore();
  createBoard(numPairs);
  startTimer(numPairs);
  showCards();
}

function createBoard(numPairs) {
  const board = document.getElementById("gameBoard");
  board.innerHTML = "";
  firstCard = null;
  secondCard = null;
  cards = [];
  matches = 0;
  wrongAttempts = 0;

  for (let i = 0; i < numPairs; i++) {
    cards.push(imageList[i], imageList[i]);
  }
  cards = cards.sort(() => Math.random() - 0.5);

  cards.forEach(imgSrc => {
    const card = document.createElement("div");
    card.classList.add("card", "hidden");

    const img = document.createElement("img");
    img.src = imgSrc;
    img.classList.add("card-img");

    const back = document.createElement("div");
    back.classList.add("card-back");

    card.appendChild(img);
    card.appendChild(back);
    card.dataset.image = imgSrc;
    card.addEventListener("click", flipCard);
    board.appendChild(card);
  });
}

function showCards() {
  const cards = document.querySelectorAll(".card");
  cards.forEach(card => {
    card.classList.remove("hidden");
    card.querySelector(".card-back").style.display = "none";
  });

  setTimeout(() => {
    cards.forEach(card => {
      card.classList.add("hidden");
      card.querySelector(".card-back").style.display = "block";
    });
  }, memorizeTime);
}

function flipCard() {
  if (lockBoard || this === firstCard) return;

  this.classList.remove("hidden");
  this.querySelector(".card-back").style.display = "none";

  if (!firstCard) {
    firstCard = this;
    return;
  }

  secondCard = this;
  checkMatch();
}

function checkMatch() {
  lockBoard = true;

  if (firstCard.dataset.image === secondCard.dataset.image) {
    matches++;
    score += 10;     
    adaptiveDifficulty(true);
    firstCard.removeEventListener("click", flipCard);
    secondCard.removeEventListener("click", flipCard);
  } else {
    wrongAttempts++;
    score -= 5;     
    adaptiveDifficulty(false);

    setTimeout(() => {
      firstCard.classList.add("hidden");
      secondCard.classList.add("hidden");
      firstCard.querySelector(".card-back").style.display = "block";
      secondCard.querySelector(".card-back").style.display= "block";
    }, 700);
  }

  updateScore();
  setTimeout(() => {
    firstCard = null;
    secondCard= null;
    lockBoard= false;
  }, 700);

  checkWin();
}

function startTimer(numPairs) {
  timeLeft = numPairs * 20; 
  timer= setInterval(() => {
    timeLeft--;
    document.getElementById("adaptiveMessage").innerText = `Time Left: ${timeLeft}s`;

    if (timeLeft <= 0) {
      score -= 1; 
      updateScore();
    }
  }, 1000);
}

function updateScore() {
  document.getElementById("scoreDisplay").innerText = `Score: ${score}`;
}

function checkWin() {
  if (matches=== cards.length / 2) {
    clearInterval(timer);
    const playerName = prompt("🎉 You won! Enter your name to save your score:");
    saveScore(playerName, score);
    showLeaderboard();
  }
}

function saveScore(name, score) {
  let leaderboard = JSON.parse(localStorage.getItem("leaderboard")) || [];
  leaderboard.push({ name, score });
  leaderboard.sort((a, b) => b.score - a.score);
  leaderboard= leaderboard.slice(0, 5);
  localStorage.setItem("leaderboard", JSON.stringify(leaderboard));
}

function showLeaderboard() {
  let leaderboard = JSON.parse(localStorage.getItem("leaderboard")) || [];
  const list = document.getElementById("leaderboardList");
  list.innerHTML = "";

  leaderboard.forEach(entry => {
    const li = document.createElement("li");
    li.innerText= `${entry.name} — ${entry.score} pts`;
    list.appendChild(li);
  });
}

function adaptiveDifficulty(correct) {
  const msg = document.getElementById("adaptiveMessage");
  if (correct) {
    memorizeTime = Math.max(1000, memorizeTime - 200);
    msg.innerText = `good job! Time reduced to ${memorizeTime / 1000}s`;
  } else if (wrongAttempts % 3=== 0) {
    memorizeTime += 500;
    msg.innerText = `Help has been added. Time is now ${memorizeTime / 1000}s`;
  }
}
