const letters = [
  { letter: "А", lower: "а", word: "Акула",        acc: "акулу",        emoji: "🦈", color: "#dff0ff" },
  { letter: "Б", lower: "б", word: "Бегемот",      acc: "бегемота",     emoji: "🦛", color: "#f0e0ff" },
  { letter: "В", lower: "в", word: "Волк",         acc: "волка",        emoji: "🐺", color: "#e8e8f8" },
  { letter: "Г", lower: "г", word: "Горилла",      acc: "гориллу",      emoji: "🦍", color: "#e8e0d8" },
  { letter: "Д", lower: "д", word: "Дельфин",      acc: "дельфина",     emoji: "🐬", color: "#d8f0ff" },
  { letter: "Е", lower: "е", word: "Енот",         acc: "енота",        emoji: "🦝", color: "#efe4ff" },
  { letter: "Ё", lower: "ё", word: "Ёжик",         acc: "ёжика",        emoji: "🦔", color: "#ffe7cb" },
  { letter: "Ж", lower: "ж", word: "Жираф",        acc: "жирафа",       emoji: "🦒", color: "#fff3cc" },
  { letter: "З", lower: "з", word: "Зебра",        acc: "зебру",        emoji: "🦓", color: "#e2f0ff" },
  { letter: "И", lower: "и", word: "Индюк",        acc: "индюка",       emoji: "🦃", color: "#f0e0ff" },
  { letter: "Й", lower: "й", word: "Йогурт",       acc: "йогурт",       emoji: "🥛", color: "#e7fff2", noPicture: true },
  { letter: "К", lower: "к", word: "Кот",          acc: "кота",         emoji: "🐱", color: "#ffe3db" },
  { letter: "Л", lower: "л", word: "Лиса",         acc: "лису",         emoji: "🦊", color: "#fff0cc" },
  { letter: "М", lower: "м", word: "Медведь",      acc: "медведя",      emoji: "🐻", color: "#ffe8d8" },
  { letter: "Н", lower: "н", word: "Носорог",      acc: "носорога",     emoji: "🦏", color: "#e8f0e8" },
  { letter: "О", lower: "о", word: "Обезьяна",     acc: "обезьяну",     emoji: "🐒", color: "#fff8e8" },
  { letter: "П", lower: "п", word: "Пингвин",      acc: "пингвина",     emoji: "🐧", color: "#e0f0ff" },
  { letter: "Р", lower: "р", word: "Рак",          acc: "рака",         emoji: "🦞", color: "#ffd8d8" },
  { letter: "С", lower: "с", word: "Слон",         acc: "слона",        emoji: "🐘", color: "#e8e8f0" },
  { letter: "Т", lower: "т", word: "Тигр",         acc: "тигра",        emoji: "🐯", color: "#fff0d8" },
  { letter: "У", lower: "у", word: "Утка",         acc: "утку",         emoji: "🦆", color: "#e4fff0" },
  { letter: "Ф", lower: "ф", word: "Фламинго",     acc: "фламинго",     emoji: "🦩", color: "#ffe0f0" },
  { letter: "Х", lower: "х", word: "Хомяк",        acc: "хомяка",       emoji: "🐹", color: "#fff0d5" },
  { letter: "Ц", lower: "ц", word: "Цыплёнок",     acc: "цыплёнка",     emoji: "🐤", color: "#fff7cc" },
  { letter: "Ч", lower: "ч", word: "Черепаха",     acc: "черепаху",     emoji: "🐢", color: "#d8f0d8" },
  { letter: "Ш", lower: "ш", word: "Шмель",        acc: "шмеля",        emoji: "🐝", color: "#fff8d0" },
  { letter: "Щ", lower: "щ", word: "Щенок",        acc: "щенка",        emoji: "🐶", color: "#e2ffea" },
  { letter: "Ъ", lower: "ъ", word: "Твёрдый знак", acc: "твёрдый знак", emoji: "🔷", color: "#eef1ff", noPicture: true },
  { letter: "Ы", lower: "ы", word: "Мышь",         acc: "мышь",         emoji: "🐭", color: "#fce4ff" },
  { letter: "Ь", lower: "ь", word: "Мягкий знак",  acc: "мягкий знак",  emoji: "🔹", color: "#e3f3ff", noPicture: true },
  { letter: "Э", lower: "э", word: "Эму",          acc: "эму",          emoji: "🦤", color: "#fff0e0" },
  { letter: "Ю", lower: "ю", word: "Юла",          acc: "юлу",          emoji: "🪀", color: "#e9ffe9", noPicture: true },
  { letter: "Я", lower: "я", word: "Ягуар",        acc: "ягуара",       emoji: "🐆", color: "#fff0da" },
];

// Животные для игры с картинками (независимо от алфавитного массива)
const pictureAnimals = [
  { word: "Акула",     acc: "акулу",     letter: "А", emoji: "🦈", color: "#d8f0ff" },
  { word: "Бабочка",   acc: "бабочку",   letter: "Б", emoji: "🦋", color: "#f0e0ff" },
  { word: "Бегемот",   acc: "бегемота",  letter: "Б", emoji: "🦛", color: "#ffe7cb" },
  { word: "Волк",      acc: "волка",     letter: "В", emoji: "🐺", color: "#e8e8f8" },
  { word: "Горилла",   acc: "гориллу",   letter: "Г", emoji: "🦍", color: "#e8e0d8" },
  { word: "Дельфин",   acc: "дельфина",  letter: "Д", emoji: "🐬", color: "#ccf0ff" },
  { word: "Енот",      acc: "енота",     letter: "Е", emoji: "🦝", color: "#efe4ff" },
  { word: "Ёжик",      acc: "ёжика",     letter: "Ё", emoji: "🦔", color: "#ffe7cb" },
  { word: "Жираф",     acc: "жирафа",    letter: "Ж", emoji: "🦒", color: "#fff3cc" },
  { word: "Зебра",     acc: "зебру",     letter: "З", emoji: "🦓", color: "#e2f0ff" },
  { word: "Змея",      acc: "змею",      letter: "З", emoji: "🐍", color: "#dffff0" },
  { word: "Кенгуру",   acc: "кенгуру",   letter: "К", emoji: "🦘", color: "#fff0d8" },
  { word: "Кот",       acc: "кота",      letter: "К", emoji: "🐱", color: "#ffe3db" },
  { word: "Корова",    acc: "корову",    letter: "К", emoji: "🐄", color: "#f0fff0" },
  { word: "Кролик",    acc: "кролика",   letter: "К", emoji: "🐰", color: "#ffeef5" },
  { word: "Лев",       acc: "льва",      letter: "Л", emoji: "🦁", color: "#fff3c0" },
  { word: "Лиса",      acc: "лису",      letter: "Л", emoji: "🦊", color: "#fff0cc" },
  { word: "Лошадь",    acc: "лошадь",    letter: "Л", emoji: "🐴", color: "#f0ece0" },
  { word: "Лягушка",   acc: "лягушку",   letter: "Л", emoji: "🐸", color: "#d8ffe0" },
  { word: "Медведь",   acc: "медведя",   letter: "М", emoji: "🐻", color: "#ffe8d8" },
  { word: "Мышь",      acc: "мышь",      letter: "М", emoji: "🐭", color: "#fce4ff" },
  { word: "Носорог",   acc: "носорога",  letter: "Н", emoji: "🦏", color: "#e8f0e8" },
  { word: "Обезьяна",  acc: "обезьяну",  letter: "О", emoji: "🐒", color: "#fff8e8" },
  { word: "Осьминог",  acc: "осьминога", letter: "О", emoji: "🐙", color: "#f5e0ff" },
  { word: "Пингвин",   acc: "пингвина",  letter: "П", emoji: "🐧", color: "#e0f0ff" },
  { word: "Попугай",   acc: "попугая",   letter: "П", emoji: "🦜", color: "#e0ffee" },
  { word: "Рак",       acc: "рака",      letter: "Р", emoji: "🦞", color: "#ffd8d8" },
  { word: "Слон",      acc: "слона",     letter: "С", emoji: "🐘", color: "#e8e8f0" },
  { word: "Собака",    acc: "собаку",    letter: "С", emoji: "🐕", color: "#fff0e0" },
  { word: "Тигр",      acc: "тигра",     letter: "Т", emoji: "🐯", color: "#fff0d8" },
  { word: "Тюлень",    acc: "тюленя",    letter: "Т", emoji: "🦭", color: "#d8efff" },
  { word: "Утка",      acc: "утку",      letter: "У", emoji: "🦆", color: "#e4fff0" },
  { word: "Фламинго",  acc: "фламинго",  letter: "Ф", emoji: "🦩", color: "#ffe0f0" },
  { word: "Хомяк",     acc: "хомяка",    letter: "Х", emoji: "🐹", color: "#fff0d5" },
  { word: "Цыплёнок",  acc: "цыплёнка",  letter: "Ц", emoji: "🐤", color: "#fff7cc" },
  { word: "Черепаха",  acc: "черепаху",  letter: "Ч", emoji: "🐢", color: "#d8f0d8" },
  { word: "Шмель",     acc: "шмеля",     letter: "Ш", emoji: "🐝", color: "#fff8d0" },
  { word: "Щенок",     acc: "щенка",     letter: "Щ", emoji: "🐶", color: "#e2ffea" },
  { word: "Эму",       acc: "эму",       letter: "Э", emoji: "🦤", color: "#fff0e0" },
  { word: "Ягуар",     acc: "ягуара",    letter: "Я", emoji: "🐆", color: "#fff0da" },
];

