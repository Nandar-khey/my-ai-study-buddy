const form = document.getElementById("study-form");
const subjectSelect = document.getElementById("subject");
const topicInput = document.getElementById("topic");
const topicError = document.getElementById("topic-error");
const helpBtn = document.getElementById("help-btn");
const langEnBtn = document.getElementById("lang-en");
const langMyBtn = document.getElementById("lang-my");
const resultsEmpty = document.getElementById("results-empty");
const resultsLoading = document.getElementById("results-loading");
const resultsContent = document.getElementById("results-content");
const resultsSection = document.getElementById("results");

let currentLang = "my";
let lastResults = null;

const LANG_STORAGE_KEY = "buddy-bot-lang";

const uiText = {
  heroTitle: {
    en: "Buddy Bot",
    my: "ဘဒီဘော့ — သင်၏ ပျော်ရွှင်ဖွယ် လေ့လာရေးမိတ်ဆွေ",
  },
  heroDesc: {
    en: "Hey superstar! 🌟 Pick a subject, type your topic, and I'll cheer you on with fun study tips!",
    my: "ဟေး ကျောင်းသားကောင်းလေး! 🌟 ဘာသာရပ်ရွေးပြီး ခေါင်းစဉ်ထည့်ပါ — ပျော်ရွှင်ဖွယ် လေ့လာရေးအကြံပြုချက်တွေ ပေးမယ်!",
  },
  labelSubject: { en: "Subject", my: "ဘာသာရပ်" },
  labelTopic: { en: "Topic or title", my: "ခေါင်းစဉ်" },
  helpBtn: {
    en: "Let's go, Buddy Bot! 🚀",
    my: "ဘဒီဘော့၊ စလိုက်ကြရအောင်! 🚀",
  },
  miniQuizTitle: { en: "Mini Brain Quiz 🧠", my: "မီနီဉာဏ်စမ်းမေးခွန်း 🧠" },
  miniQuizIntro: {
    en: "Tap an answer — Buddy Bot will tell you if you got it right!",
    my: "အဖြေတစ်ခု နှိပ်ပါ — ဘဒီဘော့ မှန်မှား ပြောပြပေးမယ်!",
  },
  resultsTitle: {
    en: "Buddy Bot's Study Guide 📖",
    my: "ဘဒီဘော့၏ လေ့လာရေးလမ်းညွှန် 📖",
  },
  resultsEmpty: {
    en: "Ready to learn something awesome? Pick a topic and tap the button — Buddy Bot's got your back! 💪",
    my: "စိတ်ဝင်စားဖွယ် တစ်ခုခု လေ့လာဖို့ အဆင်သင့်ပြီလား? ခေါင်းစဉ်ရွေးပြီး ခလုတ်နှိပ်ပါ — ဘဒီဘော့ ကူညီပေးမယ်! 💪",
  },
  resultsLoading: {
    en: "Buddy Bot is cooking up something fun for you… 🍳✨",
    my: "ဘဒီဘော့ က ပျော်ရွှင်ဖွယ် အရာတစ်ခု ပြင်ဆင်နေပါတယ်… 🍳✨",
  },
};

const uiElements = {
  heroTitle: document.getElementById("hero-title"),
  heroDesc: document.getElementById("hero-desc"),
  labelSubject: document.getElementById("label-subject"),
  labelTopic: document.getElementById("label-topic"),
  helpBtn: document.getElementById("help-btn"),
  miniQuizTitle: document.getElementById("mini-quiz-heading"),
  miniQuizIntro: document.getElementById("mini-quiz-intro"),
  resultsTitle: document.getElementById("results-heading"),
  resultsEmpty: document.getElementById("results-empty-text"),
  resultsLoading: document.getElementById("results-loading-text"),
};

const pageTitles = {
  en: "Buddy Bot | Your Fun Study Buddy",
  my: "ဘဒီဘော့ — သင်၏ ပျော်ရွှင်ဖွယ် လေ့လာရေးမိတ်ဆွေ",
};

const sectionTitles = {
  explain: { en: "Buddy Bot Says", my: "ဘဒီဘော့ ပြောတာ" },
  tips: { en: "Fun Study Tips", my: "ပျော်ရွှင်ဖွယ် အကြံပြုချက်များ" },
  quiz: { en: "Quick Missions", my: "အမြန်တာဝန်များ" },
};

