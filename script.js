let score = 0;
let currentQuestion = 0;
let username = "";

const questions = [
  { question: "แปลง 1101 (Binary) เป็น Decimal?", correctAnswer: 13, answers: [10,13,12,15] },
  { question: "แปลง 15 (Decimal) เป็น Binary?", correctAnswer: "1111", answers: ["1010","1111","1001","1101"] },
  { question: "แปลง A (Hexadecimal) เป็น Decimal?", correctAnswer: 10, answers: [8,10,12,16] },
  { question: "แปลง 1010 (Binary) เป็น Hexadecimal?", correctAnswer: "A", answers: ["B","A","C","D"] }
];

function showSection(id) {
  document.querySelectorAll("section").forEach(sec => sec.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

// เริ่มเกม
document.getElementById("start-btn").addEventListener("click", () => {
  const input = document.getElementById("username").value.trim();
  if (!input) return alert("กรุณากรอกชื่อ!");
  username = input;
  showSection("loading-screen");

  setTimeout(() => {
    score = 0;
    currentQuestion = 0;
    document.getElementById("score").innerText = score;
    showSection("game-container");
    loadQuestion();
  }, 1500);
});

function loadQuestion() {
  const q = questions[currentQuestion];
  document.getElementById("question").innerText = q.question;
  const buttons = document.querySelectorAll(".answer-btn");
  buttons.forEach((btn,i) => {
    btn.innerText = q.answers[i];
    btn.onclick = () => checkAnswer(q.answers[i], q.correctAnswer);
  });
}

function checkAnswer(selected, correct) {
  if (selected == correct) score++;
  else alert("❌ ผิด! คำตอบที่ถูกคือ " + correct);

  document.getElementById("score").innerText = score;
  currentQuestion++;
  if (currentQuestion < questions.length) loadQuestion();
  else endGame();
}

function endGame() {
  showSection("result-screen");
  document.getElementById("final-name").innerText = username;
  document.getElementById("final-score").innerText = score + " / " + questions.length;
  saveHighscore(username, score);
  showHighscores();
}

function saveHighscore(name, score) {
  const saved = JSON.parse(localStorage.getItem("highscores")) || [];
  saved.push({ name, score });
  saved.sort((a,b) => b.score - a.score);
  localStorage.setItem("highscores", JSON.stringify(saved.slice(0,5)));
}

function showHighscores() {
  const list = document.getElementById("highscore-list");
  list.innerHTML = "";
  const highscores = JSON.parse(localStorage.getItem("highscores")) || [];
  highscores.forEach((entry,i) => {
    const li = document.createElement("li");
    li.textContent = `${i+1}. ${entry.name} — ${entry.score} คะแนน`;
    list.appendChild(li);
  });
}

document.getElementById("play-again-btn").addEventListener("click", () => {
  document.getElementById("username").value = "";
  showSection("name-screen");
});