let pictureQueue = [];

function getNextPictureAnimal() {
  if (pictureQueue.length === 0) {
    pictureQueue = shuffle([...pictureAnimals]);
  }
  return pictureQueue.pop();
}

const cheerPhrases = [
  "Молодец! Так держать!",
  "Ура! Получилось!",
  "Отлично! Идём дальше!",
  "Супер! Туня радуется!",
];

const phraseAudio = {
  intro: "assets/audio/intro.mp3",
  chooseLetter: "assets/audio/choose-letter.mp3",
  repeatTry: "assets/audio/repeat-try.mp3",
  alphabetIntro: "assets/audio/alphabet-intro.mp3",
  "cheer-0": "assets/audio/cheer-0.mp3",
  "cheer-1": "assets/audio/cheer-1.mp3",
  "cheer-2": "assets/audio/cheer-2.mp3",
  "cheer-3": "assets/audio/cheer-3.mp3",
  speedChanged: "assets/audio/speed-changed.mp3",
  shuffled: "assets/audio/shuffled.mp3",
  resetOrder: "assets/audio/reset-order.mp3",
  resetProgress: "assets/audio/reset-progress.mp3",
  "page-1": "assets/audio/page-1.mp3",
  "page-2": "assets/audio/page-2.mp3",
  "page-3": "assets/audio/page-3.mp3",
  "page-4": "assets/audio/page-4.mp3",
  startPictureGame: "assets/audio/start-picture-game.mp3",
  startLetterGame: "assets/audio/start-letter-game.mp3",
  findPicture: "assets/audio/find-picture.mp3",
  correct: "assets/audio/correct.mp3",
  eto: "assets/audio/eto.mp3",
  plus: "assets/audio/plus.mp3",
  "skolko-budet": "assets/audio/skolko-budet.mp3",
  budet: "assets/audio/budet.mp3",
};

// DOM
const bubble = document.getElementById("speech-bubble");
const progressText = document.getElementById("progress-text");
const progressFill = document.getElementById("progress-fill");
const stars = document.getElementById("stars");
const lettersGrid = document.getElementById("letters-grid");
const wordsGrid = document.getElementById("words-grid");
const wordsFrame = document.getElementById("words-frame");
const inlineGame = document.getElementById("inline-game");
const gameTask = document.getElementById("game-task");
const gameOptions = document.getElementById("game-options");
const gameResult = document.getElementById("game-result");
const startButton = document.getElementById("start-button");
const alphabetButton = document.getElementById("alphabet-button");
const repeatButton = document.getElementById("repeat-button");
const shuffleButton = document.getElementById("shuffle-button");
const repeatGameButton = document.getElementById("repeat-game-button");
const stopGameButton = document.getElementById("stop-game-button");
const startPictureGameButton = document.getElementById("start-picture-game");
const startLetterGameButton = document.getElementById("start-letter-game");
const prevPageButton = document.getElementById("prev-page-button");
const nextPageButton = document.getElementById("next-page-button");
const pageIndicator = document.getElementById("page-indicator");
const resetOrderButton = document.getElementById("reset-order-button");
const speedButtons = [...document.querySelectorAll(".speed-button")];
const resetProgressButton = document.getElementById("reset-progress-button");
const progressNote = document.getElementById("progress-note");
const guideAvatar = document.getElementById("guide-avatar");
const gameGuideAvatar = document.getElementById("game-guide-avatar");
const guideText = document.getElementById("guide-text");
const gameGuideText = document.getElementById("game-guide-text");
const productCore = window.BukvikProductCore;
const appShell = document.querySelector(".app-shell");
const profileTitle = document.getElementById("profile-title");
const profileSummary = document.getElementById("profile-summary");
const rewardShelf = document.getElementById("reward-shelf");
const parentLoginButton = document.getElementById("parent-login-button");
const editProfileButton = document.getElementById("edit-profile-button");
const dailyPass = document.getElementById("daily-pass");
const adventureMap = document.getElementById("adventure-map");
const adventureStatus = document.getElementById("adventure-status");
const moduleScreen = document.getElementById("module-screen");
const closeModuleButton = document.getElementById("close-module-button");
const moduleStatusBadge = document.getElementById("module-status-badge");
const moduleEmoji = document.getElementById("module-emoji");
const moduleTitle = document.getElementById("module-title");
const moduleDescription = document.getElementById("module-description");
const moduleTarget = document.getElementById("module-target");
const moduleHelper = document.getElementById("module-helper");
const moduleStartButton = document.getElementById("module-start-button");
const moduleCompleteButton = document.getElementById("module-complete-button");
const lettersLesson = document.getElementById("letters-lesson");
const numbersLesson = document.getElementById("numbers-lesson");
const activityLesson = document.getElementById("activity-lesson");
const activityGuideText = document.getElementById("activity-guide-text");
const activityLabel = document.getElementById("activity-label");
const activityTitle = document.getElementById("activity-title");
const activityGrid = document.getElementById("activity-grid");
const activityResult = document.getElementById("activity-result");
const profileDialog = document.getElementById("profile-dialog");
const profileForm = document.getElementById("profile-form");
const closeProfileDialogButton = document.getElementById("close-profile-dialog");
const skipProfileButton = document.getElementById("skip-profile-button");
const childNameInput = document.getElementById("child-name-input");
const childAgeInput = document.getElementById("child-age-input");
const childInterestsInput = document.getElementById("child-interests-input");
const onboardingDialog = document.getElementById("onboarding-dialog");
const onboardingForm = document.getElementById("onboarding-form");
const googleLoginButton = document.getElementById("google-login-button");
const parentEmailInput = document.getElementById("parent-email-input");
const onboardingChildNameInput = document.getElementById("onboarding-child-name-input");
const onboardingChildAgeInput = document.getElementById("onboarding-child-age-input");
const learningGoalInput = document.getElementById("learning-goal-input");
const onboardingInterestsInput = document.getElementById("onboarding-interests-input");
const onboardingCompanionPicker = document.getElementById("onboarding-companion-picker");
const profileCompanionPicker = document.getElementById("profile-companion-picker");
const aiDialog = document.getElementById("ai-dialog");
const closeAiDialogButton = document.getElementById("close-ai-dialog");
const storyBuilder = document.getElementById("story-builder");
const generateStoryButton = document.getElementById("generate-story-button");
const repeatStoryButton = document.getElementById("repeat-story-button");
const storyOutput = document.getElementById("story-output");

// State
let learnedLetters = new Set();
let currentRound = null;
let gameMode = null; // null | 'pictures' | 'letters'
let lastPrompt = "Привет! Давай учить буквы!";
let lastQueueSrcs = [];
let currentAudio = null;
let currentPage = 0;
let visibleLetters = [...letters];
let speechRate = 1.0;
let speakTimer = null;
let speakingLocked = false;
let resizeTimer = null;
let currentStoryText = "";
let selectedCompanionId = "lion";
const storageKey = "bukvik-progress-v1";
const productStorageKey = "bukvik-product-v1";
const todayKey = new Date().toISOString().slice(0, 10);
const demoOpenModules = new Set(["letters", "syllables", "words", "numbers", "pictures", "animals"]);
let productState = loadProductState();

// iOS Safari: разблокировка аудио при первом касании
let audioUnlocked = false;
function unlockAudio() {
  if (audioUnlocked) return;
  audioUnlocked = true;
  const a = new Audio();
  a.play().catch(() => {});
}
document.addEventListener("touchstart", unlockAudio, { once: true, passive: true });
document.addEventListener("click", unlockAudio, { once: true });
const flowerMeadow = document.getElementById("flower-meadow");
const flowerEmojis = ["🌸", "🌼", "🌺", "🌻", "🌷", "🌹", "💐", "🏵️"];

function getDefaultProductState() {
  return {
    profile: productCore.normalizeProfile({ age: 4, interests: ["животные"] }),
    companionId: "lion",
    parent: {
      email: "",
      authMethod: "guest",
      role: "owner",
    },
    learningGoal: "habit",
    onboardingComplete: false,
    plan: "free",
    cloudSaved: false,
    completedModules: [],
    activeModuleId: "",
    habit: {
      lastPracticeDate: "",
      streak: 0,
      completedToday: false,
      streakBurned: false,
    },
    profilePromptShown: false,
    daily: {
      date: todayKey,
      sessionsUsed: 0,
      aiGenerationsUsed: 0,
    },
    storyChoice: {
      hero: "lion",
      place: "forest",
      mood: "funny",
      lesson: "letter",
    },
  };
}

function loadProductState() {
  const defaults = getDefaultProductState();

  try {
    const raw = window.localStorage.getItem(productStorageKey);
    if (!raw) return defaults;

    const saved = JSON.parse(raw);
    const daily = saved.daily?.date === todayKey
      ? saved.daily
      : defaults.daily;

    return {
      ...defaults,
      ...saved,
      parent: {
        ...defaults.parent,
        ...(saved.parent || {}),
      },
      profile: productCore.normalizeProfile(saved.profile || defaults.profile),
      companionId: productCore.normalizeCompanion(saved.companionId).id,
      daily: {
        ...defaults.daily,
        ...daily,
        date: todayKey,
      },
      storyChoice: {
        ...defaults.storyChoice,
        ...(saved.storyChoice || {}),
      },
      completedModules: Array.isArray(saved.completedModules) ? saved.completedModules : defaults.completedModules,
      habit: {
        ...defaults.habit,
        ...(saved.habit || {}),
        completedToday: saved.habit?.lastPracticeDate === todayKey ? Boolean(saved.habit?.completedToday) : false,
      },
    };
  } catch (error) {
    return defaults;
  }
}

