"use strict";

(() => {
  const panel = document.querySelector("#test-panel");
  const { questions, levels, skills } = TestBank;
  const total = questions.length;
  const n = Lab.number;
  const tips = {
    grammar: "ساختار سؤال‌هایی را که اشتباه زدی مرور کن و با هر ساختار یک جمله از خودت بساز.",
    vocabulary: "واژه‌ها و اصطلاحات سؤال‌های غلط را همراه با جمله تمرین کن. معمای اصطلاحات برای تمرین بیشتر آماده است.",
    reading: "در مرور هر متن، عبارت یا جمله‌ای را پیدا کن که پاسخ درست را پشتیبانی می‌کند.",
  };

  let progress = Lab.read("test-progress");
  let last = Lab.read("test-result");
  let view = "intro";

  function options(question) {
    return [question.answer, ...question.distractors];
  }

  function validAnswers(answers) {
    return Array.isArray(answers) && answers.length === total && questions.every((question, index) =>
      answers[index] === null || options(question).includes(answers[index])
    );
  }

  if (!progress || !validAnswers(progress.answers) ||
      !Number.isInteger(progress.index) || progress.index < 0 || progress.index >= total ||
      !Array.isArray(progress.orders) || progress.orders.length !== total ||
      !progress.orders.every((order, index) => Array.isArray(order) && order.length === 4 &&
        new Set(order).size === 4 && options(questions[index]).every(option => order.includes(option)))) {
    progress = null;
  }
  if (!last || !validAnswers(last.answers)) last = null;

  function setView(markup, focus = true) {
    panel.innerHTML = markup;
    if (focus) Lab.focusHeading(panel);
  }

  function intro(focus) {
    view = "intro";
    setView(`
      <h2>آماده‌ای سطح خودت را بسنجی؟</h2>
      <p class="muted">سؤال‌ها از ساده به دشوار می‌روند. می‌توانی سؤال را رد کنی یا قبل از دیدن نتیجه، برگردی و پاسخت را تغییر بدهی.</p>
      <div class="stats"><span class="pill">۳۶ سؤال</span><span class="pill">حدود ۱۵ دقیقه</span><span class="pill">گرامر، واژگان و درک مطلب</span></div>
      <p class="notice subtle">این آزمون از برچسب‌های <bdi>A1</bdi> تا <bdi>C2</bdi> برای برآورد مهارت‌های کتبی استفاده می‌کند. شنیداری، گفتاری و نگارش را نمی‌سنجد و نتیجه گواهی رسمی سطح زبان نیست.</p>
      <div class="actions">
        <button class="button primary" type="button" data-action="start">${progress ? "ادامهٔ آزمون" : "شروع آزمون"} <span aria-hidden="true">←</span></button>
        ${progress ? '<button class="button quiet" type="button" data-action="restart">آزمون جدید</button>' : ""}
        ${last ? '<button class="button quiet" type="button" data-action="last">آخرین نتیجه</button>' : ""}
      </div>`, focus);
  }

  function newTest() {
    progress = {
      index: 0,
      answers: Array(total).fill(null),
      orders: questions.map(question => Lab.shuffle(options(question))),
    };
    saveProgress();
    showQuestion();
  }

  function saveProgress() {
    Lab.write("test-progress", progress);
  }

  function showQuestion() {
    view = "question";
    const index = progress.index;
    const question = questions[index];
    const answered = progress.answers.filter(answer => answer !== null).length;
    setView(`
      <div class="test-meta">
        <span>سؤال ${n(index + 1)} از ${n(total)}</span>
        <span>${skills[question.skill]} · مرحلهٔ <bdi lang="en">${levels[question.rank]}</bdi></span>
      </div>
      <progress class="meter" max="${total}" value="${answered}" aria-label="سؤال‌های پاسخ‌داده‌شده"></progress>
      <h2 id="question-title" class="prompt" lang="en" dir="ltr">${question.prompt}</h2>
      ${question.passage ? `<p class="passage" lang="en" dir="ltr">${question.passage}</p>` : ""}
      <div class="answers" role="radiogroup" aria-labelledby="question-title" dir="ltr" lang="en">
        ${progress.orders[index].map((option, order) => `
          <label class="answer"><input type="radio" name="answer" value="${order}" ${progress.answers[index] === option ? "checked" : ""}><span>${option}</span></label>
        `).join("")}
      </div>
      <div class="actions">
        <button class="button quiet" type="button" data-action="previous" ${index === 0 ? "disabled" : ""}>سؤال قبل</button>
        ${index === total - 1 ? "" : '<button class="button quiet" type="button" data-action="skip">رد کردن</button>'}
        <button class="button primary push" type="button" data-action="next" ${index !== total - 1 && progress.answers[index] === null ? "disabled" : ""}>${index === total - 1 ? "بررسی و دیدن نتیجه" : "سؤال بعد"} <span aria-hidden="true">←</span></button>
      </div>`);
  }

  function confirmFinish() {
    view = "confirm";
    const blank = progress.answers.filter(answer => answer === null).length;
    setView(`
      <h2>نتیجه را ببینیم؟</h2>
      <p class="muted">${n(total - blank)} سؤال از ${n(total)} پاسخ داده شده است.${blank ? ` ${n(blank)} سؤال بی‌پاسخ می‌ماند و امتیازی برای آن‌ها ثبت نمی‌شود.` : ""}</p>
      <div class="actions">
        <button type="button" class="button primary" data-action="finish">نمایش نتیجه</button>
        ${blank ? '<button type="button" class="button quiet" data-action="first-blank">اولین سؤال بی‌پاسخ</button>' : ""}
        <button type="button" class="button quiet" data-action="back">بازگشت به آزمون</button>
      </div>`);
  }

  function results(answers) {
    view = "result";
    const perLevel = levels.map(() => 0);
    const perSkill = Object.fromEntries(Object.keys(skills).map(skill => [skill, { correct: 0, total: 0 }]));
    let correct = 0;
    questions.forEach((question, index) => {
      const skill = perSkill[question.skill];
      skill.total++;
      if (answers[index] === question.answer) {
        perLevel[question.rank]++;
        skill.correct++;
        correct++;
      }
    });
    let best = -1;
    while (best + 1 < levels.length && perLevel[best + 1] >= 4) best++;
    const next = levels[best + 1];
    const weakest = Object.entries(perSkill).sort((a, b) => a[1].correct - b[1].correct)[0][0];
    const noAnswers = answers.every(answer => answer === null);
    const band = noAnswers ? "—" : (levels[best] || "A1");
    const title = noAnswers ? "پاسخی ثبت نشد" : (best < 0 ? "شواهد کافی برای سطح A1 دیده نشد" : "برآورد سطح در این آزمون");
    setView(`
      <div class="result-head">
        <div class="result-code" aria-hidden="true" dir="ltr">${!noAnswers && best < 0 ? "&lt; " : ""}${band}</div>
        <div><h2>${title}${best >= 0 ? ` · <bdi lang="en">${band}</bdi>` : ""}</h2><p class="muted">${n(correct)} پاسخ درست از ${n(total)} سؤال</p></div>
      </div>
      <div class="result-grid">
        <section class="result-box"><h3>نتیجه به تفکیک مهارت</h3>
          ${Object.entries(perSkill).map(([skill, score]) => `<div class="test-meta"><span>${skills[skill]}</span><span>${n(score.correct)} از ${n(score.total)}</span></div><progress class="meter" aria-label="${skills[skill]}" max="${score.total}" value="${score.correct}"></progress>`).join("")}
        </section>
        <section class="result-box"><h3>پاسخ درست در هر مرحله</h3>
          <ul class="level-list">${levels.map((level, index) => `<li class="${index <= best ? "earned" : ""}"><b lang="en">${level}</b>${n(perLevel[index])} از ۶</li>`).join("")}</ul>
          <p class="subtle muted" style="margin-top: 9px">برای رسیدن به هر سطح، از آن مرحله و تک‌تک مراحل قبلی دست‌کم ۴ پاسخ درست لازم است.</p>
        </section>
      </div>
      <p class="notice subtle">${noAnswers ? "برای گرفتن برآورد، آزمون را دوباره شروع کن و به سؤال‌ها پاسخ بده." :
        next ? `برای ادامه، از سؤال‌های مرحلهٔ <bdi lang="en">${next}</bdi> شروع کن. ${tips[weakest]}` :
        "از هر شش مرحله دست‌کم چهار پاسخ درست داشتی. مرور پاسخ‌ها تفاوت عملکردت در مهارت‌ها را نشان می‌دهد."}</p>
      <details class="review">
        <summary>مرور پاسخ‌ها و توضیح هر سؤال</summary>
        <ol class="review-list">${questions.map((question, index) => `
          <li>
            <h3 lang="en" dir="ltr">${question.prompt}</h3>
            ${question.passage ? `<p class="passage subtle" lang="en" dir="ltr">${question.passage}</p>` : ""}
            <p class="subtle ${answers[index] === question.answer ? "good-text" : "bad-text"}">پاسخ تو <bdi lang="en">${answers[index] || "—"}</bdi></p>
            <p class="subtle">پاسخ درست <bdi lang="en">${question.answer}</bdi></p>
            <p class="subtle muted">${question.explanation}</p>
          </li>`).join("")}</ol>
      </details>
      <div class="actions">
        <button class="button quiet" type="button" data-action="${progress ? "start" : "restart"}">${progress ? "ادامهٔ آزمون" : "آزمون دوباره"}</button>
        <a class="button primary" href="play.html">رفتن به زمین بازی <span aria-hidden="true">←</span></a>
      </div>`);
  }

  const actions = {
    start: () => progress ? showQuestion() : newTest(),
    restart: () => {
      if (!progress || window.confirm("پاسخ‌های آزمون ناتمام پاک شود و آزمون تازه‌ای شروع شود؟")) newTest();
    },
    last: () => results(last.answers),
    previous: () => move(progress.index - 1),
    back: showQuestion,
    next: () => progress.index < total - 1 ? move(progress.index + 1) : confirmFinish(),
    skip: () => {
      progress.answers[progress.index] = null;
      move(progress.index + 1);
    },
    "first-blank": () => move(progress.answers.indexOf(null)),
    finish: () => {
      last = { answers: [...progress.answers] };
      progress = null;
      Lab.write("test-result", last);
      saveProgress();
      results(last.answers);
    },
  };

  function move(index) {
    progress.index = index;
    saveProgress();
    showQuestion();
  }

  panel.addEventListener("click", event => {
    const button = event.target.closest("button[data-action]");
    if (button && !button.disabled) actions[button.dataset.action]();
  });

  panel.addEventListener("change", event => {
    if (view !== "question" || event.target.name !== "answer") return;
    progress.answers[progress.index] = progress.orders[progress.index][Number(event.target.value)];
    saveProgress();
    panel.querySelector(".meter").value = progress.answers.filter(answer => answer !== null).length;
    panel.querySelector('[data-action="next"]').disabled = false;
  });

  intro(false);
})();
