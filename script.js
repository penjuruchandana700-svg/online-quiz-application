
const questions = [
    {
        question: "What does HTML stand for?",
        answers: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyper Tool Multi Language",
            "Home Text Language"
        ],
        correct: 0
    },
    {
        question: "Which language is used for styling?",
        answers: ["Java", "CSS", "Python", "C++"],
        correct: 1
    },
    {
        question: "Which language makes websites interactive?",
        answers: ["HTML", "CSS", "JavaScript", "SQL"],
        correct: 2
    },
    {
        question: "Which tag creates a hyperlink?",
        answers: ["<link>", "<a>", "<href>", "<url>"],
        correct: 1
    },
    {
        question: "Which symbol is used for JavaScript comments?",
        answers: ["<!-- -->", "//", "**", "##"],
        correct: 1
    }
];

let current = 0;
let score = 0;
let time = 15;
let timer;
let answered = false;

function startQuiz() {
    current = 0;
    score = 0;

    document.getElementById("home").classList.add("hide");
    document.getElementById("result").classList.add("hide");
    document.getElementById("quiz").classList.remove("hide");

    showQuestion();
}

function showQuestion() {
    clearInterval(timer);
    answered = false;
    time = 15;

    document.getElementById("timer").innerText = time;

    const q = questions[current];

    document.getElementById("question").innerText = q.question;

    document.getElementById("number").innerText =
        `Question ${current + 1} of ${questions.length}`;

    document.getElementById("progressBar").style.width =
        `${(current / questions.length) * 100}%`;

    const answerBox = document.getElementById("answers");
    answerBox.innerHTML = "";

    document.getElementById("next").style.display = "none";

    q.answers.forEach((answer, index) => {
        const btn = document.createElement("button");

        btn.innerText = answer;
        btn.classList.add("answer");

        btn.onclick = () => selectAnswer(index);

        answerBox.appendChild(btn);
    });

    startTimer();
}

function startTimer() {
    timer = setInterval(() => {
        time--;
        document.getElementById("timer").innerText = time;

        if (time <= 0) {
            clearInterval(timer);
            showAnswers(-1);
        }
    }, 1000);
}

function selectAnswer(index) {
    if (answered) return;

    clearInterval(timer);
    answered = true;

    if (index === questions[current].correct) {
        score++;
    }

    showAnswers(index);
}

function showAnswers(selected) {
    if (answered === false) {
        answered = true;
    }

    const buttons = document.getElementById("answers").children;
    const correct = questions[current].correct;

    for (let i = 0; i < buttons.length; i++) {
        buttons[i].disabled = true;

        if (i === correct) {
            buttons[i].classList.add("correct");
        } else if (i === selected) {
            buttons[i].classList.add("wrong");
        }
    }

    document.getElementById("next").style.display = "block";
}

function nextQuestion() {
    current++;

    if (current < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    clearInterval(timer);

    document.getElementById("quiz").classList.add("hide");
    document.getElementById("result").classList.remove("hide");

    document.getElementById("finalScore").innerText =
        score + " / " + questions.length;

    let percentage = (score / questions.length) * 100;

    if (percentage >= 80) {
        document.getElementById("message").innerText =
            "Excellent! You are a champion!";
    } else if (percentage >= 50) {
        document.getElementById("message").innerText =
            "Good job! Keep practicing!";
    } else {
        document.getElementById("message").innerText =
            "Keep learning. Try again!";
    }

    document.getElementById("progressBar").style.width = "100%";
}

function restartQuiz() {
    startQuiz();
}