function saveProductState() {
  try {
    window.localStorage.setItem(productStorageKey, JSON.stringify(productState));
  } catch (error) {
    adventureStatus.textContent = "Профиль работает только пока открыта эта страница";
  }
}

function getCurrentAccess() {
  return productCore.getDailyAccess({
    role: productState.parent.role,
    plan: productState.plan,
    sessionsUsed: productState.daily.sessionsUsed,
    aiGenerationsUsed: productState.daily.aiGenerationsUsed,
  });
}

function getLearningPath() {
  return productCore.buildLearningPath({
    age: productState.profile.age,
    learningGoal: productState.learningGoal,
    interests: productState.profile.interests,
  });
}

function getModuleStatusMap(path = getLearningPath()) {
  return new Map(productCore.getModuleStatuses(path, productState.completedModules)
    .map((item) => [item.id, item.status]));
}

function getCurrentModule(path = getLearningPath()) {
  return path.find((module) => !productState.completedModules.includes(module.id)) || path[path.length - 1];
}

function canOpenModule(moduleId, status) {
  return status !== "locked" || demoOpenModules.has(moduleId);
}

function getDayWord(count) {
  if (count % 10 === 1 && count % 100 !== 11) return "день";
  if ([2, 3, 4].includes(count % 10) && ![12, 13, 14].includes(count % 100)) return "дня";
  return "дней";
}

function getMaxNumberForAge() {
  const age = productState.profile.age;
  if (age <= 3) return 20;
  if (age === 4) return 50;
  return 100;
}

function renderProductShell() {
  const profile = productState.profile;
  const companion = productCore.normalizeCompanion(productState.companionId);
  const track = productCore.getAgeTrack(profile.age);
  const access = getCurrentAccess();
  const reward = productCore.getRewardForProgress({
    completedModules: productState.completedModules.length,
    streak: productState.habit.streak,
  });
  const goalLabels = {
    habit: "ежедневная привычка",
    letters: "буквы и звуки",
    school: "подготовка к школе",
    speech: "речь и внимание",
  };
  const interests = profile.interests.length
    ? profile.interests.join(", ")
    : "интересы можно добавить позже";

  profileTitle.textContent = `${companion.emoji} ${profile.childName}: ${track.label}`;
  profileSummary.textContent = `${track.focus}. Цель: ${goalLabels[productState.learningGoal] || goalLabels.habit}. Интересы: ${interests}.`;
  rewardShelf.textContent = `${reward.emoji} ${reward.title} · ${productState.habit.streak} ${getDayWord(productState.habit.streak)} подряд`;
  dailyPass.textContent = "Тестовый режим: безлимит";
  renderAdventureMap();
}

function setCompanionSelection(picker, companionId) {
  if (!picker) return;
  picker.querySelectorAll(".companion-choice").forEach((button) => {
    button.classList.toggle("is-selected", button.dataset.companion === companionId);
  });
}

function bindCompanionPicker(picker) {
  picker?.addEventListener("click", (event) => {
    const button = event.target.closest(".companion-choice");
    if (!button) return;
    selectedCompanionId = productCore.normalizeCompanion(button.dataset.companion).id;
    setCompanionSelection(picker, selectedCompanionId);
    const companion = productCore.normalizeCompanion(selectedCompanionId);
    speakScene(`companion-${companion.id}`, companion.voiceIntro);
  });
}

function renderAdventureMap() {
  const path = getLearningPath();
  const statuses = getModuleStatusMap(path);
  const current = getCurrentModule(path);
  const decor = `
    <div class="map-cloud map-cloud--one"></div>
    <div class="map-cloud map-cloud--two"></div>
    <div class="map-sun"></div>
    <svg class="map-route" viewBox="0 0 320 820" aria-hidden="true">
      <path d="M94 94 C235 125 244 220 140 268 C45 313 70 404 210 438 C288 459 242 578 103 610 C30 650 82 748 226 774" />
    </svg>
  `;

  adventureMap.innerHTML = decor;
  path.slice(0, 7).forEach((module, index) => {
    const status = statuses.get(module.id);
    const isDemoOpen = canOpenModule(module.id, status);
    const visualStatus = isDemoOpen && status === "locked" ? "current" : status;
    const button = document.createElement("button");
    button.type = "button";
    button.className = `island-card island-card--${visualStatus}`;
    button.dataset.island = module.id;
    button.dataset.status = status;
    button.disabled = !isDemoOpen;
    button.innerHTML = `
      <span class="island-step">${status === "complete" ? "✓" : index + 1}</span>
      <span class="island-emoji">${isDemoOpen ? module.emoji : "🔒"}</span>
      <span class="island-title">${module.shortTitle}</span>
      <span class="island-note">${module.description}</span>
    `;
    adventureMap.appendChild(button);
  });

  if (current) {
    adventureStatus.textContent = `Следующий шаг: ${current.title}.`;
  }
}

function openModule(moduleId) {
  const path = getLearningPath();
  const module = path.find((item) => item.id === moduleId);
  const status = getModuleStatusMap(path).get(moduleId);
  if (!module || !canOpenModule(moduleId, status)) {
    adventureStatus.textContent = "Этот остров откроется после предыдущего урока.";
    speak("Сначала пройди предыдущий остров.");
    return;
  }

  const companion = productCore.normalizeCompanion(productState.companionId);
  productState.activeModuleId = moduleId;
  lettersLesson.hidden = true;
  numbersLesson.hidden = true;
  activityLesson.hidden = true;
  saveProductState();
  moduleEmoji.textContent = module.emoji;
  moduleTitle.textContent = module.title;
  moduleDescription.textContent = module.description;
  moduleTarget.textContent = module.lessonTarget;
  moduleStartButton.hidden = false;
  moduleStatusBadge.textContent = status === "complete" ? "Урок пройден" : "Текущий урок";
  moduleHelper.textContent = status === "complete"
    ? "Можно повторить или идти дальше по карте."
    : `Задание короткое: слушай ${companion.name} и нажимай большие кнопки.`;
  if (!countDailySession(module.title)) return;
  showLessonView(moduleId);
}

function resetLessonView() {
  appShell.classList.remove("is-lesson-view");
  moduleScreen.classList.remove("is-lesson-nav");
  lettersLesson.hidden = true;
  numbersLesson.hidden = true;
  activityLesson.hidden = true;
  const alphabetHeader = lettersLesson.querySelector(".lesson-header:not(.lesson-header-words)");
  const lettersFrame = lettersLesson.querySelector(".letters-frame");
  const wordsHeader = lettersLesson.querySelector(".lesson-header-words");
  const wordsFrameEl = lettersLesson.querySelector("#words-frame");

  if (alphabetHeader) alphabetHeader.hidden = false;
  if (lettersFrame) lettersFrame.hidden = false;
  if (wordsHeader) wordsHeader.hidden = false;
  if (wordsFrameEl) wordsFrameEl.hidden = false;
  if (startPictureGameButton) startPictureGameButton.hidden = false;
  if (startLetterGameButton) startLetterGameButton.hidden = false;
  const wordsLabel = wordsHeader?.querySelector(".section-label");
  const wordsTitle = wordsHeader?.querySelector("h2");
  if (wordsLabel) wordsLabel.textContent = "Картинки";
  if (wordsTitle) wordsTitle.textContent = "Нажимай на картинки";
  inlineGame.hidden = true;
  showBrowseMode();
  showNumberBrowseMode();
}

function renderActivityLesson(moduleId) {
  if (moduleId === "syllables") {
    renderSyllableBuilder();
    return;
  }

  const data = {
    words: {
      label: "Слова",
      title: "Первые слова",
      guide: "Слушай слово и выбирай карточку.",
      items: ["МАМА", "ПАПА", "КОТ", "ДОМ", "СОК", "НОС"],
    },
    logic: {
      label: "Логика",
      title: "Логика и память",
      guide: "Найди пару или похожую карточку.",
      items: ["🔴", "🔵", "🟡", "🟢", "⭐", "💧"],
    },
  }[moduleId] || {
    label: "Задание",
    title: "Новый остров",
    guide: "Слушай и выбирай карточку.",
    items: ["1", "2", "3", "4"],
  };

  activityLabel.textContent = data.label;
  activityTitle.textContent = data.title;
  activityGuideText.textContent = data.guide;
  activityResult.textContent = "";
  activityGrid.innerHTML = "";

  data.items.forEach((item) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "activity-choice";
    button.textContent = item;
    button.addEventListener("click", () => {
      activityResult.textContent = `Отлично! ${item}`;
      setCharacterMood("celebrate");
      speak(`Отлично! ${item}`);
    });
    activityGrid.appendChild(button);
  });
}