const topicErrors = {
  en: "Oops! Type a topic first 😊",
  my: "ခေါင်းစဉ် ထည့်သွင်းပေးပါ။",
};

const resultErrors = {
  en: "Something went wrong. Please refresh and try again.",
  my: "တစ်ခုခု မှားယွင်းနေပါသည်။ စာမျက်နှာကို ပြန်ဖွင့်ပြီး ထပ်စမ်းကြည့်ပါ။",
};

const subjects = {
  math: { en: "Math", my: "သင်္ချာ" },
  science: { en: "Science", my: "သိပ္ပံ" },
  english: { en: "English", my: "အင်္ဂလိပ်" },
  history: { en: "History", my: "သမိုင်း" },
  myanmar: { en: "Myanmar", my: "မြန်မာ" },
  other: { en: "Other", my: "အခြား" },
};

const subjectHints = {
  math: {
    en: "Numbers are like puzzles — take small steps and celebrate each win! 🧩",
    my: "ဂဏန်းတွေက ပဟေဠိလိုပဲ — အဆင့်သေးသေးလေး လုပ်ပြီး အောင်မြင်တိုင်း ပျော်ပါ! 🧩",
  },
  science: {
    en: "The world is your lab! Look for cool examples all around you. 🔬🌿",
    my: "ကမ္ဘာက မင်းရဲ့ ဓာတ်ခွဲခန်းပဲ! ပတ်ဝန်းကျင်မှာ စိတ်ဝင်စားဖွယ် ဥပမာတွေ ရှာကြည့်ပါ။ 🔬🌿",
  },
  english: {
    en: "Every new word is a superpower — read aloud and have fun with it! 📖✨",
    my: "စကားလုံးအသစ်တိုင်းက စွမ်းအားတစ်ခုပဲ — အသံထွက်ဖတ်ပြီး ပျော်ရွှင်စွာ လုပ်ကြည့်ပါ! 📖✨",
  },
  history: {
    en: "Time travel through stories — who, when, and what happened? So cool! ⏳🏛️",
    my: "ဇာတ်လမ်းတွေနဲ့ အချိန်ခရီးသွားကြည့်ပါ — ဘယ်သူ၊ ဘယ်တော့၊ ဘာဖြစ်ခဲ့လဲ? စိတ်ဝင်စားဖို့ကောင်းတယ်! ⏳🏛️",
  },
  myanmar: {
    en: "Our language is beautiful — read with your heart and enjoy every word! 🇲🇲💛",
    my: "မြန်မာစာက လှပတယ် — စိတ်ထဲမှာဖတ်ပြီး စာလုံးတိုင်းကို နှစ်သက်ပါ! 🇲🇲💛",
  },
  other: {
    en: "Learning anything new is an adventure — break it into fun bite-sized pieces! 🗺️😄",
    my: "ဘာမဆို အသစ်လေ့လာတာက စွန့်စားခန်းတစ်ခုပဲ — ပျော်ရွှင်ဖွယ် အပိုင်းသေးသေးလေးတွေ ခွဲလိုက်ပါ! 🗺️😄",
  },
};

function buildQuickMissions(topic) {
  return [
    {
      icon: "✏️",
      en: 'Write one sentence about "' + topic + '".',
      my: '"' + topic + '" အကြောင်း တစ်ကြောင်း ရေးပါ။',
    },
    {
      icon: "👄",
      en: 'Say "' + topic + '" out loud. Can you explain it in 30 seconds?',
      my: '"' + topic + '" ကို အသံထွက်ပြောပါ။ စက္ကန့် ၃၀ အတွင်း ရှင်းပြနိုင်မလား?',
    },
    {
      icon: "🔍",
      en: 'Find 1 real-life example of "' + topic + '" near you.',
      my: '"' + topic + '" ရဲ့ နေ့စဉ်ဘဝ ဥပမာ ၁ ခု ရှာပါ။',
    },
  ];
}

