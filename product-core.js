const AGE_TRACKS = [
  {
    min: 3,
    max: 3,
    label: "3 года",
    focus: "Звуки, картинки, повторение",
    modules: ["letters", "pictures", "numbers"],
  },
  {
    min: 4,
    max: 4,
    label: "4 года",
    focus: "Буквы, цифры, выбор картинки",
    modules: ["letters", "pictures", "numbers", "memory"],
  },
  {
    min: 5,
    max: 6,
    label: "5-6 лет",
    focus: "Слоги, первые слова, счёт и логика",
    modules: ["letters", "syllables", "words", "numbers", "pictures", "animals", "logic"],
  },
];

const FREE_DAILY_LIMITS = {
  sessions: 3,
  aiGenerations: 2,
};

const SAFE_AI_CHOICES = {
  hero: ["lion", "dragon", "robot", "princess", "dino"],
  place: ["forest", "space", "castle", "sea", "city"],
  mood: ["funny", "calm", "brave", "kind"],
  lesson: ["letter", "number", "kindness", "memory"],
};

const MODULE_LIBRARY = {
  letters: {
    id: "letters",
    title: "Остров букв",
    shortTitle: "Буквы",
    description: "Учимся узнавать буквы и звуки",
    emoji: "🔤",
    lessonTarget: "Открыть 5 букв",
  },
  pictures: {
    id: "pictures",
    title: "Картинки и слова",
    shortTitle: "Картинки",
    description: "Слушаем слова и выбираем картинки",
    emoji: "🖼️",
    lessonTarget: "Найти 5 картинок",
  },
  numbers: {
    id: "numbers",
    title: "Остров цифр",
    shortTitle: "Цифры",
    description: "Считаем и выбираем числа",
    emoji: "🔢",
    lessonTarget: "Узнать 5 цифр",
  },
  animals: {
    id: "animals",
    title: "Звериная поляна",
    shortTitle: "Животные",
    description: "Животные, звуки и первые слова",
    emoji: "🦊",
    lessonTarget: "Собрать 5 зверей",
  },
  family: {
    id: "family",
    title: "Семейный домик",
    shortTitle: "Семья",
    description: "Мама, папа, дом и добрые слова",
    emoji: "🏠",
    lessonTarget: "Выучить 5 слов",
  },
  syllables: {
    id: "syllables",
    title: "Слоговая тропа",
    shortTitle: "Слоги",
    description: "Соединяем звуки в слоги",
    emoji: "🧩",
    lessonTarget: "Собрать 5 слогов",
  },
  words: {
    id: "words",
    title: "Первые слова",
    shortTitle: "Слова",
    description: "Собираем короткие слова",
    emoji: "📚",
    lessonTarget: "Собрать 3 слова",
  },
  logic: {
    id: "logic",
    title: "Логика и память",
    shortTitle: "Логика",
    description: "Ищем пары, порядок и отличия",
    emoji: "🧠",
    lessonTarget: "Пройти 3 задачки",
  },
  stories: {
    id: "stories",
    title: "Сказочная мастерская",
    shortTitle: "Сказки",
    description: "Слушаем сказки по интересам",
    emoji: "📖",
    lessonTarget: "Послушать сказку",
  },
};

const COMPANIONS = {
  lion: {
    id: "lion",
    name: "Барри",
    emoji: "🦁",
    voiceIntro: "Барри будет проходить задания вместе с тобой.",
  },
  robot: {
    id: "robot",
    name: "Роби",
    emoji: "🤖",
    voiceIntro: "Роби будет проходить задания вместе с тобой.",
  },
  dino: {
    id: "dino",
    name: "Дино",
    emoji: "🦖",
    voiceIntro: "Дино будет проходить задания вместе с тобой.",
  },
  fox: {
    id: "fox",
    name: "Лисёнок",
    emoji: "🦊",
    voiceIntro: "Лисёнок будет проходить задания вместе с тобой.",
  },
};

function clampAge(age) {
  const numericAge = Number(age);
  if (!Number.isFinite(numericAge)) return 4;
  return Math.min(Math.max(Math.round(numericAge), 3), 6);
}

function getAgeTrack(age) {
  const normalizedAge = clampAge(age);
  const track = AGE_TRACKS.find((item) => normalizedAge >= item.min && normalizedAge <= item.max) || AGE_TRACKS[1];

  return {
    age: normalizedAge,
    label: track.label,
    focus: track.focus,
    modules: [...track.modules],
  };
}

function normalizeInterests(interests) {
  const list = Array.isArray(interests)
    ? interests
    : String(interests || "").split(",");

  return list
    .map((item) => String(item).trim())
    .filter(Boolean)
    .slice(0, 5);
}

function normalizeProfile(profile = {}) {
  const childName = String(profile.childName || "").trim() || "Ребёнок";

  return {
    childName,
    age: clampAge(profile.age),
    interests: normalizeInterests(profile.interests),
  };
}