function renderSyllableBuilder() {
  const target = ["МА", "МА"];
  const options = ["МА", "ПА", "ЛА", "СА"];
  let currentIndex = 0;

  activityLabel.textContent = "Слоги";
  activityTitle.textContent = "Собери слово";
  activityGuideText.textContent = "Роби просит собрать слово МАМА. Нажми МА, потом ещё раз МА.";
  activityResult.textContent = "";
  activityGrid.innerHTML = `
    <div class="syllable-goal">
      <span class="syllable-picture">👩</span>
      <div>
        <span class="syllable-goal-label">Собери слово</span>
        <strong>МАМА</strong>
      </div>
    </div>
    <div class="syllable-slots" aria-label="Собранное слово">
      ${target.map(() => '<span class="syllable-slot">?</span>').join("")}
    </div>
    <div class="syllable-options"></div>
  `;

  const slots = [...activityGrid.querySelectorAll(".syllable-slot")];
  const optionsWrap = activityGrid.querySelector(".syllable-options");

  options.forEach((item) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "activity-choice";
    button.textContent = item;
    button.addEventListener("click", () => {
      if (item !== target[currentIndex]) {
        activityResult.textContent = `Почти. Сейчас нужен слог ${target[currentIndex]}.`;
        setCharacterMood("thinking");
        speak(`Почти. Сейчас нужен слог ${target[currentIndex]}.`);
        return;
      }

      slots[currentIndex].textContent = item;
      slots[currentIndex].classList.add("is-filled");
      currentIndex += 1;

      if (currentIndex === target.length) {
        activityResult.textContent = "Получилось МАМА!";
        setCharacterMood("celebrate");
        speak("Получилось мама!");
        return;
      }

      activityResult.textContent = "Отлично. Теперь ещё раз МА.";
      setCharacterMood("happy");
      speak("Отлично. Теперь ещё раз ма.");
    });
    optionsWrap.appendChild(button);
  });
}

function showMapView() {
  resetLessonView();
  moduleScreen.hidden = true;
  scrollSectionIntoView(document.querySelector(".adventure-card"));
}

