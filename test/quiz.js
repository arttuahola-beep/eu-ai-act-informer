(function () {
  var dataEl = document.getElementById("quiz-data");
  var card = document.getElementById("quiz-card");
  var counter = document.getElementById("quiz-counter");
  var claim = document.getElementById("quiz-claim");
  var actions = document.getElementById("quiz-actions");
  var result = document.getElementById("quiz-result");
  var scoreEl = document.getElementById("quiz-score");
  var retakeBtn = document.getElementById("quiz-retake");
  var trueBtn = document.querySelector('[data-answer="true"]');
  var falseBtn = document.querySelector('[data-answer="false"]');
  if (
    !dataEl ||
    !card ||
    !counter ||
    !claim ||
    !actions ||
    !result ||
    !scoreEl ||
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

  function showQuestion() {
    var item = questions[index];
    locked = false;
    card.hidden = false;
    actions.hidden = false;
    result.hidden = true;
    counter.textContent = index + 1 + " / " + questions.length;
    claim.textContent = item.claim;
    trueBtn.disabled = false;
    falseBtn.disabled = false;
  }

  function showScore() {
    card.hidden = true;
    actions.hidden = true;
    result.hidden = false;
    scoreEl.textContent = score + "/" + questions.length;
    retakeBtn.focus();
  }

  function answer(choice) {
    if (locked || index >= questions.length) {
      return;
    }
    locked = true;
    trueBtn.disabled = true;
    falseBtn.disabled = true;
    if (choice === questions[index].answer) {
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
    showQuestion();
    trueBtn.focus();
  });

  showQuestion();
})();