const quizFeedback = {
  correct: {
    en: "Correct! Great job! 🎉",
    my: "မှန်ပါတယ်! အရမ်းကောင်းတယ်! 🎉",
  },
  wrong: {
    en: "Not quite — try again! 💪",
    my: "မမှန်သေးပါ — ထပ်ကြိုးစားကြည့်ပါ! 💪",
  },
};

const miniQuizQuestions = [
  {
    en: "What number comes next? 2, 4, 6, ?",
    my: "နောက်တစ်ခုက ဘယ်နံပါတ်လဲ? ၂၊ ၄၊ ၆၊ ?",
    options: [
      { en: "7", my: "၇", correct: false },
      { en: "8", my: "၈", correct: true },
      { en: "9", my: "၉", correct: false },
      { en: "10", my: "၁၀", correct: false },
    ],
  },
  {
    en: "Which one is NOT a fruit?",
    my: "ဘယ်ဟာက အသီး မဟုတ်လဲ?",
    options: [
      { en: "Apple", my: "ပန်းသီး", correct: false },
      { en: "Banana", my: "ငှက်ပျောသီး", correct: false },
      { en: "Carrot", my: "မုန်လာဥ", correct: true },
      { en: "Grape", my: "စပျစ်သီး", correct: false },
    ],
  },
  {
    en: "You have 3 books and get 2 more. How many in total?",
    my: "စာအုပ် ၃ အုပ် ရှိပြီး နောက်ထပ် ၂ အုပ် ရတယ်။ စုစုပေါင်း ဘယ်လောက်လဲ?",
    options: [
      { en: "4", my: "၄", correct: false },
      { en: "5", my: "၅", correct: true },
      { en: "6", my: "၆", correct: false },
      { en: "7", my: "၇", correct: false },
    ],
  },
];

function buildPreviewResponse(subject, topic) {
  const hint = subjectHints[subject] || subjectHints.other;

  return {
    explanation: {
      en:
        'Hey there, superstar! 🌟 Buddy Bot here — let\'s explore "' +
        topic +
        '" together! ' +
        hint.en +
        " You're doing amazing!",
      my:
        'ဟေး ကျောင်းသားကောင်းလေး! 🌟 ဘဒီဘော့ ပါ — "' +
        topic +
        '" ကို အတူလေ့လာကြရအောင်! ' +
        hint.my +
        " မင်းအရမ်းကောင်းနေပြီ!",
    },
    tips: [
      {
        icon: "✏️",
        en: 'Write a one-line summary of "' + topic + '" — your words, your style! You\'ve got this! 💪',
        my: '"' + topic + '" ကို မင်းစကားလုံးတွေနဲ့ တစ်ကြောင်း အတိုချုပ်ရေးကြည့်ပါ — မင်းလုပ်နိုင်ပါတယ်! 💪',
      },
      {
        icon: "👫",
        en: "Grab a study buddy! Teach each other — explaining = super learning! 🎉",
        my: "သူငယ်ချင်းနဲ့ အတူလေ့လာပါ! တစ်ယောက်ကို တစ်ယောက် သင်ပေးပါ — ရှင်းပြတာက အကောင်းဆုံး လေ့လာမှုပဲ! 🎉",
      },
      {
        icon: "⏱️",
        en: "25 minutes of focus, then a 5-minute dance break! 🕺💃 Repeat and smile!",
        my: "မိနစ် ၂၅ အာရုံစိုက်၊ ပြီးရင် မိနစ် ၅ အကအနားယူ! 🕺💃 ထပ်လုပ်ပြီး ပြုံးပါ!",
      },
    ],
    quickMissions: buildQuickMissions(topic),
    cheer: {
      en: 'You\'re a rockstar student! 🌟 Buddy Bot believes in you — go ace "' + topic + '"! 🎉🏆',
      my: 'မင်းက ကျောင်းသားကောင်းလေးပဲ! 🌟 ဘဒီဘော့ မင်းကို ယုံကြည်တယ် — "' + topic + '" ကို အောင်မြင်အောင် လုပ်ကြည့်ပါ! 🎉🏆',
    },
  };
}

function applyStaticLanguage() {
  Object.keys(uiElements).forEach(function (key) {
    const el = uiElements[key];
    const copy = uiText[key];
    if (el && copy) {
      el.textContent = t(copy.en, copy.my);
    }
  });
}