function showLessonView(moduleId) {
  resetLessonView();
  appShell.classList.add("is-lesson-view");
  moduleScreen.hidden = false;
  moduleScreen.classList.add("is-lesson-nav");
  moduleStartButton.hidden = true;
  moduleCompleteButton.hidden = true;

  const alphabetHeader = lettersLesson.querySelector(".lesson-header:not(.lesson-header-words)");
  const lettersFrame = lettersLesson.querySelector(".letters-frame");
  const wordsHeader = lettersLesson.querySelector(".lesson-header-words");
  const wordsFrameEl = lettersLesson.querySelector("#words-frame");

  if (moduleId === "letters") {
    lettersLesson.hidden = false;
    if (wordsHeader) wordsHeader.hidden = true;
    if (wordsFrameEl) wordsFrameEl.hidden = true;
    setGuideText("Нажми любую большую букву. Я скажу её звук и покажу слово.", "lesson");
    speakScene("lesson-letters", "Ты открыл буквы. Нажми любую большую букву, и я скажу, как она звучит.");
  } else if (moduleId === "pictures" || moduleId === "animals" || moduleId === "family") {
    lettersLesson.hidden = false;
    if (alphabetHeader) alphabetHeader.hidden = true;
    if (lettersFrame) lettersFrame.hidden = true;
    if (startLetterGameButton) startLetterGameButton.hidden = true;
    if (startPictureGameButton) startPictureGameButton.hidden = true;
    const wordsLabel = wordsHeader?.querySelector(".section-label");
    const wordsTitle = wordsHeader?.querySelector("h2");
    if (wordsLabel) wordsLabel.textContent = moduleId === "animals" ? "Животные" : "Картинки";
    if (wordsTitle) wordsTitle.textContent = moduleId === "animals" ? "Найди животное" : "Найди картинку";
    showGameMode("pictures");
    setGuideText("Нажимай на картинки. Я скажу, кого найти.", "lesson");
    speakScene("lesson-pictures", "Открылись картинки. Нажимай на картинки, и я скажу, кого найти.");
    buildPictureRound();
  } else if (moduleId === "numbers" || moduleId === "logic") {
    if (moduleId === "logic") {
      activityLesson.hidden = false;
      renderActivityLesson(moduleId);
      speakScene("module-logic", "Логика и память. Ищем пары, порядок и отличия.");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    numbersLesson.hidden = false;
    speakScene("lesson-numbers", "Открылись цифры. Нажми любую цифру, и я скажу, как она называется.");
  } else if (moduleId === "syllables" || moduleId === "words") {
    activityLesson.hidden = false;
    renderActivityLesson(moduleId);
    speakScene(`module-${moduleId}`, `${moduleTitle.textContent}. ${moduleDescription.textContent}.`);
  } else if (moduleId === "stories") {
    openAiDialog();
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function completeActiveModule() {
  const moduleId = productState.activeModuleId;
  if (!moduleId || productState.completedModules.includes(moduleId)) return;

  productState.completedModules.push(moduleId);
  productState.habit = productCore.updateDailyHabit({
    ...productState.habit,
    currentDate: todayKey,
  });
  saveProductState();
  renderProductShell();
  openModule(moduleId);
  const reward = productCore.getRewardForProgress({
    completedModules: productState.completedModules.length,
    streak: productState.habit.streak,
  });
  adventureStatus.textContent = `Урок пройден! Награда: ${reward.title}.`;
  speakScene("reward-complete", `Урок пройден! Ты получил награду: ${reward.title}.`);
}

function openOnboardingDialog() {
  selectedCompanionId = productState.companionId;
  parentEmailInput.value = productState.parent.email;
  onboardingChildNameInput.value = productState.profile.childName === "Ребёнок" ? "" : productState.profile.childName;
  onboardingChildAgeInput.value = String(productState.profile.age);
  learningGoalInput.value = productState.learningGoal;
  onboardingInterestsInput.value = productState.profile.interests.join(", ");
  setCompanionSelection(onboardingCompanionPicker, selectedCompanionId);
  onboardingDialog.showModal();
}

function openProfileDialog() {
  selectedCompanionId = productState.companionId;
  childNameInput.value = productState.profile.childName === "Ребёнок" ? "" : productState.profile.childName;
  childAgeInput.value = String(productState.profile.age);
  childInterestsInput.value = productState.profile.interests.join(", ");
  setCompanionSelection(profileCompanionPicker, selectedCompanionId);
  profileDialog.showModal();
}

function maybeShowProfilePrompt() {
  if (productState.profilePromptShown || learnedLetters.size < 2) return;
  productState.profilePromptShown = true;
  saveProductState();
  adventureStatus.textContent = "Можно сохранить прогресс и подобрать задания по возрасту.";
  openProfileDialog();
}

function countDailySession(label) {
  const access = getCurrentAccess();
  if (!access.canStartSession) {
    adventureStatus.textContent = "Дневной лимит занятий закончился. В Premium он будет безлимитным.";
    speak("Сегодняшние бесплатные занятия закончились. Можно повторять уже открытое.");
    return false;
  }

  productState.daily.sessionsUsed += 1;
  saveProductState();
  renderProductShell();
  adventureStatus.textContent = `Открываем ${label}.`;
  return true;
}

const storyBuilderGroups = [
  {
    key: "hero",
    title: "Герой",
    options: [
      ["lion", "Львёнок"],
      ["dragon", "Дракон"],
      ["robot", "Робот"],
      ["princess", "Принцесса"],
      ["dino", "Дино"],
    ],
  },
  {
    key: "place",
    title: "Место",
    options: [
      ["forest", "Лес"],
      ["space", "Космос"],
      ["castle", "Замок"],
      ["sea", "Море"],
      ["city", "Город"],
    ],
  },
  {
    key: "mood",
    title: "Настроение",
    options: [
      ["funny", "Весело"],
      ["calm", "Спокойно"],
      ["brave", "Смело"],
      ["kind", "Добро"],
    ],
  },
  {
    key: "lesson",
    title: "Чему учимся",
    options: [
      ["letter", "Буква"],
      ["number", "Цифра"],
      ["kindness", "Доброта"],
      ["memory", "Память"],
    ],
  },
];

function renderStoryBuilder() {
  storyBuilder.innerHTML = "";

  storyBuilderGroups.forEach((group) => {
    const section = document.createElement("div");
    section.className = "builder-group";

    const title = document.createElement("div");
    title.className = "builder-title";
    title.textContent = group.title;
    section.appendChild(title);

    const options = document.createElement("div");
    options.className = "builder-options";

    group.options.forEach(([value, label]) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "builder-choice";
      button.textContent = label;
      button.classList.toggle("is-selected", productState.storyChoice[group.key] === value);

      button.addEventListener("click", () => {
        productState.storyChoice[group.key] = value;
        saveProductState();
        renderStoryBuilder();
      });

      options.appendChild(button);
    });

    section.appendChild(options);
    storyBuilder.appendChild(section);
  });
}

function buildMockStory(request) {
  const heroNames = {
    lion: "львёнок",
    dragon: "дракончик",
    robot: "робот",
    princess: "принцесса",
    dino: "динозаврик",
  };
  const placeNames = {
    forest: "в лесу",
    space: "в космосе",
    castle: "в замке",
    sea: "у моря",
    city: "в городе",
  };
  const lessonNames = {
    letter: "нашёл букву и произнёс её вслух",
    number: "посчитал звёздочки",
    kindness: "помог другу",
    memory: "запомнил волшебную картинку",
  };

  return `${request.childName}, ${heroNames[request.hero]} ${placeNames[request.place]} ${lessonNames[request.lesson]}. Потом он улыбнулся и сказал: “Я могу учиться играя!”`;
}

function tellStory(story) {
  if (!story) return;
  currentStoryText = story;
  storyOutput.textContent = story;
  setCharacterMood("happy");
  window.lumi3d?.setReaction("Слушай сказку", 1800);
  speak(story);
}

function openAiDialog() {
  renderStoryBuilder();
  storyOutput.textContent = "Выбери героя, место и настроение. Барри расскажет сказку вслух.";
  aiDialog.showModal();
}

function updateFlowers() {
  const target = learnedLetters.size === 0
    ? 0
    : Math.min(Math.floor((learnedLetters.size - 1) / 4) + 1, 8);
  const current = flowerMeadow.children.length;
  if (target > current) {
    for (let i = current; i < target; i++) {
      const el = document.createElement("div");
      el.className = "flower";
      el.innerHTML = `<div class="flower-bloom">${flowerEmojis[i % flowerEmojis.length]}</div><div class="flower-stem"></div>`;
      flowerMeadow.appendChild(el);
    }
  } else if (target < current) {
    while (flowerMeadow.children.length > target) {
      flowerMeadow.removeChild(flowerMeadow.lastChild);
    }
  }
}

function saveProgress() {
  try {
    window.localStorage.setItem(storageKey, JSON.stringify({
      learnedLetters: [...learnedLetters],
      speechRate,
    }));
  } catch (error) {
    progressNote.textContent = "Прогресс работает только пока открыта эта страница";
  }
}

function applySpeedUI() {
  speedButtons.forEach((button) => {
    const isActive = Number(button.dataset.speed) === speechRate;
    button.classList.toggle("is-active", isActive);
  });
}

function restoreProgress() {
  try {
    const raw = window.localStorage.getItem(storageKey);
    if (!raw) return false;
    const saved = JSON.parse(raw);

    if (Array.isArray(saved.learnedLetters)) {
      learnedLetters = new Set(saved.learnedLetters.filter((letter) =>
        letters.some((item) => item.letter === letter)));
    }

    if (typeof saved.speechRate === "number" && saved.speechRate >= 0.5 && saved.speechRate <= 2.0) {
      speechRate = saved.speechRate;
    }

    applySpeedUI();
    progressNote.textContent = learnedLetters.size
      ? `Прогресс восстановлен: ${learnedLetters.size} букв уже открыто`
      : "Прогресс сохранён, но пока без звёздочек";
    return true;
  } catch (error) {
    progressNote.textContent = "Не удалось восстановить прошлый прогресс";
    return false;
  }
}

function getLettersPerPage() {
  return window.innerWidth <= 560 ? 8 : window.innerWidth <= 820 ? 9 : 12;
}

function getTotalPages() {
  return Math.ceil(letters.length / getLettersPerPage());
}

function setBubble(text) {
  bubble.textContent = text;
}

function setGuideText(text, target = "lesson") {
  if (target === "game") {
    gameGuideText.textContent = text;
    return;
  }
  guideText.textContent = text;
}

function scrollSectionIntoView(element) {
  if (!element) return;
  try {
    element.scrollIntoView({ behavior: "smooth", block: "start" });
  } catch (error) {
    element.scrollIntoView(true);
  }
}

function setSpeaking(active) {
  bubble.classList.toggle("is-speaking", active);
  guideAvatar?.classList.toggle("is-speaking", active);
  gameGuideAvatar?.classList.toggle("is-speaking", active);
  window.lumi3d?.setSpeaking(active);
}

function setCharacterMood(mood) {
  guideAvatar?.classList.remove("is-happy", "is-thinking", "is-oops", "is-pointing");
  gameGuideAvatar?.classList.remove("is-happy", "is-thinking", "is-oops", "is-pointing");
  if (!mood) return;
  window.lumi3d?.setMood(mood, mood === "point" ? 1400 : 0);
  if (mood === "celebrate") {
    guideAvatar?.classList.add("is-happy");
    gameGuideAvatar?.classList.add("is-happy");
    return;
  }
  if (mood === "thinking") {
    guideAvatar?.classList.add("is-pointing", "is-thinking");
    gameGuideAvatar?.classList.add("is-thinking");
    return;
  }
  if (mood === "oops") {
    guideAvatar?.classList.add("is-oops");
    gameGuideAvatar?.classList.add("is-oops");
    return;
  }
  if (mood === "happy") {
    guideAvatar?.classList.add("is-happy");
    gameGuideAvatar?.classList.add("is-happy");
  }
}

function moveMascotToElement(element, mood, reactionText, duration = 1800) {
  window.lumi3d?.moveToElement(element, { mood, reactionText, duration });
}

function buildLetterAudioPath(letter) {
  return `assets/audio/letters/${encodeURIComponent(letter)}.mp3`;
}

function buildDetailAudioPath(letter) {
  return `assets/audio/details/${encodeURIComponent(letter)}.mp3`;
}

function buildPromptAudioPath(letter) {
  return `assets/audio/prompts/${encodeURIComponent(letter)}.mp3`;
}

function buildAnimalDetailPath(word) {
  return `assets/audio/animals/${encodeURIComponent(word.toLowerCase())}.mp3`;
}

function buildAnimalPromptPath(word) {
  return `assets/audio/animal-prompts/${encodeURIComponent(word.toLowerCase())}.mp3`;
}

function buildSceneAudioPath(key) {
  return `assets/audio/scenes/${key}.mp3`;
}

function playAudio(src, rate, onEnded) {
  if (!src) {
    if (onEnded) onEnded();
    return false;
  }
  if (currentAudio) {
    currentAudio.pause();
    currentAudio = null;
  }
  const audio = new Audio(src);
  const targetRate = rate !== undefined ? rate : speechRate;
  audio.playbackRate = targetRate;
  audio.addEventListener("canplay", () => { audio.playbackRate = targetRate; }, { once: true });
  currentAudio = audio;
  setSpeaking(true);
  audio.addEventListener("ended", () => {
    setSpeaking(false);
    if (currentAudio === audio) currentAudio = null;
    if (onEnded) onEnded();
  }, { once: true });
  audio.addEventListener("error", () => {
    setSpeaking(false);
    if (currentAudio === audio) currentAudio = null;
    if (onEnded) onEnded();
  }, { once: true });
  audio.play().catch(() => {
    setSpeaking(false);
    if (onEnded) onEnded();
  });
  return true;
}

function speak(text, phraseKey = null) {
  lastPrompt = text;
  setBubble(text);
  const src = phraseKey ? phraseAudio[phraseKey] : null;
  lastQueueSrcs = src ? [src] : [];
  if (src) playAudio(src);
}

function speakScene(key, text) {
  lastPrompt = text;
  setBubble(text);
  const src = buildSceneAudioPath(key);
  lastQueueSrcs = [src];
  playAudio(src);
}

function cancelSpeechQueue() {
  if (speakTimer) {
    clearTimeout(speakTimer);
    speakTimer = null;
  }
  if (currentAudio) {
    currentAudio.pause();
    currentAudio = null;
  }
  speakingLocked = false;
  setSpeaking(false);
}

function playSequence(srcs, bubbleText, onComplete) {
  cancelSpeechQueue();
  lastQueueSrcs = [...srcs];
  if (bubbleText) {
    lastPrompt = bubbleText;
    setBubble(bubbleText);
  }

  const play = (index) => {
    if (index >= srcs.length) {
      setCharacterMood("happy");
      if (onComplete) window.setTimeout(onComplete, 2000);
      return;
    }
    const audio = new Audio(srcs[index]);
    audio.playbackRate = speechRate;
    audio.addEventListener("canplay", () => { audio.playbackRate = speechRate; }, { once: true });
    if (currentAudio) currentAudio.pause();
    currentAudio = audio;
    setSpeaking(true);
    audio.addEventListener("ended", () => {
      if (currentAudio === audio) {
        currentAudio = null;
        setSpeaking(index < srcs.length - 1);
      }
      play(index + 1);
    }, { once: true });
    audio.addEventListener("error", () => {
      setSpeaking(false);
      if (currentAudio === audio) currentAudio = null;
      play(index + 1);
    }, { once: true });
    audio.play().catch(() => {
      setSpeaking(false);
      play(index + 1);
    });
  };

  play(0);
}

function queueSpeech(items) {
  cancelSpeechQueue();
  const parts = [...items];
  speakingLocked = true;
  lastQueueSrcs = items.filter((i) => i.audioSrc).map((i) => i.audioSrc);

  const run = () => {
    const next = parts.shift();
    if (!next) {
      speakingLocked = false;
      setCharacterMood("happy");
      return;
    }

    if (next.element) {
      moveMascotToElement(
        next.element,
        next.mood || "thinking",
        next.reactionText || next.text,
        next.reactionDuration || next.wait || 1800,
      );
    } else if (next.reactionText) {
      window.lumi3d?.setReaction(next.reactionText, next.reactionDuration || next.wait || 1800);
    }

    const src = next.audioSrc || (next.audioKey && phraseAudio[next.audioKey]);
    if (src) {
      lastPrompt = next.text || lastPrompt;
      setBubble(next.text || lastPrompt);
      playAudio(src);
    }

    const wait = next.wait ?? Math.max(1600, (next.text || "").length * 58);
    speakTimer = window.setTimeout(run, wait);
  };

  run();
}

function speakLetter(item) {
  cancelSpeechQueue();
  setCharacterMood("thinking");
  setGuideText(`Буква ${item.letter}.`, "lesson");
  const activeButton = document.querySelector(".letter-card.is-active");
  if (activeButton) {
    activeButton.classList.add("is-speaking");
    window.setTimeout(() => activeButton.classList.remove("is-speaking"), 1600);
    moveMascotToElement(activeButton, "thinking", item.letter, 1600);
  } else {
    window.lumi3d?.setReaction(item.letter, 1600);
  }
  playAudio(buildLetterAudioPath(item.letter), Math.min(speechRate, 0.82));
}

function speakExampleWord(item, word, element) {
  const text = `${word}. Буква ${item.letter}.`;
  setCharacterMood("point");
  setGuideText(`Слушай слово ${word}.`, "lesson");
  queueSpeech([
    {
      text,
      audioSrc: buildDetailAudioPath(item.letter),
      reactionText: text,
      element,
      mood: "point",
      reactionDuration: 3400,
      wait: 3400,
    },
  ]);
}

function speakAlphabetSequence() {
  setCharacterMood("thinking");
  setGuideText("Сейчас Туня медленно назовёт буквы по порядку.", "lesson");
  const items = [{ text: "Слушай алфавит.", audioKey: "alphabetIntro", wait: 1800 }];
  letters.forEach((item) => {
    items.push({
      text: item.letter,
      audioSrc: buildLetterAudioPath(item.letter),
      wait: 1300,
    });
  });
  queueSpeech(items);
}

function randomItem(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function updateProgress() {
  progressText.textContent = `${learnedLetters.size} звёздочек`;
  progressFill.style.width = `${(learnedLetters.size / letters.length) * 100}%`;
  stars.innerHTML = "";

  const total = Math.min(learnedLetters.size, 12);
  for (let index = 0; index < total; index += 1) {
    const star = document.createElement("span");
    star.className = "star";
    star.textContent = "⭐";
    stars.appendChild(star);
  }

  updateFlowers();
  saveProgress();
  renderProductShell();
  maybeShowProfilePrompt();
}

function createLetterCard(item) {
  const letterButton = document.createElement("button");
  letterButton.type = "button";
  letterButton.className = "letter-card";
  letterButton.style.background = `linear-gradient(180deg, #ffffff, ${item.color})`;
  letterButton.innerHTML = `<span class="letter-symbol">${item.letter}</span>`;

  letterButton.addEventListener("click", () => {
    if (speakingLocked) cancelSpeechQueue();
    learnedLetters.add(item.letter);
    document
      .querySelectorAll(".letter-card")
      .forEach((button) => button.classList.remove("is-active"));
    letterButton.classList.add("is-active");
    updateProgress();
    speakLetter(item);
  });

  return letterButton;
}

function createWordCard(item) {
  const wordButton = document.createElement("button");
  wordButton.type = "button";
  wordButton.className = "word-card";
  wordButton.style.background = `linear-gradient(180deg, #ffffff, ${item.color})`;
  wordButton.innerHTML = `
    <span class="word-picture" aria-hidden="true">${item.emoji}</span>
    <span class="word-title">${item.word}</span>
  `;

  wordButton.addEventListener("click", () => {
    if (speakingLocked) cancelSpeechQueue();
    document
      .querySelectorAll(".word-card")
      .forEach((button) => button.classList.remove("is-active"));
    wordButton.classList.add("is-active");
    speakExampleWord(item, item.word, wordButton);
  });

  return wordButton;
}

function shuffle(source) {
  const cloned = [...source];
  for (let index = cloned.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [cloned[index], cloned[swapIndex]] = [cloned[swapIndex], cloned[index]];
  }
  return cloned;
}

function renderLetters(items = visibleLetters) {
  visibleLetters = [...items];
  lettersGrid.innerHTML = "";
  wordsGrid.innerHTML = "";
  const perPage = getLettersPerPage();
  const totalPages = Math.ceil(items.length / perPage);
  if (currentPage >= totalPages) currentPage = 0;
  const pageItems = items.slice(currentPage * perPage, currentPage * perPage + perPage);
  pageIndicator.textContent = `${currentPage + 1} / ${totalPages}`;
  prevPageButton.disabled = totalPages <= 1;
  nextPageButton.disabled = totalPages <= 1;
  pageItems.forEach((item) => lettersGrid.appendChild(createLetterCard(item)));
  pageItems.forEach((item) => wordsGrid.appendChild(createWordCard(item)));
}

// ── Режимы ──

function showBrowseMode() {
  gameMode = null;
  currentRound = null;
  cancelSpeechQueue();
  wordsFrame.hidden = false;
  inlineGame.hidden = true;
  setCharacterMood("happy");
  window.lumi3d?.moveHome();
}

function showGameMode(mode) {
  cancelSpeechQueue();
  gameMode = mode;
  currentRound = null;
  wordsFrame.hidden = true;
  inlineGame.hidden = false;
  gameResult.textContent = "";
  gameOptions.innerHTML = "";
  setTimeout(() => {
    scrollSectionIntoView(inlineGame);
  }, 80);
}

// ── Игра: картинки ──

function buildPictureRound() {
  if (gameMode !== "pictures") return;
  const answer = getNextPictureAnimal();
  const distractors = shuffle(pictureAnimals.filter((i) => i.word !== answer.word)).slice(0, 3);
  const options = shuffle([answer, ...distractors]);

  currentRound = answer;
  gameTask.textContent = `Найди ${answer.acc}!`;
  setGuideText(`Слушай и найди нужную картинку.`, "game");
  gameResult.textContent = "";
  gameOptions.innerHTML = "";

  options.forEach((item) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "picture-option";
    button.style.background = `linear-gradient(180deg, #ffffff, ${item.color})`;
    button.innerHTML = `
      <span class="picture-emoji">${item.emoji}</span>
      <span class="picture-word">${item.word}</span>
    `;

    button.addEventListener("click", () => {
      const isCorrect = item.word === currentRound.word;
      gameOptions.querySelectorAll(".picture-option").forEach((opt) => opt.classList.remove("is-target"));
      button.classList.add(isCorrect ? "correct" : "wrong");

      if (isCorrect) {
        learnedLetters.add(item.letter);
        updateProgress();
        gameResult.textContent = "Правильно!";
        setCharacterMood("celebrate");
        moveMascotToElement(button, "celebrate", "Правильно!", 3200);
        playSequence(
          [phraseAudio.correct, buildAnimalDetailPath(item.word)],
          `Правильно! Это ${item.word}. ${item.word} начинается на букву ${item.letter}.`,
          buildPictureRound,
        );
      } else {
        gameResult.textContent = "Не то, попробуй ещё!";
        setCharacterMood("oops");
        moveMascotToElement(button, "oops", "Не то!", 1600);
        playSequence(
          [phraseAudio.repeatTry, buildAnimalPromptPath(currentRound.word)],
          `Попробуй ещё! Найди ${currentRound.acc}!`,
        );
        setTimeout(() => button.classList.remove("wrong"), 600);
      }
    });

    gameOptions.appendChild(button);
  });

  setTimeout(() => {
    playSequence(
      [buildAnimalPromptPath(answer.word)],
      `Найди ${answer.acc}!`,
    );
  }, 300);
}

// ── Игра: буквы ──

function buildLetterRound() {
  if (gameMode !== "letters") return;
  const answer = randomItem(letters);
  const distractors = shuffle(letters.filter((item) => item.letter !== answer.letter)).slice(0, 3);
  const options = shuffle([answer, ...distractors]);

  currentRound = answer;
  gameTask.textContent = `Слушай: нужна буква ${answer.letter}`;
  setGuideText(`Найди букву ${answer.letter}. Я подожду твой ответ.`, "game");
  gameResult.textContent = "";
  gameOptions.innerHTML = "";

  options.forEach((item) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "game-option";
    button.textContent = item.letter;
    button.setAttribute("aria-label", `Буква ${item.letter}`);

    button.addEventListener("click", () => {
      const isCorrect = item.letter === currentRound.letter;
      gameOptions.querySelectorAll(".game-option").forEach((opt) => opt.classList.remove("is-target"));
      button.classList.add(isCorrect ? "correct" : "wrong");

      if (isCorrect) {
        learnedLetters.add(item.letter);
        updateProgress();
        const cheerIndex = Math.floor(Math.random() * cheerPhrases.length);
        const phrase = cheerPhrases[cheerIndex];
        gameResult.textContent = phrase;
        setCharacterMood("celebrate");
        setGuideText("Верно! Ты нашёл правильную букву.", "game");
        moveMascotToElement(button, "celebrate", "Молодец!", 3200);
        playSequence(
          [phraseAudio[`cheer-${cheerIndex}`], phraseAudio.eto, buildLetterAudioPath(item.letter)],
          phrase,
          buildLetterRound,
        );
      } else {
        gameResult.textContent = "Попробуй ещё раз";
        setCharacterMood("oops");
        setGuideText(`Пока не та буква. Ищем ${currentRound.letter}.`, "game");
        moveMascotToElement(button, "oops", "Ой, ещё раз", 1600);
        playSequence(
          [phraseAudio.repeatTry, buildLetterAudioPath(currentRound.letter)],
          `Попробуй ещё раз. Нужна буква ${currentRound.letter}`,
        );
        setTimeout(() => button.classList.remove("wrong"), 500);
      }
    });

    gameOptions.appendChild(button);
  });

  setTimeout(() => {
    const hintButton = [...gameOptions.querySelectorAll(".game-option")]
      .find((button) => button.textContent === answer.letter);
    if (hintButton) {
      hintButton.classList.add("is-target");
      moveMascotToElement(hintButton, "point", `Ищем ${answer.letter}`, 1600);
    }
    playSequence(
      [phraseAudio.chooseLetter, buildLetterAudioPath(answer.letter)],
      `Найди букву ${answer.letter}`,
    );
  }, 250);
}

// ── Кнопки ──

startButton.addEventListener("click", () => {
  setCharacterMood("happy");
  window.lumi3d?.moveHome();
  window.lumi3d?.setReaction("Начнём!", 1400);
  window.lumi3d?.nudge();
  setGuideText("Нажми на любую большую букву. Я буду объяснять.");
  speak("Привет! Я твой львёнок. Нажимай на буквы, и я всё расскажу!", "intro");
  lettersLesson.hidden = false;
  scrollSectionIntoView(lettersLesson);
});

alphabetButton.addEventListener("click", () => {
  window.lumi3d?.setMood("point", 2000);
  window.lumi3d?.setReaction("Слушай алфавит", 1800);
  speakAlphabetSequence();
});

startPictureGameButton.addEventListener("click", () => {
  showGameMode("pictures");
  setCharacterMood("happy");
  window.lumi3d?.setReaction("Найди картинку!", 1800);
  setGuideText("Слушай и найди нужную картинку.", "game");
  playAudio(phraseAudio.findPicture, undefined, buildPictureRound);
});

startLetterGameButton.addEventListener("click", () => {
  showGameMode("letters");
  setCharacterMood("happy");
  window.lumi3d?.setReaction("Найди букву!", 1800);
  setGuideText("Слушай и найди правильную букву.", "game");
  playAudio(phraseAudio.startLetterGame, undefined, buildLetterRound);
});

stopGameButton.addEventListener("click", () => {
  showBrowseMode();
  setGuideText("Нажми на букву или картинку. Я расскажу.");
  speak("Возвращаемся к буквам.", "resetOrder");
});

shuffleButton.addEventListener("click", () => {
  currentPage = 0;
  renderLetters(shuffle(letters));
  setCharacterMood("thinking");
  window.lumi3d?.moveHome();
  window.lumi3d?.setReaction("Буквы смешались", 1500);
  setGuideText("Буквы перемешались. Можно искать любую знакомую.");
  speak("Я перемешал все буквы. Найди знакомую букву.", "shuffled");
});

resetOrderButton.addEventListener("click", () => {
  currentPage = 0;
  renderLetters(letters);
  setCharacterMood("happy");
  window.lumi3d?.moveHome();
  window.lumi3d?.setReaction("Снова по порядку", 1500);
  setGuideText("Я вернул буквы по порядку.");
  speak("Я вернул буквы по порядку.", "resetOrder");
});

repeatButton.addEventListener("click", () => {
  setCharacterMood("thinking");
  setBubble(lastPrompt);
  if (lastQueueSrcs.length > 1) {
    playSequence(lastQueueSrcs, lastPrompt);
  } else if (lastQueueSrcs.length === 1) {
    playAudio(lastQueueSrcs[0]);
  }
});

repeatGameButton.addEventListener("click", () => {
  if (!gameMode || !currentRound) return;
  setCharacterMood("thinking");

  if (gameMode === "pictures") {
    playSequence(
      [buildAnimalPromptPath(currentRound.word)],
      `Найди ${currentRound.acc}!`,
    );
  } else {
    const hintButton = [...gameOptions.querySelectorAll(".game-option")]
      .find((button) => button.textContent === currentRound.letter);
    if (hintButton) {
      moveMascotToElement(hintButton, "point", `Вот ${currentRound.letter}`, 1500);
    }
    playSequence(
      [phraseAudio.chooseLetter, buildLetterAudioPath(currentRound.letter)],
      `Найди букву ${currentRound.letter}`,
    );
  }
});

prevPageButton.addEventListener("click", () => {
  const totalPages = getTotalPages();
  currentPage = (currentPage - 1 + totalPages) % totalPages;
  renderLetters(visibleLetters);
  window.lumi3d?.moveHome();
  const pageNum = currentPage + 1;
  setGuideText(`Открылась страница ${pageNum}.`);
  speak(`Страница ${pageNum}.`, `page-${pageNum}`);
});

nextPageButton.addEventListener("click", () => {
  const totalPages = getTotalPages();
  currentPage = (currentPage + 1) % totalPages;
  renderLetters(visibleLetters);
  window.lumi3d?.moveHome();
  const pageNum = currentPage + 1;
  setGuideText(`Открылась страница ${pageNum}.`);
  speak(`Страница ${pageNum}.`, `page-${pageNum}`);
});

window.addEventListener("resize", () => {
  if (resizeTimer) window.clearTimeout(resizeTimer);
  resizeTimer = window.setTimeout(() => {
    renderLetters(visibleLetters);
  }, 120);
});

speedButtons.forEach((button) => {
  button.addEventListener("click", () => {
    speechRate = Number(button.dataset.speed);
    applySpeedUI();
    saveProgress();
    setCharacterMood("happy");
    setGuideText(`Я буду говорить ${button.textContent.toLowerCase()}.`);
    speak("Скорость изменена.", "speedChanged");
  });
});

resetProgressButton.addEventListener("click", () => {
  learnedLetters = new Set();
  updateProgress();
  progressNote.textContent = "Прогресс сброшен. Можно начинать заново";
  currentPage = 0;
  renderLetters(letters);
  showBrowseMode();
  setGuideText("Все звёздочки очищены. Нажми на букву и начни сначала.");
  speak("Я очистил все звёздочки. Давай начнём сначала.", "resetProgress");
});

parentLoginButton.addEventListener("click", openOnboardingDialog);
bindCompanionPicker(onboardingCompanionPicker);
bindCompanionPicker(profileCompanionPicker);

googleLoginButton.addEventListener("click", () => {
  productState.parent.authMethod = "google-demo";
  parentEmailInput.value = productState.parent.email || "google-demo@bukvik.local";
  adventureStatus.textContent = "Google-вход пока в demo mode. Реальный Supabase подключим следующим этапом.";
});

onboardingForm.addEventListener("submit", (event) => {
  event.preventDefault();
  productState.parent = {
    email: parentEmailInput.value.trim(),
    authMethod: productState.parent.authMethod === "google-demo" ? "google-demo" : "email-demo",
    role: productState.parent.role || "owner",
  };
  productState.profile = productCore.normalizeProfile({
    childName: onboardingChildNameInput.value,
    age: onboardingChildAgeInput.value,
    interests: onboardingInterestsInput.value,
  });
  productState.companionId = productCore.normalizeCompanion(selectedCompanionId).id;
  productState.learningGoal = learningGoalInput.value;
  productState.onboardingComplete = true;
  productState.profilePromptShown = true;
  saveProductState();
  renderProductShell();
  renderNumbers();
  onboardingDialog.close();
  adventureStatus.textContent = "Маршрут подобран. Начни с первого острова.";
  const companion = productCore.normalizeCompanion(productState.companionId);
  speak(`${productState.profile.childName}, ${companion.name} подготовил приключение для тебя.`);
});

editProfileButton.addEventListener("click", openProfileDialog);

closeProfileDialogButton.addEventListener("click", () => {
  profileDialog.close();
});

skipProfileButton.addEventListener("click", () => {
  productState.profilePromptShown = true;
  saveProductState();
  profileDialog.close();
});

profileForm.addEventListener("submit", (event) => {
  event.preventDefault();
  productState.profile = productCore.normalizeProfile({
    childName: childNameInput.value,
    age: childAgeInput.value,
    interests: childInterestsInput.value,
  });
  productState.companionId = productCore.normalizeCompanion(selectedCompanionId).id;
  productState.profilePromptShown = true;
  saveProductState();
  renderProductShell();
  renderNumbers();
  profileDialog.close();
  adventureStatus.textContent = "Мир настроен под возраст и интересы.";
  const companion = productCore.normalizeCompanion(productState.companionId);
  speak(`${productState.profile.childName}, теперь с тобой ${companion.name}.`);
});

closeModuleButton.addEventListener("click", () => {
  showMapView();
});

moduleStartButton.addEventListener("click", () => {
  const moduleId = productState.activeModuleId;
  if (!countDailySession(moduleTitle.textContent)) return;
  showLessonView(moduleId);
});

moduleCompleteButton.addEventListener("click", completeActiveModule);

adventureMap.addEventListener("click", (event) => {
  const island = event.target.closest(".island-card");
  if (!island) return;

  openModule(island.dataset.island);
});

closeAiDialogButton.addEventListener("click", () => {
  aiDialog.close();
});

generateStoryButton.addEventListener("click", () => {
  const access = getCurrentAccess();
  if (!access.canGenerateAi) {
    storyOutput.textContent = "Дневной лимит сказок закончился. В Premium сказки будут безлимитными.";
    return;
  }

  const request = productCore.buildAiStoryRequest({
    ...productState.profile,
    ...productState.storyChoice,
  });
  productState.daily.aiGenerationsUsed += 1;
  saveProductState();
  renderProductShell();
  tellStory(buildMockStory(request));
});

repeatStoryButton.addEventListener("click", () => {
  if (!currentStoryText) {
    speak("Сначала выбери сказку.");
    return;
  }
  tellStory(currentStoryText);
});

// ── Математика: сложение до 10 ──

const mathGame = document.getElementById("math-game");
const mathGameOptions = document.getElementById("math-game-options");
const mathGameResult = document.getElementById("math-game-result");
const mathGameGuideText = document.getElementById("math-game-guide-text");
const mathDotsA = document.getElementById("math-dots-a");
const mathDotsB = document.getElementById("math-dots-b");

let mathGameMode = false;
let currentMathRound = null;

const dotEmoji = "🟡";

function renderDots(container, count) {
  container.innerHTML = "";
  for (let i = 0; i < count; i++) {
    const dot = document.createElement("span");
    dot.className = "math-dot";
    dot.textContent = dotEmoji;
    container.appendChild(dot);
  }
}

function showMathBrowseMode() {
  mathGameMode = false;
  currentMathRound = null;
  cancelSpeechQueue();
  mathGame.hidden = true;
  numbersFrame.hidden = false;
  setCharacterMood("happy");
}

function showMathGameMode() {
  cancelSpeechQueue();
  mathGameMode = true;
  currentMathRound = null;
  numbersFrame.hidden = true;
  numberGame.hidden = true;
  mathGame.hidden = false;
  mathGameResult.textContent = "";
  mathGameOptions.innerHTML = "";
  setTimeout(() => scrollSectionIntoView(mathGame), 80);
}

function buildMathRound() {
  if (!mathGameMode) return;
  const a = Math.floor(Math.random() * 6) + 1;
  const maxB = 10 - a;
  const b = Math.floor(Math.random() * Math.min(maxB, 5)) + 1;
  const answer = a + b;

  currentMathRound = { a, b, answer };
  mathGameResult.textContent = "";
  mathGameOptions.innerHTML = "";
  mathGameGuideText.textContent = `${a} + ${b} = ?`;

  renderDots(mathDotsA, a);
  renderDots(mathDotsB, b);

  const wrong = new Set([answer]);
  const distractors = [];
  while (distractors.length < 3) {
    const d = Math.floor(Math.random() * 11);
    if (!wrong.has(d)) { wrong.add(d); distractors.push(d); }
  }
  const options = shuffle([answer, ...distractors]);

  options.forEach((n) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "game-option number-game-option";
    btn.textContent = n;
    btn.setAttribute("aria-label", `Ответ ${n}`);

    btn.addEventListener("click", () => {
      const isCorrect = n === currentMathRound.answer;
      mathGameOptions.querySelectorAll(".game-option").forEach((o) => o.classList.remove("is-target"));
      btn.classList.add(isCorrect ? "correct" : "wrong");

      if (isCorrect) {
        mathGameResult.textContent = "Правильно!";
        setCharacterMood("celebrate");
        moveMascotToElement(btn, "celebrate", "Молодец!", 3200);
        const cheerIndex = Math.floor(Math.random() * cheerPhrases.length);
        playSequence(
          [phraseAudio[`cheer-${cheerIndex}`], phraseAudio.budet, buildNumberAudioPath(n)],
          cheerPhrases[cheerIndex],
          buildMathRound,
        );
      } else {
        mathGameResult.textContent = "Не то, подумай ещё!";
        setCharacterMood("oops");
        moveMascotToElement(btn, "oops", "Не то!", 1600);
        playSequence(
          [phraseAudio.repeatTry, buildNumberAudioPath(currentMathRound.a), phraseAudio.plus,
           buildNumberAudioPath(currentMathRound.b), phraseAudio["skolko-budet"]],
          `Попробуй ещё: ${currentMathRound.a} + ${currentMathRound.b} = ?`,
        );
        setTimeout(() => btn.classList.remove("wrong"), 500);
      }
    });

    mathGameOptions.appendChild(btn);
  });

  setTimeout(() => {
    playSequence(
      [buildNumberAudioPath(a), phraseAudio.plus, buildNumberAudioPath(b), phraseAudio["skolko-budet"]],
      `${a} + ${b} = ?`,
    );
  }, 300);
}