function getDailyAccess({ role = "user", plan = "free", sessionsUsed = 0, aiGenerationsUsed = 0 } = {}) {
  return {
    plan: role === "owner" ? "owner" : plan,
    sessionsLeft: Infinity,
    aiGenerationsLeft: Infinity,
    canStartSession: true,
    canGenerateAi: true,
  };
}

function safeChoice(kind, value) {
  const allowed = SAFE_AI_CHOICES[kind];
  return allowed.includes(value) ? value : allowed[0];
}

function buildAiStoryRequest(input = {}) {
  const profile = normalizeProfile(input);

  return {
    mode: "story",
    childName: profile.childName,
    age: profile.age,
    interests: profile.interests,
    hero: safeChoice("hero", input.hero),
    place: safeChoice("place", input.place),
    mood: safeChoice("mood", input.mood),
    lesson: safeChoice("lesson", input.lesson),
    safety: "closed-choice-child-flow",
  };
}

function uniqueModules(ids) {
  return ids.filter((id, index) => ids.indexOf(id) === index && MODULE_LIBRARY[id]);
}

function buildLearningPath({ age = 4, learningGoal = "habit", interests = [] } = {}) {
  const normalizedAge = clampAge(age);
  const normalizedInterests = normalizeInterests(interests);
  const hasAnimalInterest = normalizedInterests.some((item) =>
    ["животные", "динозавры", "звери", "кошки", "собаки"].some((keyword) => item.toLowerCase().includes(keyword)));
  const baseByAge = normalizedAge <= 3
    ? ["letters", "pictures", "numbers", "animals", "family", "stories"]
    : normalizedAge === 4
      ? ["letters", "pictures", "numbers", "animals", "family", "stories"]
      : ["letters", "syllables", "words", "numbers", "pictures", "animals", "logic", "stories"];
  const goalFirst = {
    habit: [],
    letters: ["letters", "pictures"],
    school: ["letters", "numbers", "logic"],
    speech: ["pictures", "family", "animals"],
  }[learningGoal] || [];
  const interestModules = hasAnimalInterest ? ["animals"] : [];

  return uniqueModules([...goalFirst, ...baseByAge, ...interestModules])
    .map((id) => ({ ...MODULE_LIBRARY[id] }));
}

function getModuleStatuses(path, completedModuleIds = []) {
  const completed = new Set(completedModuleIds);
  let currentAssigned = false;

  return path.map((module) => {
    if (completed.has(module.id)) {
      return { id: module.id, status: "complete" };
    }
    if (!currentAssigned) {
      currentAssigned = true;
      return { id: module.id, status: "current" };
    }
    return { id: module.id, status: "locked" };
  });
}

function dateDiffDays(previousDate, currentDate) {
  const previous = Date.parse(`${previousDate}T00:00:00Z`);
  const current = Date.parse(`${currentDate}T00:00:00Z`);
  if (!Number.isFinite(previous) || !Number.isFinite(current)) return 999;
  return Math.round((current - previous) / 86400000);
}

function updateDailyHabit({ lastPracticeDate = "", currentDate, streak = 0, completedToday = false } = {}) {
  if (!currentDate) {
    throw new Error("currentDate is required");
  }
  if (completedToday && lastPracticeDate === currentDate) {
    return { lastPracticeDate, streak, completedToday, streakBurned: false };
  }

  const diff = lastPracticeDate ? dateDiffDays(lastPracticeDate, currentDate) : 0;
  const streakBurned = diff > 1;
  const nextStreak = diff === 1 ? Number(streak || 0) + 1 : 1;

  return {
    lastPracticeDate: currentDate,
    streak: nextStreak,
    completedToday: true,
    streakBurned,
  };
}

function getRewardForProgress({ completedModules = 0, streak = 0 } = {}) {
  if (Number(streak) >= 3) {
    return { emoji: "🎁", title: "Сундук с сюрпризом" };
  }
  if (Number(completedModules) >= 2) {
    return { emoji: "🖼️", title: "Новая картинка" };
  }
  return { emoji: "🦁", title: "Наклейка Барри" };
}

function normalizeCompanion(companionId) {
  const companion = COMPANIONS[companionId] || COMPANIONS.lion;
  return { ...companion };
}

const BukvikProductCore = {
  FREE_DAILY_LIMITS,
  SAFE_AI_CHOICES,
  MODULE_LIBRARY,
  COMPANIONS,
  getAgeTrack,
  getDailyAccess,
  buildAiStoryRequest,
  buildLearningPath,
  getModuleStatuses,
  getRewardForProgress,
  normalizeCompanion,
  updateDailyHabit,
  normalizeProfile,
};

if (typeof module !== "undefined" && module.exports) {
  module.exports = BukvikProductCore;
}

if (typeof window !== "undefined") {
  window.BukvikProductCore = BukvikProductCore;
}
