// ======================
// DATA SOAL
// ======================

const questions = [
  {
    question: "Apa ibu kota Indonesia?",
    answers: ["Bandung", "Jakarta", "Surabaya", "Medan"],
    correct: "Jakarta",
  },

  {
    question: "HTML digunakan untuk?",
    answers: [
      "Mengelola Database",
      "Membuat Struktur Web",
      "Mengatur Server",
      "Mengedit Foto",
    ],
    correct: "Membuat Struktur Web",
  },

  {
    question: "CSS digunakan untuk?",
    answers: ["Desain Tampilan", "Database", "Hosting", "Keamanan"],
    correct: "Desain Tampilan",
  },

  {
    question: "JavaScript digunakan untuk?",
    answers: [
      "Interaksi Website",
      "Cetak Dokumen",
      "Jaringan",
      "Cloud Storage",
    ],
    correct: "Interaksi Website",
  },

  {
    question: "AWS merupakan?",
    answers: ["Cloud Computing", "Database", "Bahasa Pemrograman", "Framework"],
    correct: "Cloud Computing",
  },

  {
    question: "Apa kepanjangan CSS?",
    answers: [
      "Creative Style Sheet",
      "Cascading Style Sheets",
      "Computer Style System",
      "Central Style Sheet",
    ],
    correct: "Cascading Style Sheets",
  },

  {
    question: "Siapa yang menjalankan JavaScript?",
    answers: ["Browser", "Database", "Printer", "Monitor"],
    correct: "Browser",
  },

  {
    question: "Cloud Computing digunakan untuk?",
    answers: [
      "Penyimpanan dan komputasi online",
      "Mencetak dokumen",
      "Menggambar",
      "Mengedit foto",
    ],
    correct: "Penyimpanan dan komputasi online",
  },

  {
    question: "Tag HTML untuk membuat link adalah?",
    answers: ["<img>", "<a>", "<p>", "<table>"],
    correct: "<a>",
  },

  {
    question: "CSS digunakan untuk mengatur?",
    answers: ["Tampilan website", "Database", "Server", "Cloud"],
    correct: "Tampilan website",
  },
];

// ======================
// ELEMENT
// ======================

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const startBtn = document.getElementById("start-btn");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");

const scoreElement = document.getElementById("score");
const questionNumber = document.getElementById("question-number");

const finalScore = document.getElementById("final-score");
const message = document.getElementById("message");

const progressBar = document.getElementById("progress-bar");

const timerElement = document.getElementById("timer");

const statistics = document.getElementById("statistics");

const playerName = document.getElementById("player-name");

const usernameInput = document.getElementById("username");

const highScoreText = document.getElementById("high-score");

// ======================
// VARIABLE
// ======================

let currentQuestion = 0;
let score = 0;

let timer;
let timeLeft = 15;

// ======================
// HIGH SCORE
// ======================

const highScore = localStorage.getItem("highscore") || 0;

if (highScoreText) {
  highScoreText.innerText = highScore;
}

// ======================
// EVENT
// ======================

startBtn.addEventListener("click", startQuiz);

nextBtn.addEventListener("click", nextQuestion);

restartBtn.addEventListener("click", restartQuiz);

// ======================
// START QUIZ
// ======================

function startQuiz() {
  const username = usernameInput.value.trim();

  if (username === "") {
    alert("Masukkan nama peserta terlebih dahulu!");

    return;
  }

  if (playerName) {
    playerName.innerText = username;
  }

  startScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");

  showQuestion();
}

// ======================
// SHOW QUESTION
// ======================

function showQuestion() {
  resetAnswers();

  startTimer();

  const q = questions[currentQuestion];

  questionElement.innerText = q.question;

  questionNumber.innerText = `Soal ${currentQuestion + 1} dari ${questions.length}`;

  scoreElement.innerText = score;

  progressBar.style.width = `${((currentQuestion + 1) / questions.length) * 100}%`;

  q.answers.forEach((answer) => {
    const button = document.createElement("button");

    button.innerText = answer;

    button.classList.add("answer-btn");

    button.addEventListener("click", () => selectAnswer(button, q.correct));

    answerButtons.appendChild(button);
  });
}

// ======================
// RESET ANSWER
// ======================

function resetAnswers() {
  nextBtn.style.display = "none";

  while (answerButtons.firstChild) {
    answerButtons.removeChild(answerButtons.firstChild);
  }
}

// ======================
// TIMER
// ======================

function startTimer() {
  clearInterval(timer);

  timeLeft = 15;

  timerElement.innerText = timeLeft;

  timer = setInterval(() => {
    timeLeft--;

    timerElement.innerText = timeLeft;

    if (timeLeft <= 0) {
      clearInterval(timer);

      nextQuestion();
    }
  }, 1000);
}

// ======================
// PILIH JAWABAN
// ======================

function selectAnswer(button, correctAnswer) {
  clearInterval(timer);

  const buttons = document.querySelectorAll(".answer-btn");

  buttons.forEach((btn) => {
    btn.disabled = true;

    if (btn.innerText === correctAnswer) {
      btn.classList.add("correct");
    }
  });

  if (button.innerText === correctAnswer) {
    score++;

    scoreElement.innerText = score;
  } else {
    button.classList.add("wrong");
  }

  nextBtn.style.display = "block";
}

// ======================
// NEXT
// ======================

function nextQuestion() {
  currentQuestion++;

  if (currentQuestion < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
}

// ======================
// RESULT
// ======================

function showResult() {
  clearInterval(timer);

  quizScreen.classList.add("hidden");

  resultScreen.classList.remove("hidden");

  const nilai = Math.round((score / questions.length) * 100);

  finalScore.innerText = `${nilai}/100`;

  let rank = "";

  if (nilai >= 90) {
    rank = "🥇 Master";
  } else if (nilai >= 70) {
    rank = "🥈 Advanced";
  } else if (nilai >= 50) {
    rank = "🥉 Intermediate";
  } else {
    rank = "📚 Beginner";
  }

  const wrong = questions.length - score;

  const nama = usernameInput.value;

  let motivasi = "";

  if (nilai >= 80) {
    motivasi = "Luar biasa! Pengetahuanmu sangat baik 🎉";
  } else if (nilai >= 60) {
    motivasi = "Bagus! Terus tingkatkan kemampuanmu 👍";
  } else {
    motivasi = "Masih perlu belajar lagi 📚";
  }

  message.innerHTML = `
    <h3>Selamat ${nama} 🎉</h3>
    <p>${motivasi}</p>
  `;

  statistics.innerHTML = `
    <p>✅ Benar : ${score}</p>
    <p>❌ Salah : ${wrong}</p>
    <p>📈 Akurasi : ${nilai}%</p>
    <p class="rank-badge">🏅 ${rank}</p>
  `;

  // HIGH SCORE

  let oldHigh = localStorage.getItem("highscore") || 0;

  if (nilai > oldHigh) {
    localStorage.setItem("highscore", nilai);

    if (highScoreText) {
      highScoreText.innerText = nilai;
    }
  }
}

// ======================
// RESTART
// ======================

function restartQuiz() {
  currentQuestion = 0;
  score = 0;

  clearInterval(timer);

  location.reload();
}