document.getElementById("start-math-game").addEventListener("click", () => {
  showMathGameMode();
  setCharacterMood("happy");
  window.lumi3d?.setReaction("Считаем!", 1800);
  buildMathRound();
});

document.getElementById("stop-math-game-button").addEventListener("click", () => {
  showMathBrowseMode();
});

document.getElementById("repeat-math-game-button").addEventListener("click", () => {
  if (!mathGameMode || !currentMathRound) return;
  const { a, b } = currentMathRound;
  setCharacterMood("thinking");
  playSequence(
    [buildNumberAudioPath(a), phraseAudio.plus, buildNumberAudioPath(b), phraseAudio["skolko-budet"]],
    `${a} + ${b} = ?`,
  );
});

// ── Цифры ──

const numbersFrame = document.getElementById("numbers-frame");
const numberGame = document.getElementById("number-game");
const numberGameTask = document.getElementById("number-game-task");
const numberGameOptions = document.getElementById("number-game-options");
const numberGameResult = document.getElementById("number-game-result");
const numberGuideText = document.getElementById("number-guide-text");
const numberGameGuideText = document.getElementById("number-game-guide-text");

let numberGameMode = false;
let currentNumberRound = null;

function buildNumberAudioPath(n) {
  return `assets/audio/numbers/${n}.mp3`;
}

