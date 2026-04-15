let countSpan = document.querySelector(".count span");
let quizArea = document.querySelector(".quiz-area");
let answersArea = document.querySelector(".answers-area");
let submitBtn = document.querySelector(".submit-btn");
let bulletsSpans = document.querySelector(".bullets .spans");
let resultsContainer = document.querySelector(".results");
let countDown = document.querySelector(".count-down");

let currentQuestion = 0;
let rihgtAnswers = 0;
let countDownInterval;

let questionsArray = [];

// Get Questions From JSON
async function getQuestions() {
  try {
    const res = await fetch("question.json");
    if (!res.ok) {
      throw new Error(`HTTP error! status: ${res.status}`);
    }
    questionsArray = await res.json();
    let questionCount = questionsArray.length;

    creatBullets(questionCount);

    showQuestion(questionsArray[currentQuestion], questionCount);

    // Start Countdowen
    countdown(30, questionCount);

    // Click On Submit
    submitBtn.onclick = () => {
      let theRightAnswer = questionsArray[currentQuestion].correctIndex;

      currentQuestion++;

      // Check The Answer
      chekAnswer(theRightAnswer, questionCount);

      // Remove previous Question
      quizArea.innerHTML = "";
      answersArea.innerHTML = "";

      // Next Question
      showQuestion(questionsArray[currentQuestion], questionCount);

      // Handel Spans
      handelSpansBullets();

      // Start Countdowen
      clearInterval(countDownInterval);
      countdown(30, questionCount);

      // Show Result
      showResult(questionCount);
    };
  } catch (error) {
    // Error handling
    console.error("An Error Occurred in Fetching data:", error);

    // Display An Error Message To The User
    alert("Download Failed, Please Refresh The page");
  }
}
getQuestions();

// Creat Spans
function creatBullets(num) {
  countSpan.innerHTML = num;
  // Creat Spans
  for (let i = 0; i < num; i++) {
    let theBullet = document.createElement("span");
    if (i === 0) {
      theBullet.className = "on";
    }
    bulletsSpans.appendChild(theBullet);
  }
}

function showQuestion(obj, count) {
  if (currentQuestion < count) {
    // Creat H2 Questions
    let questionTitle = document.createElement("h2");
    let questionText = document.createTextNode(obj.title);
    questionTitle.appendChild(questionText);
    quizArea.appendChild(questionTitle);

    // Creat The Answers
    for (let i = 0; i < obj.answers.length; i++) {
      let minDiv = document.createElement("div");
      minDiv.className = "answer";

      let radioInput = document.createElement("input");
      radioInput.name = "question";
      radioInput.type = "radio";
      radioInput.value = i;
      radioInput.id = `answer-${i}`;

      if (i === 0) {
        radioInput.checked = true;
      }

      let theLable = document.createElement("label");
      theLable.htmlFor = `answer-${i}`;
      let theLableText = document.createTextNode(obj.answers[i]);
      theLable.appendChild(theLableText);

      minDiv.appendChild(radioInput);
      minDiv.appendChild(theLable);

      answersArea.appendChild(minDiv);
    }
  }
}

// Check The Answer
function chekAnswer(ranswer, count) {
  let selectedAnswer = document.querySelector('input[name="question"]:checked');
  let chosenValue = parseInt(selectedAnswer.value);

  if (ranswer === chosenValue) {
    document.getElementById("good").play();
    rihgtAnswers++;
  } else {
    document.getElementById("bad").play();
  }
}

function handelSpansBullets() {
  let bulletsSpans = document.querySelectorAll(".bullets .spans span");
  let arrayForSpan = Array.from(bulletsSpans);
  arrayForSpan.forEach((span, index) => {
    if (currentQuestion === index) {
      span.className = "on";
    }
  });
}

function showResult(count) {
  let theResults;
  if (currentQuestion === count) {
    quizArea.remove();
    answersArea.remove();
    submitBtn.remove();
    bulletsSpans.remove();

    if (rihgtAnswers > count / 2 && rihgtAnswers < count) {
      theResults = `<span class="good"> Very Well! </span>Keep Learning 📚 ${rihgtAnswers} From ${count}`;
    } else if (rihgtAnswers === count) {
      document.getElementById("won").play();
      theResults = `<span class="perfect">Excellent</span>, You Are Creative🏆 ${rihgtAnswers} From ${count}`;
    } else {
      document.getElementById("failed").play();
      theResults = `<span class="bad"> Try Againe</span>, you"ll Get Better God Willing💪 ${rihgtAnswers} From ${count}`;
    }

    resultsContainer.innerHTML = theResults;
  }
}

function countdown(duration, count) {
  if (currentQuestion < count) {
    let minutes, seconds;
    countDownInterval = setInterval(() => {
      minutes = parseInt(duration / 60);
      seconds = parseInt(duration % 60);

      minutes = minutes < 10 ? `0${minutes}` : minutes;
      seconds = seconds < 10 ? `0${seconds}` : seconds;
      countDown.innerHTML = `${minutes}:${seconds}`;

      if (--duration < 0) {
        clearInterval(countDownInterval);
        submitBtn.click();
      }
    }, 1000);
  }
}
