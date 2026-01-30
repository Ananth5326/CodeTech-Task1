const quizData = [
    {
        question: "Which language is primarily used for web development?",
        options: ["Python", "Java", "JavaScript", "C++"],
        answer: "JavaScript"
    },
    {
        question: "What does CSS stand for?",
        options: [
            "Computer Style Sheet",
            "Cascading Style Sheets",
            "Creative Style System",
            "Color Style Syntax"
        ],
        answer: "Cascading Style Sheets"
    },
    {
        question: "Which HTML tag is used to include JavaScript?",
        options: ["<script>", "<js>", "<javascript>", "<code>"],
        answer: "<script>"
    }
];

let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const feedbackEl = document.getElementById("feedback");
const nextBtn = document.getElementById("nextBtn");
const scoreEl = document.getElementById("score");
const progressEl = document.getElementById("progress");

loadQuestion();

function loadQuestion() {
    optionsEl.innerHTML = "";
    feedbackEl.textContent = "";
    nextBtn.style.display = "none";

    const q = quizData[currentQuestion];
    questionEl.textContent = q.question;
    progressEl.textContent = `Question ${currentQuestion + 1} of ${quizData.length}`;

    q.options.forEach(option => {
        const btn = document.createElement("button");
        btn.textContent = option;
        btn.onclick = () => checkAnswer(btn, option);
        optionsEl.appendChild(btn);
    });
}

function checkAnswer(button, selected) {
    const correct = quizData[currentQuestion].answer;
    const buttons = document.querySelectorAll(".options button");

    buttons.forEach(btn => btn.disabled = true);

    if (selected === correct) {
        button.classList.add("correct");
        feedbackEl.textContent = "✅ Correct Answer!";
        score++;
    } else {
        button.classList.add("wrong");
        feedbackEl.textContent = `❌ Correct Answer: ${correct}`;
    }

    nextBtn.style.display = "block";
}

nextBtn.addEventListener("click", () => {
    currentQuestion++;
    if (currentQuestion < quizData.length) {
        loadQuestion();
    } else {
        showResult();
    }
});

function showResult() {
    questionEl.textContent = "Quiz Completed 🎉";
    optionsEl.innerHTML = "";
    feedbackEl.textContent = "";
    progressEl.textContent = "";
    nextBtn.style.display = "none";
    scoreEl.textContent = `Your Score: ${score} / ${quizData.length}`;
}