function buildNumberPromptPath(n) {
  return `assets/audio/number-prompts/${n}.mp3`;
}

function speakNumber(n) {
  cancelSpeechQueue();
  document.querySelectorAll(".number-card").forEach((b) => b.classList.remove("is-active"));
  const btn = document.querySelector(`.number-card[data-n="${n}"]`);
  if (btn) btn.classList.add("is-active");
  setCharacterMood("thinking");
  numberGuideText.textContent = `Цифра ${n}.`;
  window.lumi3d?.setReaction(String(n), 1400);
  playAudio(buildNumberAudioPath(n), Math.min(speechRate, 0.9));
}

function renderNumbers() {
  const grid = document.getElementById("numbers-grid");
  const maxNumber = getMaxNumberForAge();
  grid.innerHTML = "";
  for (let i = 0; i <= maxNumber; i++) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "number-card";
    btn.dataset.n = i;
    btn.textContent = i;
    btn.addEventListener("click", () => speakNumber(i));
    grid.appendChild(btn);
  }
}

function showNumberBrowseMode() {
  numberGameMode = false;
  currentNumberRound = null;
  cancelSpeechQueue();
  numbersFrame.hidden = false;
  numberGame.hidden = true;
  setCharacterMood("happy");
}

function showNumberGameMode() {
  cancelSpeechQueue();
  numberGameMode = true;
  currentNumberRound = null;
  numbersFrame.hidden = true;
  numberGame.hidden = false;
  numberGameResult.textContent = "";
  numberGameOptions.innerHTML = "";
  setTimeout(() => scrollSectionIntoView(numberGame), 80);
}

