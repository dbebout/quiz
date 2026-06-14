// 1. Define the quiz questions
const quizData = [
  {
    question: "Which language runs in a web browser?",
    choices: ["Java", "C", "Python", "JavaScript"],
    correct: 3, // Index of "JavaScript"
  },
  {
    question: "What does CSS stand for?",
    choices: [
      "Central Style Sheets",
      "Cascading Style Sheets",
      "Cascading Simple Sheets",
      "Cars SUVs Sailboats",
    ],
    correct: 1, // Index of "Cascading Style Sheets"
  },
  {
    question: "What year was JavaScript launched?",
    choices: ["1996", "1995", "1994", "None of the above"],
    correct: 1, // Index of "1995"
  },
];

// 2. Track quiz state
let currentQuestionIndex = 0;
let score = 0;

// 3. Get DOM elements
const questionText = document.getElementById("question-text");
const choicesContainer = document.getElementById("choices-container");
const quizScreen = document.getElementById("quiz-screen");
const endScreen = document.getElementById("end-screen");
const scoreText = document.getElementById("score-text");
const totalText = document.getElementById("total-text");
const restartBtn = document.getElementById("restart-btn");

// 4. Load a question onto the screen
function loadQuestion() {
  // Clear out old choice buttons
  choicesContainer.innerHTML = "";

  // Get current question object
  const currentQuiz = quizData[currentQuestionIndex];

  // Set question text
  questionText.innerText = currentQuiz.question;

  // Create a button for each choice
  currentQuiz.choices.forEach((choice, index) => {
    const button = document.createElement("button");
    button.innerText = choice;
    // Listen for the user's answer choice
    button.addEventListener("click", () => selectAnswer(index));
    choicesContainer.appendChild(button);
  });
}

// 5. Handle choice selection
function selectAnswer(selectedIndex) {
  const currentQuiz = quizData[currentQuestionIndex];

  // Check if the answer is right
  if (selectedIndex === currentQuiz.correct) {
    score++;
  }

  // Move to next question or show results
  currentQuestionIndex++;
  if (currentQuestionIndex < quizData.length) {
    loadQuestion();
  } else {
    showResults();
  }
}

// 6. Show final score screen
function showResults() {
  quizScreen.classList.add("hidden");
  endScreen.classList.remove("hidden");
  scoreText.innerText = score;
  totalText.innerText = quizData.length;
}

// 7. Restart the quiz
restartBtn.addEventListener("click", () => {
  currentQuestionIndex = 0;
  score = 0;
  endScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");
  loadQuestion();
});

// Start the quiz on page load
loadQuestion();
