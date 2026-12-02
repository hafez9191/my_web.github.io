"use strict";

const TestBank = (() => {
  const levels = ["A1", "A2", "B1", "B2", "C1", "C2"];
  const skills = { grammar: "گرامر", vocabulary: "واژگان", reading: "درک مطلب" };

  function item(skill, prompt, answer, distractors, explanation, passage = "") {
    return { skill, prompt, answer, distractors, explanation, passage };
  }

  const groups = [
    [
      item("grammar", "My sister ___ a student.", "is", ["am", "are", "be"],
        "فاعل My sister معادل she است و با فعل is می‌آید."),
      item("vocabulary", "If you are thirsty, you want something to ___.", "drink", ["read", "eat", "wear"],
        "Thirsty یعنی تشنه. کسی که تشنه است چیزی برای نوشیدن می‌خواهد."),
      item("reading", "What time does the library close on Saturday?", "At 2 p.m.", ["At noon", "At 9 a.m.", "At 6 p.m."],
        "در خط مربوط به شنبه، ساعت پایان ۲ بعدازظهر است.",
        "Library hours. Monday–Friday: 9 a.m.–6 p.m. Saturday: 10 a.m.–2 p.m. Sunday: closed."),
      item("grammar", "How many ___ are in your bag?", "books", ["book", "a book", "the book"],
        "بعد از how many اسم قابل‌شمارش به صورت جمع می‌آید."),
      item("vocabulary", "The opposite of 'early' is ___.", "late", ["fast", "slow", "soon"],
        "Early یعنی زود و late یعنی دیر."),
      item("reading", "Where are Leo's keys?", "On the kitchen table", ["At Anna's office", "In his bag", "By the front door"],
        "آنا در جملهٔ اول محل کلیدها را می‌گوید.",
        "Hi Leo, your keys are on the kitchen table. Please lock the front door when you leave. — Anna"),
    ],
    [
      item("grammar", "We ___ to the coast last summer.", "went", ["go", "are going", "will go"],
        "Last summer زمان گذشتهٔ مشخص است و went شکل گذشتهٔ go است."),
      item("vocabulary", "Can I ___ your umbrella? I'll give it back tomorrow.", "borrow", ["lend", "keep", "sell"],
        "Borrow یعنی قرض گرفتن. Lend یعنی قرض دادن."),
      item("reading", "How will Maya get to work today?", "By bus", ["By bike", "By car", "On foot"],
        "مایا معمولاً دوچرخه‌سواری می‌کند، اما امروز به خاطر باران با اتوبوس می‌رود.",
        "Maya usually cycles to work. It’s raining hard today, so she’ll take the bus. She needs to be at the office by nine."),
      item("grammar", "There isn't ___ milk left.", "much", ["many", "a few", "several"],
        "Milk در این جمله غیرقابل‌شمارش است. Much با اسم غیرقابل‌شمارش می‌آید."),
      item("vocabulary", "The shop will ___ at six, so let's go now.", "close", ["order", "arrive", "leave"],
        "Close در مورد فروشگاه یعنی تعطیل شدن. زمان محدود دلیل رفتن در همین لحظه است."),
      item("reading", "What should people bring to the class?", "A cup or bowl", ["A bag of rice", "A new recipe", "All the ingredients"],
        "مواد اولیه را کلاس آماده می‌کند و تنها چیزی که هنرجو می‌آورد یک فنجان یا کاسه است.",
        "Cooking class on Thursday at 5. We provide all the ingredients. You only need to bring a cup or a bowl."),
    ],
    [
      item("grammar", "I've lived here ___ 2021.", "since", ["for", "during", "until"],
        "Since نقطهٔ شروع را نشان می‌دهد. For با مدت زمان می‌آید."),
      item("vocabulary", "We decided to put off the picnic because of the storm. What does 'put off' mean here?", "Postpone", ["Cancel for good", "Prepare for", "Take part in"],
        "Put off یعنی به تعویق انداختن. ممکن است برنامه در زمان دیگری برگزار شود."),
      item("reading", "Why did Dana leave the course?", "The timing became difficult for her.", ["She found the lessons too easy.", "She disliked the instructor.", "The course became more expensive."],
        "ساعت کاری جدید باعث شد دانا نتواند در بیشتر کلاس‌ها حاضر شود.",
        "Dana enjoyed the first few lessons, especially the speaking practice. Then her shifts at work changed. She missed most of the evening classes and finally decided to leave the course."),
      item("grammar", "If I had more free time, I ___ a second language.", "would learn", ["will learn", "would have learned", "had learned"],
        "شرطی نوع دوم دربارهٔ وضعیت فرضی در حال یا آینده است. الگوی این جمله if + گذشتهٔ ساده و would + فعل ساده است."),
      item("vocabulary", "After a long delay, the package ___ arrived on Monday.", "eventually", ["currently", "rarely", "deliberately"],
        "Eventually یعنی سرانجام. عبارت after a long delay نشان می‌دهد رسیدن بعد از انتظار اتفاق افتاده است."),
      item("reading", "What happened after the first week?", "Some customers started returning with their own cups.", ["The café stopped offering the discount.", "The café sold fewer drinks overall.", "Every customer brought a reusable cup."],
        "در ابتدا تأثیر کمی دیده شد. سپس چند مشتری همیشگی لیوان خودشان را آوردند.",
        "The café began offering a small discount to anyone who brought a reusable cup. It made little difference in the first week. Later, several regular customers began bringing cups of their own."),
    ],
    [
      item("grammar", "By the time the technician arrived, we ___ the machine off.", "had already switched", ["already switch", "were already switched", "have already switched"],
        "عمل خاموش کردن پیش از رسیدن تکنسین کامل شده بود. Past perfect این تقدم را نشان می‌دهد."),
      item("vocabulary", "The report claims to explain the crisis, but it barely scratches the surface. What does the last part mean?", "It covers only the most obvious aspects.", ["It disagrees with all previous explanations.", "It makes the problem sound worse than it is.", "It offers a detailed explanation of the underlying causes."],
        "Scratch the surface یعنی در حد لایهٔ سطحی یک موضوع پیش رفتن و به جزئیات یا علت‌های اصلی نرسیدن."),
      item("reading", "Why does the author mention the bus timetable?", "To illustrate a practical reason for low participation", ["To show that the library chose the most convenient location", "To argue that the class appealed mainly to drivers", "To suggest that the timetable had already been revised"],
        "نمونهٔ اتوبوس نشان می‌دهد دسترسی دشوار می‌تواند علت استقبال کم باشد.",
        "The library expected more people to attend its evening classes. An early report blamed a lack of interest. However, the last bus to two nearby neighbourhoods leaves before the classes end."),
      item("grammar", "I'd rather you ___ this with anyone until we have the full story.", "didn't discuss", ["didn't to discuss", "won't discuss", "not to discuss"],
        "در الگوی would rather + فاعل دیگر، برای خواسته‌ای دربارهٔ حال یا آینده از شکل گذشته استفاده می‌کنیم."),
      item("vocabulary", "Early results were promising, but later trials failed to bear out the initial claim. What does 'bear out' mean?", "Confirm with evidence", ["Explain in detail", "Remove from circulation", "Make more widely known"],
        "Bear out به معنی تأیید کردن با شواهد است. آزمایش‌های بعدی از ادعای نخست پشتیبانی نکردند."),
      item("reading", "Which judgement best reflects the writer's view?", "The pilot is promising, though its long-term impact is unclear.", ["The pilot has already solved the city's transport problems.", "The pilot should end because participation declined.", "The pilot cannot be evaluated because no one participated."],
        "مشارکت اولیه دلگرم‌کننده است، ولی یک ماه داده برای پیش‌بینی رفتار در زمستان کافی نیست.",
        "More than two hundred commuters tried the new bike route in its first month. That is an encouraging start. Whether riders will keep using it through the winter is another matter."),
    ],
    [
      item("grammar", "Only after the lights went out ___ that someone had unplugged the router.", "did we realise", ["we did realise", "we have realised", "had we been realising"],
        "وقتی Only after در ابتدای جمله می‌آید، در جملهٔ اصلی وارونگی رخ می‌دهد. در گذشتهٔ ساده، did پیش از فاعل قرار می‌گیرد."),
      item("vocabulary", "Her apology struck the staff as perfunctory. What does 'perfunctory' imply?", "It seemed routine and showed little genuine care.", ["It seemed unusually detailed and heartfelt.", "It was deliberately directed at the wrong people.", "It came too late to be heard."],
        "Perfunctory دربارهٔ کاری است که برای رفع تکلیف و با توجه یا احساس اندک انجام می‌شود."),
      item("reading", "Why does the author call the measure 'crude'?", "It counts unlike things as if they were equivalent.", ["It relies on data that are impossible to verify.", "It can be applied only to small organisations.", "It uses a scale unfamiliar to most readers."],
        "صرف شمارش درخواست‌ها بین کار ساده و پیچیده تمایز نمی‌گذارد و مقایسه را مخدوش می‌کند.",
        "The dashboard rewards teams for the number of cases closed. As a measure of effort, it is crude: a one-line request and a dispute that takes three days both count as one case."),
      item("grammar", "Were the supplier ___ its terms, we would reopen negotiations.", "to change", ["changed", "would change", "having changed"],
        "ساختار رسمی Were + فاعل + to-infinitive معادل If the supplier were to change است."),
      item("vocabulary", "The statement purports to represent all residents. What does 'purports' suggest?", "It claims to do so, and the writer leaves the claim open to doubt.", ["It has been legally authorised to do so.", "It accidentally does so.", "It makes no attempt to do so."],
        "Purport یعنی مدعیِ چیزی بودن. انتخاب این فعل معمولاً فاصلهٔ نویسنده را از ادعا نشان می‌دهد."),
      item("reading", "What concern is implied about the headline figure?", "It may conceal unequal outcomes among different areas.", ["It overstates how many households were surveyed.", "It reflects only changes in the least populated areas.", "It was calculated before any changes took effect."],
        "بهبود میانگین با طولانی‌تر شدن انتظار در سه منطقه هم‌زمان بوده است.",
        "Average waiting times have fallen, the council reported. The news will be of limited comfort in three districts, however, where households are now waiting longer than they did last year."),
    ],
    [
      item("grammar", "So persuasive ___ that even his critics initially accepted the revised account.", "was his explanation", ["his explanation was", "did he explain it", "it was his explanation"],
        "در ساختار تأکیدی So + صفت در ابتدای جمله، فعل be پیش از فاعل قرار می‌گیرد."),
      item("vocabulary", "The witness gave an equivocal answer when asked whether she had authorised the change. What does 'equivocal' convey?", "The wording allowed more than one interpretation.", ["The wording was terse but decisive.", "The account was proven false by a later witness.", "The answer settled the issue without qualification."],
        "Equivocal یعنی دوپهلو یا قابل تفسیر به چند شکل. این واژه به‌خودی‌خود به معنی دروغ بودن نیست."),
      item("reading", "What assumption does the second sentence invite the reader to question?", "That a new route necessarily gives residents access to a useful service", ["That the authority accurately counted the new routes", "That residents are prepared to walk farther for a faster bus", "That the later buses attract fewer passengers"],
        "جملهٔ اول به افزایش مسیرها اشاره دارد. جملهٔ دوم نشان می‌دهد زمان‌بندی می‌تواند مسیر جدید را برای یک گروه بی‌فایده کند.",
        "The authority is right to say that the network now has more routes than before. Anyone finishing a shift at midnight may be less impressed to learn that every one of the new routes stops running at eleven."),
      item("grammar", "Had it not been for the appendix, the flaw ___ unnoticed; the main report gave no hint of it.", "might have gone", ["might go", "had to go", "will have gone"],
        "Had it not been for به شرط خلاف واقع در گذشته اشاره می‌کند. Might have gone پیامد احتمالیِ همان وضعیت فرضی را بیان می‌کند."),
      item("vocabulary", "The editorial stopped short of impugning her motives. What did it avoid doing?", "Casting doubt on the integrity of her intentions", ["Admitting that she had reasons for her decision", "Offering any public judgement of the outcome", "Attributing her decision to pressure from her colleagues"],
        "Impugn یعنی اعتبار، صداقت یا درستی چیزی را زیر سؤال بردن. در این جمله، چیزی که می‌توانست زیر سؤال برود انگیزهٔ اوست."),
      item("reading", "How does the reviewer limit the scope of the praise?", "By suggesting that the argument works within a framing that itself needs scrutiny", ["By claiming that the evidence is unsound even under the book's own assumptions", "By accepting the framing but disputing whether the book answers its question", "By implying that a different framing would leave the conclusion intact"],
        "منتقد پاسخ را در چارچوب پرسش تحسین می‌کند، اما ارزش یا درستیِ انتخاب همان پرسش را محل تردید می‌داند.",
        "The book is admirable on its own terms. But one leaves it wondering whether the question it answers so elegantly was the question worth asking in the first place."),
    ],
  ];

  const questions = groups.flatMap((group, rank) =>
    group.map((question, index) => ({ ...question, id: levels[rank] + "-" + (index + 1), rank }))
  );

  return { levels, skills, questions };
})();