function updateSubjectOptions() {
  if (!subjectSelect) {
    return;
  }

  const selected = subjectSelect.value;
  Array.from(subjectSelect.options).forEach(function (option) {
    const label = subjects[option.value];
    if (label) {
      option.textContent = label[currentLang];
    }
  });
  subjectSelect.value = selected;
}

function updateLangButtons() {
  if (langEnBtn) {
    langEnBtn.classList.toggle("is-active", currentLang === "en");
    langEnBtn.setAttribute("aria-pressed", currentLang === "en" ? "true" : "false");
  }

  if (langMyBtn) {
    langMyBtn.classList.toggle("is-active", currentLang === "my");
    langMyBtn.setAttribute("aria-pressed", currentLang === "my" ? "true" : "false");
  }
}

function setLanguage(lang) {
  currentLang = lang === "my" ? "my" : "en";
  document.documentElement.lang = currentLang;
  document.documentElement.dataset.lang = currentLang;
  document.title = pageTitles[currentLang];

  try {
    localStorage.setItem(LANG_STORAGE_KEY, currentLang);
  } catch (error) {
    // Ignore storage errors in restricted environments.
  }

  applyStaticLanguage();
  updateLangButtons();
  updateSubjectOptions();

  if (topicInput) {
    const placeholder =
      topicInput.dataset[currentLang === "en" ? "placeholderEn" : "placeholderMy"] ||
      topicInput.dataset.placeholderEn;
    topicInput.placeholder = placeholder;
  }

  if (topicError && !topicError.hidden) {
    showTopicError(true);
  }

  rerenderMiniQuiz();

  if (lastResults) {
    renderResults(lastResults.subject, lastResults.topic, lastResults.response);
  }
}

function getMiniQuizState() {
  const state = [];

  document.querySelectorAll(".mini-quiz-item").forEach(function (item, questionIndex) {
    const wrongOptionIndexes = [];

    item.querySelectorAll(".mini-quiz-option").forEach(function (optionBtn, optionIndex) {
      if (optionBtn.classList.contains("is-wrong")) {
        wrongOptionIndexes.push(optionIndex);
      }
    });

    const feedbackEl = item.querySelector(".mini-quiz-feedback");

    state.push({
      answered: item.dataset.answered === "true",
      wrongOptionIndexes: wrongOptionIndexes,
      feedbackVisible: feedbackEl ? !feedbackEl.hidden : false,
      feedbackCorrect: item.dataset.answered === "true",
    });
  });

  return state;
}

function restoreMiniQuizState(state) {
  if (!state.length) {
    return;
  }

  document.querySelectorAll(".mini-quiz-item").forEach(function (item, questionIndex) {
    const saved = state[questionIndex];
    if (!saved) {
      return;
    }

    if (saved.answered) {
      item.dataset.answered = "true";
      item.querySelectorAll(".mini-quiz-option").forEach(function (optionBtn) {
        optionBtn.disabled = true;
        if (optionBtn.dataset.correct === "true") {
          optionBtn.classList.add("is-correct");
        }
      });
    } else {
      saved.wrongOptionIndexes.forEach(function (optionIndex) {
        const wrongBtn = item.querySelectorAll(".mini-quiz-option")[optionIndex];
        if (wrongBtn) {
          wrongBtn.disabled = true;
          wrongBtn.classList.add("is-wrong");
        }
      });
    }

    if (saved.feedbackVisible) {
      const message = saved.feedbackCorrect ? quizFeedback.correct : quizFeedback.wrong;
      const feedbackEl = item.querySelector(".mini-quiz-feedback");
      feedbackEl.hidden = false;
      feedbackEl.className =
        "mini-quiz-feedback " +
        (saved.feedbackCorrect ? "mini-quiz-feedback--correct" : "mini-quiz-feedback--wrong");
      feedbackEl.textContent = t(message.en, message.my);
    }
  });
}

function rerenderMiniQuiz() {
  const container = document.getElementById("mini-quiz-questions");
  if (!container) {
    return;
  }

  const savedState = getMiniQuizState();
  renderMiniQuiz();
  restoreMiniQuizState(savedState);
}

