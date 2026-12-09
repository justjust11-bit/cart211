const personalityQuestions = [
    {
        q: "What is something you can't live without?",
        a: ["Delicious food", "Fashion"]
    },
    {
        q: "QUESTION",
        a: ["ANSWER", "ANSWER"]
    },
    {
        q: "Q",
        a: ["A", "A"]
    },
    {
        q: "Q",
        a: ["A", "A"]
    },
    {
        q: "Q",
        a: ["A", "A"]
    }
];

let questionHeading;
let answersContainer;
let currentQuestion = 0;

function setup() {
    noCanvas();
    questionHeading = select("#personality-question");
    answersContainer = select("#personality-answers");
    showQuestion();
}

function showQuestion() {
    let question = personalityQuestions[currentQuestion];

    questionHeading.html(question.q);
    questionHeading.removeClass("personality-quiz-result");
    answersContainer.html("");

    let answerButton1 = createButton(question.a[0]);
    answerButton1.addClass("personality-quiz-answer");
    answerButton1.attribute("type", "button");
    answerButton1.parent(answersContainer);
    answerButton1.mousePressed(showNext);

    let answerButton2 = createButton(question.a[1]);
    answerButton2.addClass("personality-quiz-answer");
    answerButton2.attribute("type", "button");
    answerButton2.parent(answersContainer);
    answerButton2.mousePressed(showNext);
}

function showNext() {
    currentQuestion = currentQuestion + 1;

    if (currentQuestion < personalityQuestions.length) {
        showQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    questionHeading.html("Much to think about.");
    questionHeading.addClass("personality-quiz-result");
    answersContainer.html("");

    let restartButton = createButton("Start again");
    restartButton.addClass("personality-quiz-restart");
    restartButton.attribute("type", "button");
    restartButton.parent(answersContainer);
    restartButton.mousePressed(restartQuiz);
}

function restartQuiz() {
    currentQuestion = 0;
    showQuestion();
}
