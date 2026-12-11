const judgementQuestions = [
    {
        q: "I have loved ones I care for",
        a: ["Many", "A few"]
    },
    {
        q: "I feel insecure in my own skin",
        a: ["Sometimes", "Commonly"]
    },
    {
        q: "How do you feel when someone compliments you",
        a: ["A pleasant feeling", "Horrible"]
    },
    {
        q: "How likely are you to donate to a cause you take to heart?",
        a: ["Highly likely", "It depends on my mood"]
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

    let resultMessage = createP("You have a soft mind. You need guidance, and help. Signing up here was the only option to save you. Listen to me and let me show you the right path to follow.");
    resultMessage.addClass("personality-quiz-result-message");
    resultMessage.parent(answersContainer);

    let continueLink = createA("selection_page.html", "Continue exploring You");
    continueLink.addClass("personality-quiz-continue");
    continueLink.parent(answersContainer);
}
