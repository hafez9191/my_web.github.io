"use strict";

(() => {
  const panel = document.querySelector("#game-panel");
  const mode = new URLSearchParams(location.search).get("game");
  const active = ["idiom", "letters", "daily"].includes(mode) ? mode : "idiom";
  const n = Lab.number;
  document.querySelector(`.game-nav [data-game="${active}"]`).setAttribute("aria-current", "page");

  const idioms = [
    {
      text: "The brochure looked impressive, but the new policies turned out to be <b>window dressing</b>.",
      answer: "تغییر ظاهری برای بهتر جلوه دادن اوضاع",
      distractors: ["شفاف کردن جزئیات یک طرح", "خرید تجهیزات ضروری", "اصلاح عمیق سیاست‌ها"],
      note: "Window dressing از چیدن ویترین می‌آید. کنایه از بهتر کردن ظاهرِ کاری است که تغییر اساسی نکرده است.",
    },
    {
      text: "Nothing was spelled out in the email, but if you <b>read between the lines</b>, the project is in trouble.",
      answer: "معنی ضمنی را از سرنخ‌های متن فهمیدن",
      distractors: ["خطوط جاافتاده را دوباره نوشتن", "پاراگراف‌های متن را خلاصه کردن", "از متن بدون توقف گذشتن"],
      note: "چیزی که نویسنده مستقیماً نگفته، از لحن یا قرائن متن برداشت می‌شود.",
    },
    {
      text: "In the first ten minutes, the speaker only <b>scratched the surface</b> of the topic.",
      answer: "در حد سطحی به موضوع پرداخت",
      distractors: ["ریشهٔ مسئله را کشف کرد", "بحث را از مسیر اصلی منحرف کرد", "از اهمیت موضوع کم کرد"],
      note: "Scratch the surface یعنی فقط کمی از یک موضوع بزرگ‌تر را بررسی کردن.",
    },
    {
      text: "The report <b>glossed over</b> the cost overruns and spent three pages praising the schedule.",
      answer: "سرسری از کنار بخش ناخوشایند گذشت",
      distractors: ["هزینه‌های اضافی را تقبل کرد", "دلیل افزایش هزینه را روشن کرد", "موعد تحویل را تغییر داد"],
      note: "Gloss over یعنی از روی نکتهٔ ناخوشایند یا مهم با شرح اندک عبور کردن تا کمتر جلب توجه کند.",
    },
    {
      text: "I thought the pump was leaking. The next inspection <b>bore out</b> my suspicion.",
      answer: "بازرسی بعدی تأیید کرد که شکم درست بود",
      distractors: ["بازرسی بعدی شکم را برطرف کرد", "بازرسی بعدی به تعویق افتاد", "بازرسی بعدی نشتی را رفع کرد"],
      note: "Bore out گذشتهٔ bear out است. شواهد، درستی یک شک، ادعا یا پیش‌بینی را تأیید می‌کنند.",
    },
    {
      text: "We'll have to <b>play it by ear</b> until we know how many people are coming.",
      answer: "با توجه به شرایط، همان موقع تصمیم بگیریم",
      distractors: ["برنامهٔ قطعی را مخفی نگه داریم", "با چند نفر جداگانه مشورت کنیم", "رویداد را به زمان دیگری منتقل کنیم"],
      note: "به جای برنامهٔ از پیش قطعی، بر اساس اتفاقاتی که می‌افتند تصمیم می‌گیریم.",
    },
    {
      text: "Splitting the material into weekly tasks <b>took the edge off</b> my anxiety.",
      answer: "از شدت اضطرابم کم کرد",
      distractors: ["باعث شد علت اضطرابم را بفهمم", "اضطرابم را به دیگران منتقل کرد", "اضطرابم را پنهان کرد"],
      note: "Take the edge off یعنی شدت حس یا حالت ناخوشایند را کمتر کردن.",
    },
    {
      text: "The editor <b>drew the line at</b> inventing quotes, even under pressure to finish.",
      answer: "برای ساختن نقل‌قول حد گذاشت و زیر بار آن نرفت",
      distractors: ["نقل‌قول‌ها را با خط مشخص کرد", "از ساختن نقل‌قول به‌عنوان راه‌حل دفاع کرد", "نقل‌قول‌های ساختگی را بعداً اصلاح کرد"],
      note: "Draw the line at یعنی کاری را بیرون از مرز قابل‌قبول دانستن و حاضر نشدن به انجامش.",
    },
  ];

  const words = [
    ["habit", "عادت"],
    ["clue", "سرنخ معما"],
    ["relief", "آسودگی پس از نگرانی"],
    ["subtle", "ظریف و به‌سختی قابل‌تشخیص"],
    ["coherent", "منسجم و دارای پیوند منطقی"],
    ["impugn", "اعتبار یا صداقت چیزی را زیر سؤال بردن"],
    ["descry", "چیزی را، به‌ویژه از دور، به‌سختی تشخیص دادن"],
    ["equivocal", "دوپهلو و قابل تفسیر به چند شکل"],
  ];

  const daily = [
    ["nuance", "noun", "تفاوت یا ظرافت معنایی کوچک", "Her translation preserved the nuance of the original joke."],
    ["impugn", "verb", "اعتبار یا صداقت چیزی را زیر سؤال بردن", "They questioned the decision without impugning her motives."],
    ["descry", "verb", "دیدن یا تشخیص دادن چیزی از دور", "Through the fog, we could just descry the outline of a ship."],
    ["invective", "noun", "ناسزاگویی و حملهٔ تند کلامی", "The debate soon gave way to personal invective."],
    ["perfunctory", "adjective", "سرسری و از سر رفع تکلیف", "He gave the report a perfunctory glance before signing it."],
    ["discrepancy", "noun", "اختلاف یا ناسازگاری میان دو داده یا روایت", "The audit revealed a discrepancy between the two reports."],
    ["tenuous", "adjective", "ضعیف و کم‌پشتوانه", "The article draws a tenuous link between the two events."],
    ["mitigate", "verb", "کاستن از شدت اثر یا آسیب", "A backup supply can mitigate the effects of a power cut."],
    ["laconic", "adjective", "مختصر و کم‌حرف", "Her laconic reply was simply, 'Try again tomorrow.'"],
    ["equivocal", "adjective", "دوپهلو یا قابل چند برداشت", "His equivocal reply left us unsure whether he agreed."],
    ["bolster", "verb", "تقویت یا پشتیبانی کردن", "The latest results bolster the case for changing the design."],
    ["ubiquitous", "adjective", "همه‌جا حاضر یا بسیار رایج", "QR codes are now ubiquitous in cafés."],
    ["pragmatic", "adjective", "عمل‌گرا و متناسب با شرایط واقعی", "They chose a pragmatic solution that the team could maintain."],
    ["rebuff", "verb", "به‌تندی یا قاطعانه رد کردن", "The committee rebuffed the request for a further delay."],
    ["corroborate", "verb", "با شواهد مستقل تأیید کردن", "Two witnesses corroborated her account."],
    ["ostensible", "adjective", "ظاهری یا آنچه به‌عنوان دلیل اعلام می‌شود", "The ostensible reason for the visit was to inspect the new equipment."],
  ];

  let round = 0;
  let points = 0;
  let idiomSet = shuffledIdioms();
  let selected = -1;
  let bank = shuffledLetters(words[0][0]);
  let built = [];
  let letterState = "";

  function shuffledIdioms() {
    return Lab.shuffle(idioms).map(item => ({ ...item, options: Lab.shuffle([item.answer, ...item.distractors]) }));
  }

  function shuffledLetters(word) {
    const letters = Lab.shuffle([...word]);
    if (letters.join("") === word) letters.push(letters.shift());
    return letters;
  }

  function view(markup, focus = true) {
    panel.innerHTML = markup;
    if (focus) Lab.focusHeading(panel);
  }

  function gameHeader(title, size) {
    return `<div class="test-meta"><span>مرحلهٔ ${n(round + 1)} از ${n(size)}</span><span data-score>امتیاز ${n(points)}</span></div>
      <progress class="meter" aria-label="پیشرفت بازی" max="${size}" value="${round}"></progress><h2>${title}</h2>`;
  }

  function idiom(focus = true) {
    const item = idiomSet[round];
    const answered = selected !== -1;
    const correct = item.options[selected] === item.answer;
    view(`${gameHeader("معنای عبارت پررنگ چیست؟", idioms.length)}
      <p class="prompt" lang="en" dir="ltr">${item.text}</p>
      <div class="answers">${item.options.map((option, index) => {
        let feedback = "";
        if (answered && option === item.answer) feedback = "right";
        if (answered && index === selected && !correct) feedback = "wrong";
        return `<button class="game-choice ${feedback}" data-action="guess" data-index="${index}" type="button" ${answered ? "disabled" : ""}>${option}</button>`;
      }).join("")}</div>
      <div class="feedback" aria-live="polite">${answered ? `<strong class="${correct ? "good-text" : "bad-text"}">${correct ? "درست!" : "پاسخ درست: " + item.answer}</strong> <span>${item.note}</span>` : ""}</div>
      ${answered ? `<div class="actions"><button type="button" class="button primary" data-action="idiom-next">${round + 1 === idioms.length ? "دیدن نتیجه" : "معمای بعدی"} <span aria-hidden="true">←</span></button></div>` : ""}`, focus);
    if (answered) {
      const feedback = panel.querySelector(".feedback");
      feedback.tabIndex = -1;
      feedback.focus();
    }
  }

  function renderTiles() {
    const word = words[round][0];
    const locked = ["right", "revealed"].includes(letterState);
    const slots = document.querySelector("#slots");
    const keys = document.querySelector("#keys");
    const assembled = built.map(index => bank[index]).join("");
    slots.innerHTML = [...word].map((letter, index) => {
      const value = letterState === "revealed" ? letter : bank[built[index]];
      return `<button class="tile slot" type="button" data-action="remove-letter" data-index="${index}" aria-label="${value ? "برداشتن " + value : "جای خالی " + n(index + 1)}" ${locked || !value ? "disabled" : ""}>${value || ""}</button>`;
    }).join("");
    keys.innerHTML = bank.map((letter, index) =>
      `<button class="tile" type="button" lang="en" data-action="letter" data-index="${index}" ${locked || built.includes(index) ? "disabled" : ""}>${letter}</button>`
    ).join("");
    panel.querySelector("#check-word").disabled = locked || built.length !== word.length;
    panel.querySelector("#reveal-word").hidden = locked;
    panel.querySelector("#check-word").hidden = locked;
    panel.querySelector("#next-word").hidden = !locked;
    panel.querySelector("#assembled").textContent = assembled;
    panel.querySelector("[data-score]").textContent = "امتیاز " + n(points);
    panel.querySelector(".feedback").innerHTML = {
      "": "",
      wrong: '<strong class="bad-text">هنوز درست نیست.</strong> برای جابه‌جایی، روی حرف چیده‌شده بزن.',
      right: `<strong class="good-text">درست چیدی!</strong> <bdi lang="en">${word}</bdi>`,
      revealed: `پاسخ <bdi lang="en">${word}</bdi>`,
    }[letterState];
  }

  function letters(focus = true) {
    view(`${gameHeader("واژه را بساز", words.length)}
      <p><strong>سرنخ:</strong> ${words[round][1]}</p>
      <p class="muted subtle">حروف را به ترتیب انتخاب کن. برای برداشتن حرف، روی جای آن بزن.</p>
      <div id="slots" class="tiles" role="group" aria-label="ترتیب حروف انتخابی" dir="ltr"></div>
      <div id="keys" class="tiles" role="group" aria-label="حروف موجود" dir="ltr"></div>
      <p id="assembled" class="sr-only" aria-live="polite" lang="en"></p>
      <div class="feedback" aria-live="polite"></div>
      <div class="actions">
        <button id="check-word" class="button primary" type="button" data-action="check">بررسی واژه</button>
        <button id="reveal-word" class="button quiet" type="button" data-action="reveal-word">دیدن پاسخ</button>
        <button id="next-word" class="button primary" type="button" data-action="letters-next">${round + 1 === words.length ? "دیدن نتیجه" : "واژهٔ بعد"} <span aria-hidden="true">←</span></button>
      </div>`, focus);
    renderTiles();
  }

  const today = new Date();
  const day = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate()) / 86400000;
  let cardOffset = 0;
  let speaking = null;
  let shown = false;

  function flash(focus = true) {
    const [word, type, meaning, example] = daily[(day + cardOffset) % daily.length];
    const voice = "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
    view(`<h2>${cardOffset ? "کارت‌های واژگان" : "واژهٔ امروز"}</h2>
      <p class="muted">از جمله سرنخ بگیر و معنی واژه را حدس بزن.</p>
      <div class="flash">
        <h3 lang="en" dir="ltr">${word}</h3>
        <p class="muted subtle" lang="en" dir="ltr">${type}</p>
        <p lang="en" dir="ltr">${example}</p>
        <div id="meaning" ${shown ? "" : "hidden"}><strong>${meaning}</strong></div>
      </div>
      <div class="actions">
        <button class="button primary" type="button" data-action="meaning" aria-controls="meaning" aria-expanded="${shown}">${shown ? "پنهان کردن معنی" : "دیدن معنی"}</button>
        ${voice ? '<button class="button quiet" type="button" data-action="speak">شنیدن واژه</button>' : ""}
        <button class="button quiet push" type="button" data-action="another">کارت بعدی <span aria-hidden="true">←</span></button>
      </div>
      <div id="voice-status" class="feedback" role="status"></div>`, focus);
  }

  function gameResult(size) {
    const key = "best-" + active;
    const saved = Lab.read(key);
    const best = Math.max(Number.isInteger(saved) ? saved : 0, points);
    const stored = Lab.write(key, best);
    view(`<div class="result-head">
      <div class="result-code" aria-hidden="true" dir="ltr">${n(points)}/${n(size)}</div>
      <div><h2>این دور تمام شد</h2><p class="muted">${n(points)} امتیاز از ${n(size)}${stored ? ` · رکورد این مرورگر ${n(best)}` : ""}</p></div>
      </div><div class="actions"><button class="button primary" type="button" data-action="retry">بازی دوباره</button></div>`);
  }

  const actions = {
    guess: index => {
      if (selected !== -1) return;
      selected = index;
      const item = idiomSet[round];
      if (item.options[index] === item.answer) points++;
      idiom(false);
    },
    "idiom-next": () => {
      round++;
      selected = -1;
      if (round === idioms.length) gameResult(idioms.length);
      else idiom();
    },
    letter: index => {
      built.push(index);
      letterState = "";
      renderTiles();
      (panel.querySelector("#keys button:enabled") || panel.querySelector("#check-word")).focus();
    },
    "remove-letter": index => {
      if (index >= built.length) return;
      const key = built.splice(index, 1)[0];
      letterState = "";
      renderTiles();
      panel.querySelector(`#keys [data-index="${key}"]`).focus();
    },
    check: () => {
      const right = built.map(index => bank[index]).join("") === words[round][0];
      letterState = right ? "right" : "wrong";
      if (right) points++;
      renderTiles();
      if (right) panel.querySelector("#next-word").focus();
    },
    "reveal-word": () => {
      letterState = "revealed";
      renderTiles();
      panel.querySelector("#next-word").focus();
    },
    "letters-next": () => {
      round++;
      if (round === words.length) {
        gameResult(words.length);
        return;
      }
      bank = shuffledLetters(words[round][0]);
      built = [];
      letterState = "";
      letters();
    },
    meaning: (_index, button) => {
      shown = !shown;
      panel.querySelector("#meaning").hidden = !shown;
      button.setAttribute("aria-expanded", String(shown));
      button.textContent = shown ? "پنهان کردن معنی" : "دیدن معنی";
    },
    speak: () => {
      const status = panel.querySelector("#voice-status");
      status.textContent = "";
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(panel.querySelector(".flash h3").textContent);
      utterance.lang = "en-US";
      utterance.rate = 0.9;
      utterance.onerror = () => {
        if (speaking !== utterance) return;
        status.textContent = "تلفظ صوتی روی این مرورگر یا دستگاه در دسترس نیست.";
        speaking = null;
      };
      utterance.onend = () => { if (speaking === utterance) speaking = null; };
      speaking = utterance;
      window.speechSynthesis.speak(utterance);
    },
    another: () => {
      if (speaking) {
        speaking = null;
        window.speechSynthesis.cancel();
      }
      cardOffset = (cardOffset + 1) % daily.length;
      shown = false;
      flash();
    },
    retry: () => {
      round = 0;
      points = 0;
      selected = -1;
      if (active === "idiom") {
        idiomSet = shuffledIdioms();
        idiom();
      } else {
        built = [];
        letterState = "";
        bank = shuffledLetters(words[0][0]);
        letters();
      }
    },
  };

  panel.addEventListener("click", event => {
    const button = event.target.closest("button[data-action]");
    if (button && !button.disabled) actions[button.dataset.action](Number(button.dataset.index), button);
  });

  if (active === "daily") flash(false);
  else if (active === "letters") letters(false);
  else idiom(false);
})();
