
let goals = 0;
let shots = 0;
let score = 0;
let playing = false;

const goalsDisplay = document.getElementById("goals");
const shotsDisplay = document.getElementById("shots");
const scoreDisplay = document.getElementById("score");

const message = document.getElementById("message");
const instructions = document.getElementById("instructions");

const ball = document.getElementById("ball");
const keeper = document.getElementById("keeper");

const shootButtons = document.querySelectorAll(".shoot-btn");
const restartBtn = document.getElementById("restartBtn");

function updateScore() {
  goalsDisplay.textContent = goals;
  shotsDisplay.textContent = shots;
  scoreDisplay.textContent = score;
}

function shoot(direction) {
  if (playing) return;

  playing = true;
  shots++;

  shootButtons.forEach(button => {
    button.disabled = true;
  });

  const directions = ["left", "center", "right"];

  const keeperDirection =
    directions[Math.floor(Math.random() * 3)];

  const positions = {
    left: "25%",
    center: "50%",
    right: "75%"
  };

  keeper.style.left = positions[keeperDirection];

  if (keeperDirection === "left") {
    keeper.style.transform =
      "translateX(-50%) rotate(-35deg)";
  } else if (keeperDirection === "right") {
    keeper.style.transform =
      "translateX(-50%) rotate(35deg)";
  } else {
    keeper.style.transform =
      "translateX(-50%)";
  }

  ball.style.left = positions[direction];
  ball.style.bottom = "180px";
  ball.style.transform = "translateX(-50%) scale(1.3)";

  setTimeout(() => {
    if (direction === keeperDirection) {
      message.textContent = "🧤 SAVED!";
      instructions.textContent =
        "The goalkeeper stopped your shot!";
    } else {
      goals++;
      score += 100;

      message.textContent = "⚽ GOOOOAL!";
      instructions.textContent =
        "Amazing shot! You scored 100 points!";
    }

    updateScore();
  }, 550);

  setTimeout(() => {
    ball.style.left = "50%";
    ball.style.bottom = "35px";
    ball.style.transform = "translateX(-50%)";

    keeper.style.left = "50%";
    keeper.style.transform = "translateX(-50%)";

    playing = false;

    shootButtons.forEach(button => {
      button.disabled = false;
    });

    if (shots >= 5) {
      message.textContent = "🏆 GAME OVER!";
      instructions.textContent =
        "You scored " + goals +
        " goals out of 5 shots!";

      shootButtons.forEach(button => {
        button.disabled = true;
      });
    }
  }, 1500);
}

shootButtons.forEach(button => {
  button.addEventListener("click", () => {
    if (shots >= 5) return;

    const direction = button.dataset.direction;
    shoot(direction);
  });
});

restartBtn.addEventListener("click", () => {
  goals = 0;
  shots = 0;
  score = 0;
  playing = false;

  ball.style.left = "50%";
  ball.style.bottom = "35px";
  ball.style.transform = "translateX(-50%)";

  keeper.style.left = "50%";
  keeper.style.transform = "translateX(-50%)";

  message.textContent = "Ready to shoot?";
  instructions.textContent =
    "Choose a direction to take your penalty.";

  shootButtons.forEach(button => {
    button.disabled = false;
  });

  updateScore();
});

updateScore();