function refreshMiniQuizDisplay() {
  rerenderMiniQuiz();
}

function loadSavedLanguage() {
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === "en" || saved === "my") {
      return saved;
    }
  } catch (error) {
    // Ignore storage errors in restricted environments.
  }
  return "my";
}

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function t(en, my) {
  return currentLang === "my" ? my : en;
}

function langBlock(en, my) {
  return '<p class="lang-text">' + escapeHtml(t(en, my)) + "</p>";
}

function langSpan(en, my) {
  return escapeHtml(t(en, my));
}

function sectionTitle(key) {
  const titles = sectionTitles[key];
  return langSpan(titles.en, titles.my);
}

function renderMiniQuiz() {
  const container = document.getElementById("mini-quiz-questions");
  if (!container) {
    return;
  }

  container.innerHTML = miniQuizQuestions
    .map(function (question, questionIndex) {
      const optionsHtml = question.options
        .map(function (option, optionIndex) {
          return (
            '<button type="button" class="mini-quiz-option" data-correct="' +
            (option.correct ? "true" : "false") +
            '" aria-label="Question ' +
            (questionIndex + 1) +
            ", option " +
            (optionIndex + 1) +
            '">' +
            escapeHtml(t(option.en, option.my)) +
            "</button>"
          );
        })
        .join("");

      return (
        '<article class="mini-quiz-item" data-question="' +
        questionIndex +
        '">' +
        '<div class="mini-quiz-question">' +
        '<span class="mini-quiz-num" aria-hidden="true">' +
        (questionIndex + 1) +
        "</span>" +
        '<div class="mini-quiz-question-text">' +
        langBlock(question.en, question.my) +
        "</div></div>" +
        '<div class="mini-quiz-options" role="group">' +
        optionsHtml +
        "</div>" +
        '<p class="mini-quiz-feedback" role="status" hidden></p>' +
        "</article>"
      );
    })
    .join("");
}

function handleMiniQuizClick(event) {
  const button = event.target.closest(".mini-quiz-option");
  if (!button || button.disabled) {
    return;
  }

  const questionEl = button.closest(".mini-quiz-item");
  if (!questionEl || questionEl.dataset.answered === "true") {
    return;
  }

  const isCorrect = button.dataset.correct === "true";
  const feedbackEl = questionEl.querySelector(".mini-quiz-feedback");

  if (isCorrect) {
    questionEl.dataset.answered = "true";
    questionEl.querySelectorAll(".mini-quiz-option").forEach(function (optionBtn) {
      optionBtn.disabled = true;
      if (optionBtn.dataset.correct === "true") {
        optionBtn.classList.add("is-correct");
      }
    });
    feedbackEl.hidden = false;
    feedbackEl.className = "mini-quiz-feedback mini-quiz-feedback--correct";
    feedbackEl.textContent = t(quizFeedback.correct.en, quizFeedback.correct.my);
    return;
  }

  button.disabled = true;
  button.classList.add("is-wrong");
  feedbackEl.hidden = false;
  feedbackEl.className = "mini-quiz-feedback mini-quiz-feedback--wrong";
  feedbackEl.textContent = t(quizFeedback.wrong.en, quizFeedback.wrong.my);
}

function bindMiniQuiz() {
  const container = document.getElementById("mini-quiz-questions");
  if (!container || container.dataset.bound === "true") {
    return;
  }

  container.dataset.bound = "true";
  container.addEventListener("click", handleMiniQuizClick);
}

function showTopicError(show) {
  if (show) {
    topicError.textContent = t(topicErrors.en, topicErrors.my);
    topicError.hidden = false;
    topicInput.setAttribute("aria-invalid", "true");
  } else {
    topicError.hidden = true;
    topicError.textContent = "";
    topicInput.removeAttribute("aria-invalid");
  }
}

function setResultsState(state) {
  resultsEmpty.classList.toggle("is-visible", state === "empty");
  resultsLoading.classList.toggle("is-visible", state === "loading");
  resultsContent.classList.toggle("is-visible", state === "content");
}

