const personalityQuestions = [
    {
        q: "If you could describe your soul are you more..?",
        a: ["Sweet", "Savoury"]
    },
    {
        q: "Which one are you?",
        a: ["Introverted", "Not sure"]
    },
    {
        q: "Do you have trouble sleeping?",
        a: ["Often", "Not really"]
    },
    {
        q: "What is your annual income, how many people live with you, what is you age and gender?<br> Just kidding, I already know! <br> Are you a cat or dog person?",
        a: ["Cats", "You're funny"]
    },
    {
        q: "How many hours do you spend on your phone daily?",
        a: ["0-3", "4+"]
    }
];

let questionHeading;
let answersContainer;
let quizContainer;
let currentQuestion = 0;

function setup() {
    noCanvas();
    questionHeading = select("#personality-question");
    answersContainer = select("#personality-answers");
    quizContainer = select(".personality-quiz");
    showQuestion();
}

function showQuestion() {
    let question = personalityQuestions[currentQuestion];

    quizContainer.removeClass("personality-quiz-complete");
    answersContainer.removeClass("personality-quiz-result-content");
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
    questionHeading.html("Result");
    questionHeading.addClass("personality-quiz-result");
    quizContainer.addClass("personality-quiz-complete");
    answersContainer.addClass("personality-quiz-result-content");
    answersContainer.html("");

    let resultMessage = createP("You are a sensitive and artistic soul. Often misunderstood by others, you have a good heart, and are different, and more special than the average person. <br> You have an inherent quality, unique to you that might bring envy in other people. It's important that you cherish it, and keep developing your tastes and interests to blossom into an even better version of yourself.<br> Your lucky number is 99.  ");
    resultMessage.addClass("personality-quiz-result-message");
    resultMessage.parent(answersContainer);

    let continueLink = createA("selection_page.html", "Continue my unravelling");
    continueLink.addClass("personality-quiz-continue");
    continueLink.parent(answersContainer);
}
