// ==========================
// QUIZ QUESTIONS
// ==========================

const quizData = [
{
question: "Which language is used for web page structure?",
options: ["Python", "HTML", "Java", "C++"],
answer: 1
},
{
question: "Which CSS property changes text color?",
options: ["background", "font-size", "color", "border"],
answer: 2
},
{
question: "Which company developed JavaScript?",
options: ["Google", "Microsoft", "Netscape", "Apple"],
answer: 2
},
{
question: "Which tag creates a hyperlink?",
options: ["<a>", "<link>", "<h1>", "<img>"],
answer: 0
},
{
question: "Which symbol is used for ID selector in CSS?",
options: [".", "#", "*", "&"],
answer: 1
},
{
question: "What does JS stand for?",
options: ["Java Style", "Java Source", "JavaScript", "Just Script"],
answer: 2
},
{
question: "Which method prints output in console?",
options: ["console.log()", "print()", "echo()", "write()"],
answer: 0
},
{
question: "Which HTML tag displays an image?",
options: ["<img>", "<image>", "<pic>", "<src>"],
answer: 0
},
{
question: "Which CSS property controls element size?",
options: ["height", "font", "display", "color"],
answer: 0
},
{
question: "Which keyword declares a variable?",
options: ["let", "loop", "value", "print"],
answer: 0
}
];

// ==========================
// VARIABLES
// ==========================

let currentQuestion = 0;
let score = 0;
let timer;
let timeLeft = 30;
let shuffledQuestions = [];

// ==========================
// ELEMENTS
// ==========================

const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const timerEl = document.getElementById("timer");
const nextBtn = document.getElementById("nextBtn");
const progressBar = document.getElementById("progressBar");
const currentQuestionEl = document.getElementById("currentQuestion");
const totalQuestionsEl = document.getElementById("totalQuestions");
const liveScoreEl = document.getElementById("liveScore");

const quizCard = document.getElementById("quizCard");
const resultCard = document.getElementById("resultCard");

const finalScoreEl = document.getElementById("finalScore");
const percentageEl = document.getElementById("percentage");
const resultMessageEl = document.getElementById("resultMessage");

const restartBtn = document.getElementById("restartBtn");
const themeBtn = document.getElementById("themeBtn");

// ==========================
// SHUFFLE QUESTIONS
// ==========================

function shuffleArray(array)
{
return array.sort(() => Math.random() - 0.5);
}

// ==========================
// START QUIZ
// ==========================

function startQuiz()
{
shuffledQuestions = [...quizData];
shuffleArray(shuffledQuestions);

currentQuestion = 0;
score = 0;

liveScoreEl.textContent = score;
totalQuestionsEl.textContent = shuffledQuestions.length;

showQuestion();
}

// ==========================
// SHOW QUESTION
// ==========================

function showQuestion()
{
clearInterval(timer);

timeLeft = 30;
timerEl.textContent = timeLeft;

startTimer();

const currentQuiz = shuffledQuestions[currentQuestion];

questionEl.textContent = currentQuiz.question;

currentQuestionEl.textContent = currentQuestion + 1;

progressBar.style.width =
((currentQuestion + 1) / shuffledQuestions.length) * 100 + "%";

answersEl.innerHTML = "";

currentQuiz.options.forEach((option, index) =>
{
const button = document.createElement("button");

button.innerText = option;

button.classList.add("answer-btn");

button.addEventListener("click", () =>
{
selectAnswer(index);
});

answersEl.appendChild(button);
});

nextBtn.style.display = "none";
}

// ==========================
// TIMER
// ==========================

function startTimer()
{
timer = setInterval(() =>
{
timeLeft--;

timerEl.textContent = timeLeft;

if(timeLeft <= 0)
{
clearInterval(timer);

goToNextQuestion();
}

}, 1000);
}

// ==========================
// SELECT ANSWER
// ==========================

function selectAnswer(selectedIndex)
{
clearInterval(timer);

const correctAnswer =
shuffledQuestions[currentQuestion].answer;

const buttons =
document.querySelectorAll(".answer-btn");

buttons.forEach((button, index) =>
{
button.disabled = true;

if(index === correctAnswer)
{
button.classList.add("correct");
}
else if(index === selectedIndex)
{
button.classList.add("wrong");
}
});

if(selectedIndex === correctAnswer)
{
score++;

liveScoreEl.textContent = score;
}

nextBtn.style.display = "inline-block";
}

// ==========================
// NEXT QUESTION
// ==========================

function goToNextQuestion()
{
currentQuestion++;

if(currentQuestion < shuffledQuestions.length)
{
showQuestion();
}
else
{
showResult();
}
}

nextBtn.addEventListener("click", () =>
{
goToNextQuestion();
});

// ==========================
// RESULT
// ==========================

function showResult()
{
quizCard.classList.add("hidden");

resultCard.classList.remove("hidden");

const percentage =
Math.round(
(score / shuffledQuestions.length) * 100
);

finalScoreEl.textContent =
`${score}/${shuffledQuestions.length}`;

percentageEl.textContent =
`${percentage}%`;

if(percentage >= 80)
{
resultMessageEl.textContent =
" Excellent Performance!";
}
else if(percentage >= 60)
{
resultMessageEl.textContent =
"Good Job!";
}
else if(percentage >= 40)
{
resultMessageEl.textContent =
" Keep Practicing!";
}
else
{
resultMessageEl.textContent =
" Study More & Try Again!";
}
}

// ==========================
// RESTART QUIZ
// ==========================

restartBtn.addEventListener("click", () =>
{
resultCard.classList.add("hidden");

quizCard.classList.remove("hidden");

startQuiz();
});

// ==========================
// DARK MODE
// ==========================

themeBtn.addEventListener("click", () =>
{
document.body.classList.toggle("dark");

if(document.body.classList.contains("dark"))
{
themeBtn.innerHTML = "☀️";
}
else
{
themeBtn.innerHTML = "🌙";
}
});

// ==========================
// INITIALIZE
// ==========================

startQuiz();