function renderQuickMission(mission, index) {
  return (
    '<article class="tip-card mission-simple">' +
    '<span class="tip-card__icon" aria-hidden="true">' +
    escapeHtml(String(index + 1) + ". " + mission.icon) +
    "</span>" +
    '<div class="tip-card__body">' +
    langBlock(mission.en, mission.my) +
    "</div></article>"
  );
}

function renderResults(subject, topic, response) {
  const subjectLabel = subjects[subject] || subjects.other;

  const tipCards = response.tips
    .map(function (tip) {
      return (
        '<article class="tip-card">' +
        '<span class="tip-card__icon" aria-hidden="true">' +
        escapeHtml(tip.icon) +
        "</span>" +
        '<div class="tip-card__body">' +
        langBlock(tip.en, tip.my) +
        "</div></article>"
      );
    })
    .join("");

  const missionCards = response.quickMissions
    .map(function (mission, index) {
      return renderQuickMission(mission, index);
    })
    .join("");

  resultsContent.dataset.subject = subject;
  resultsContent.dataset.topic = topic;
  resultsContent.innerHTML =
    '<header class="result-header">' +
    '<span class="subject-badge">' +
    langSpan(subjectLabel.en, subjectLabel.my) +
    "</span>" +
    '<h3 class="result-topic">' +
    escapeHtml(topic) +
    "</h3>" +
    "</header>" +
    '<section class="result-section result-section--explain">' +
    '<h4 class="section-title"><span aria-hidden="true">🤖💡</span> ' +
    sectionTitle("explain") +
    "</h4>" +
    '<div class="section-body">' +
    langBlock(response.explanation.en, response.explanation.my) +
    "</div></section>" +
    '<section class="result-section result-section--tips">' +
    '<h4 class="section-title"><span aria-hidden="true">🎯🌈</span> ' +
    sectionTitle("tips") +
    "</h4>" +
    '<div class="tip-cards">' +
    tipCards +
    "</div></section>" +
    '<section class="result-section result-section--quiz">' +
    '<h4 class="section-title"><span aria-hidden="true">🧠🎮</span> ' +
    sectionTitle("quiz") +
    "</h4>" +
    '<p class="mission-intro">' +
    langBlock(
      "Try these 3 quick tasks right now!",
      "ဒီ အမြန်တာဝန် ၃ ခုကို အခုပဲ လုပ်ကြည့်ပါ!"
    ) +
    "</p>" +
    '<div class="tip-cards">' +
    missionCards +
    "</div></section>" +
    '<footer class="result-cheer">' +
    langBlock(response.cheer.en, response.cheer.my) +
    "</footer>";

  lastResults = { subject: subject, topic: topic, response: response };
  setResultsState("content");
}

function showResultsError(message) {
  const errorText =
    currentLang === "my"
      ? resultErrors.my + " (" + message + ")"
      : resultErrors.en + " (" + message + ")";
  resultsContent.innerHTML =
    '<p class="field-error">' + escapeHtml(errorText) + "</p>";
  lastResults = null;
  setResultsState("content");
}

if (!form || !topicInput || !subjectSelect || !resultsContent) {
  console.error("Buddy Bot: required page elements are missing.");
} else {
  bindMiniQuiz();
  setLanguage(loadSavedLanguage());

  if (langEnBtn) {
    langEnBtn.addEventListener("click", function () {
      setLanguage("en");
    });
  }

  if (langMyBtn) {
    langMyBtn.addEventListener("click", function () {
      setLanguage("my");
    });
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const subject = subjectSelect.value;
    const topic = topicInput.value.trim();

    if (!topic) {
      showTopicError(true);
      topicInput.focus();
      return;
    }

    showTopicError(false);
    helpBtn.disabled = true;
    setResultsState("loading");

    window.setTimeout(function () {
      try {
        const response = buildPreviewResponse(subject, topic);
        renderResults(subject, topic, response);
        resultsSection.scrollIntoView({ behavior: "smooth", block: "nearest" });
      } catch (error) {
        console.error(error);
        showResultsError(error.message);
      } finally {
        helpBtn.disabled = false;
      }
    }, 300);
  });

  topicInput.addEventListener("input", function () {
    if (topicInput.value.trim()) {
      showTopicError(false);
    }
  });
}