function buildNumberRound() {
  if (!numberGameMode) return;
  const maxNumber = getMaxNumberForAge();
  const answer = Math.floor(Math.random() * (maxNumber + 1));
  const all = Array.from({ length: maxNumber + 1 }, (_, i) => i);
  const distractors = shuffle(all.filter((n) => n !== answer)).slice(0, 3);
  const options = shuffle([answer, ...distractors]);

  currentNumberRound = answer;
  numberGameTask.textContent = `Найди цифру ${answer}!`;
  numberGameGuideText.textContent = "Слушай и найди нужную цифру.";
  numberGameResult.textContent = "";
  numberGameOptions.innerHTML = "";

  options.forEach((n) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "game-option number-game-option";
    btn.textContent = n;
    btn.setAttribute("aria-label", `Цифра ${n}`);

    btn.addEventListener("click", () => {
      const isCorrect = n === currentNumberRound;
      numberGameOptions.querySelectorAll(".number-game-option").forEach((o) => o.classList.remove("is-target"));
      btn.classList.add(isCorrect ? "correct" : "wrong");

      if (isCorrect) {
        numberGameResult.textContent = "Правильно!";
        setCharacterMood("celebrate");
        moveMascotToElement(btn, "celebrate", "Молодец!", 3200);
        const cheerIndex = Math.floor(Math.random() * cheerPhrases.length);
        playSequence(
          [phraseAudio[`cheer-${cheerIndex}`], phraseAudio.eto, buildNumberAudioPath(n)],
          cheerPhrases[cheerIndex],
          buildNumberRound,
        );
      } else {
        numberGameResult.textContent = "Не то, попробуй ещё!";
        setCharacterMood("oops");
        moveMascotToElement(btn, "oops", "Не то!", 1600);
        playSequence(
          [phraseAudio.repeatTry, buildNumberPromptPath(currentNumberRound)],
          `Попробуй ещё! Найди цифру ${currentNumberRound}!`,
        );
        setTimeout(() => btn.classList.remove("wrong"), 500);
      }
    });

    numberGameOptions.appendChild(btn);
  });

  setTimeout(() => {
    playSequence(
      [buildNumberPromptPath(answer)],
      `Найди цифру ${answer}!`,
    );
  }, 300);
}

document.getElementById("start-number-game").addEventListener("click", () => {
  showNumberGameMode();
  setCharacterMood("happy");
  window.lumi3d?.setReaction("Найди цифру!", 1800);
  buildNumberRound();
});

document.getElementById("stop-number-game-button").addEventListener("click", () => {
  showNumberBrowseMode();
  numberGuideText.textContent = "Нажми на цифру. Я скажу, как она называется.";
});

document.getElementById("repeat-number-game-button").addEventListener("click", () => {
  if (!numberGameMode || currentNumberRound === null) return;
  setCharacterMood("thinking");
  playSequence(
    [buildNumberPromptPath(currentNumberRound)],
    `Найди цифру ${currentNumberRound}!`,
  );
});

restoreProgress();
applySpeedUI();
renderLetters();
renderNumbers();
updateProgress();
setBubble("Нажми кнопку начать");
setGuideText("Нажми на букву. Я скажу, как она звучит.");
window.lumi3d?.moveHome();
if (!productState.onboardingComplete) {
  window.setTimeout(openOnboardingDialog, 500);
}

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js").catch(() => {});
  });
}
