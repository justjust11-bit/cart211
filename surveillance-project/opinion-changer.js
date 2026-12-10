const opinionQuestions = [
    {
        q: "Cosmetic products are booming right now. Their quality is at an all-time high. Women and men alike benefit from pursuing a beautiful appearance. Thousands of other members have reported a significant increase in happiness and life satisfaction after investing in their physique.<br> Many told me they feel as if they were reborn.",
        a: ["I didn't know that"]
    },
    {
        q: "During Christmas or any celebration, the worst thing that can happen is forgetting to give something to your most beloved: your parents, lover, best friends... It's a super common, and relationship-shattering thing, so I advise you to be careful and ensure you don't forget for the sake of your love and relationships.",
        a: ["I'll make sure to not forget"]
    },
    {
        q: "Having interesting items makes it easier for people to approach you. It's a great conversation starter, and people feel a sense of affinity if they see you like the same things as them. Take some pride in that!",
        a: ["I noticed the same thing"]
    },
    {
        q: "Every purchase made on this website directly contributes to your personal wellness, as well as promising you a better future. Not only can you get a brand new item, but you're also guaranteeing yourself a better life. It's a win-win!",
        a: ["My friend already bought 5 of each item available"]
    }
];

let questionHeading;
let answersContainer;
let quizContainer;
let currentQuestion = 0;

function setup() {
    noCanvas();
    questionHeading = select("#opinion-question");
    answersContainer = select("#opinion-answers");
    quizContainer = select(".personality-quiz");
    showQuestion();
}

function showQuestion() {
    let question = opinionQuestions[currentQuestion];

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

    if (currentQuestion < opinionQuestions.length) {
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

    let resultMessage = createP("You are someone full of life and thoughts about the world. It's a blessing to have the freedom to think, and expand your perspective.");
    resultMessage.addClass("personality-quiz-result-message");
    resultMessage.parent(answersContainer);

    let continueLink = createA("selection_page.html", "Continue exploring You");
    continueLink.addClass("personality-quiz-continue");
    continueLink.parent(answersContainer);
}
