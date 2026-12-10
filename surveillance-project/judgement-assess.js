const judgementQuestions = [
    {
        q: "I love all and everything",
        a: ["Starting from now, yes", "To an extent"]
    },
    {
        q: "Material goods contribute to a positive mental health",
        a: ["Starting from now, yes", "Absolutely"]
    },
    {
        q: "How likely are you to buy the following: music albums, clothing, desserts?",
        a: ["Very likely", "Somewhat likely"]
    }
];

let questionHeading;
let answersContainer;
let quizContainer;
let currentQuestion = 0;

function setup() {
    noCanvas();
    questionHeading = select("#judgement-question");
    answersContainer = select("#judgement-answers");
    quizContainer = select(".personality-quiz");
    showQuestion();
}

function showQuestion() {
    let question = judgementQuestions[currentQuestion];

    quizContainer.removeClass("personality-quiz-complete");
    answersContainer.removeClass("personality-quiz-result-content");
    questionHeading.html(question.q);
    questionHeading.removeClass("personality-quiz-result");
    answersContainer.html("");

    for (let answer of question.a) {
        let answerButton = createButton(answer);
        answerButton.addClass("personality-quiz-answer");
        answerButton.attribute("type", "button");
        answerButton.parent(answersContainer);
        answerButton.mousePressed(showNext);
    }
}

function showNext() {
    currentQuestion = currentQuestion + 1;

    if (currentQuestion < judgementQuestions.length) {
        showQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    questionHeading.html("Result");
    questionHeading.addClass("personality-quiz-result");
    quizContainer.addClass("personality-quiz-complete");
    answersContainer.addClass("personality-quiz-result-content");
    answersContainer.html("");

    let resultMessage = createP("Judgement result goes here.");
    resultMessage.addClass("personality-quiz-result-message");
    resultMessage.parent(answersContainer);

    let continueLink = createA("selection_page.html", "Continue exploring You");
    continueLink.addClass("personality-quiz-continue");
    continueLink.parent(answersContainer);
}
