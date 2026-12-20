(function () {
  var dataEl = document.getElementById("quiz-data");
  var quiz = document.getElementById("quiz");
  var card = document.getElementById("quiz-card");
  var counter = document.getElementById("quiz-counter");
  var claim = document.getElementById("quiz-claim");
  var actions = document.getElementById("quiz-actions");
  var result = document.getElementById("quiz-result");
  var scoreEl = document.getElementById("quiz-score");
  var reviewEl = document.getElementById("quiz-review");
  var retakeBtn = document.getElementById("quiz-retake");
  var trueBtn = document.querySelector('[data-answer="true"]');
  var falseBtn = document.querySelector('[data-answer="false"]');
  if (
    !dataEl ||
    !quiz ||
    !card ||
    !counter ||
    !claim ||
    !actions ||
    !result ||
    !scoreEl ||
    !reviewEl ||
    !retakeBtn ||
    !trueBtn ||
    !falseBtn
  ) {
    return;
  }

  var data;
  try {
    data = JSON.parse(dataEl.textContent);
  } catch (err) {
    return;
  }

  var questions = Array.isArray(data.questions) ? data.questions : [];
  if (questions.length !== 10) {
    return;
  }

  var index = 0;
  var score = 0;
  var locked = false;
  var responses = [];

  function choiceLabel(value) {
    return value ? "True" : "False";
  }

  function showQuestion() {
    var item = questions[index];
    locked = false;
    quiz.classList.remove("is-complete");
    card.hidden = false;
    actions.hidden = false;
    result.hidden = true;
    reviewEl.replaceChildren();
    counter.textContent = index + 1 + " / " + questions.length;
    claim.textContent = item.claim;
    trueBtn.disabled = false;
    falseBtn.disabled = false;
  }

  function renderReview() {
    reviewEl.replaceChildren();
    questions.forEach(function (item, i) {
      var response = responses[i];
      var chosen = response.choice;
      var correct = response.correct;
      var li = document.createElement("li");
      li.className = "quiz-review " + (correct ? "is-right" : "is-wrong");

      var meta = document.createElement("p");
      meta.className = "quiz-review-meta";

      var number = document.createElement("span");
      number.className = "quiz-review-num";
      number.textContent = String(i + 1);

      var status = document.createElement("span");
      status.className = "quiz-review-status";
      status.textContent = correct ? "Right" : "Wrong";

      meta.appendChild(number);
      meta.appendChild(status);

      var claimEl = document.createElement("p");
      claimEl.className = "quiz-review-claim";
      claimEl.textContent = item.claim;

      var detail = document.createElement("p");
      detail.className = "quiz-review-detail";
      if (correct) {
        detail.textContent = "You chose " + choiceLabel(chosen) + ".";
      } else {
        detail.textContent =
          "You chose " +
          choiceLabel(chosen) +
          ". The correct answer is " +
          choiceLabel(item.answer) +
          ".";
      }

      li.appendChild(meta);
      li.appendChild(claimEl);
      li.appendChild(detail);

      if (!correct && typeof item.explanation === "string" && item.explanation) {
        var explanation = document.createElement("p");
        explanation.className = "quiz-review-explanation";
        explanation.textContent = item.explanation;
        li.appendChild(explanation);
      }

      reviewEl.appendChild(li);
    });
  }

  function showScore() {
    card.hidden = true;
    actions.hidden = true;
    result.hidden = false;
    quiz.classList.add("is-complete");
    scoreEl.textContent = score + "/" + questions.length;
    renderReview();
    retakeBtn.focus();
    window.scrollTo(0, 0);
  }

  function answer(choice) {
    if (locked || index >= questions.length) {
      return;
    }
    locked = true;
    trueBtn.disabled = true;
    falseBtn.disabled = true;
    var correct = choice === questions[index].answer;
    responses.push({ choice: choice, correct: correct });
    if (correct) {
      score += 1;
    }
    index += 1;
    if (index >= questions.length) {
      showScore();
      return;
    }
    showQuestion();
  }

  trueBtn.addEventListener("click", function () {
    answer(true);
  });
  falseBtn.addEventListener("click", function () {
    answer(false);
  });
  retakeBtn.addEventListener("click", function () {
    index = 0;
    score = 0;
    responses = [];
    showQuestion();
    trueBtn.focus();
    window.scrollTo(0, 0);
  });

  showQuestion();
})();
