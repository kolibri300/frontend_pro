let k = 0;
let answer = 0;
let correct = 0;
let point = 1;
let total =0
let correct_anwer = 0;
    n_tr.innerHTML = 0;
let ans = document.getElementById("ans");
ans.addEventListener("click", checkAnswer);
let ch = document.getElementById("ch");
ch.addEventListener("click", seeAnswer)
let next = document.getElementById("next");
next.addEventListener("click", nextQuestion);
let obj = [{
  "question_arr": [
    "Яка найбільша планета Сонячної системи?"
  ],
  "title_arr": [
    "Запитання 1"
  ],
  "a1_arr": [
    "Земля"
  ],
  "a2_arr": [
    "Марс"
  ],
  "a3_arr": [
    "Юпітер"
  ],
  "a4_arr": [
    "Сатурн"
  ],
  "answer_arr": [
    "Юпітер"
  ],
  "n_right_answer_arr": [
    "3"
  ],
  "total_n": "2"
},
{"question_arr": [
    "Яка найбільша планета?"
  ],
  "title_arr": [
    "Запитання 2"
  ],
  "a1_arr": [
    "Земля"
  ],
  "a2_arr": [
    "Сатурн"
  ],
  "a3_arr": [
    "Юпітер"
  ],
  "a4_arr": [
    "Венера"
  ],
  "answer_arr": [
    "Земля"
  ],
  "n_right_answer_arr": [
    "1"
  ],
  "total_n": "2"
}]

let query = 'https://innovations.kh.ua/quiz/list/?author_id=7777&n='+k;
      console.log(query);
      fetch(query)
        .then((response) => response.json())
        .then(function (quiz) {
          load(quiz)
        });


function load(quiz) {
    point = 1;
    let tr_ans = document.getElementById("tr_ans")
    let n_qs = document.getElementById("n_qs");
    let name = document.getElementById("Name_qs");
    let qs1 = document.getElementById("qs1");
    let qs2 = document.getElementById("qs2");
    let qs3 = document.getElementById("qs3");
    let qs4 = document.getElementById("qs4");
    let n_qs_all = document.getElementById("n_qs_all");
    let n_tr = document.getElementById("n_tr")
    n_qs.innerHTML = quiz.title_arr;
    name.innerHTML = quiz.question_arr;
    qs1.innerHTML = quiz.a1_arr;
    qs2.innerHTML = quiz.a2_arr;
    qs3.innerHTML = quiz.a3_arr;
    qs4.innerHTML = quiz.a4_arr;
    n_qs_all.innerHTML = quiz.total_n;
    total = quiz.total_n;
    answer = quiz.n_right_answer_arr;
    correct_anwer = quiz.answer_arr;
    fb.innerHTML = "";
    tr_ans.innerHTML = "";
}
function checkAnswer() {
    let rad1 = document.getElementById("v1");
    let rad2 = document.getElementById("v2");
    let rad3 = document.getElementById("v3");
    let rad4 = document.getElementById("v4");
    let fb = document.getElementById("fb");

    if (rad1.checked && answer == 1) {
        fb.innerHTML = "True";
        correct += point;
        point = 0;
    }
    else if (rad2.checked && answer == 2) {
        fb.innerHTML = "True";
        correct += point;
        point = 0;
    }
    else if (rad3.checked && answer == 3) {
        fb.innerHTML = "True";
        correct += point;
        point = 0;
    }
    else if (rad4.checked && answer == 4) {
        fb.innerHTML = "True";
        correct += point;
        point = 0;
    }
    else {
        fb.innerHTML = "False";
        point = 0;
        ch.classList.remove("hidden");
    }
    
    n_tr.innerHTML = correct;
}
function seeAnswer() {
    let tr_ans = document.getElementById("tr_ans")
    tr_ans.innerHTML = correct_anwer
}
function nextQuestion() {
    k += 1;
    ch.classList.add("hidden")
    if (k < total) { query = 'https://innovations.kh.ua/quiz/list/?author_id=7777&n='+k;
      console.log(query);
      fetch(query)
        .then((response) => response.json())
        .then(function (quiz) {
          load(quiz)
        }); }
    else {loadLast()}

}
function loadLast() {
    let q = document.getElementById("questions")
    let c = document.getElementById("conclusions")
    q.classList.add("hidden")
    c.classList.remove("hidden")
    let ca = document.getElementById("correct_answers")
    let nq = document.getElementById("n_questions")
    ca.innerHTML = correct;
    nq.innerHTML = total;
}