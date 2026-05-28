const test = require("node:test");
const assert = require("node:assert/strict");

const {
  getAgeTrack,
  getDailyAccess,
  buildAiStoryRequest,
  buildLearningPath,
  getModuleStatuses,
  getRewardForProgress,
  normalizeCompanion,
  updateDailyHabit,
  normalizeProfile,
} = require("../product-core.js");

test("getAgeTrack maps preschool ages to learning tracks", () => {
  assert.deepEqual(getAgeTrack(3), {
    age: 3,
    label: "3 года",
    focus: "Звуки, картинки, повторение",
    modules: ["letters", "pictures", "numbers"],
  });

  assert.deepEqual(getAgeTrack(6), {
    age: 6,
    label: "5-6 лет",
    focus: "Слоги, первые слова, счёт и логика",
    modules: ["letters", "syllables", "words", "numbers", "pictures", "animals", "logic"],
  });
});

test("getDailyAccess keeps every profile unlimited during product testing", () => {
  const freeAccess = getDailyAccess({
    plan: "free",
    sessionsUsed: 3,
    aiGenerationsUsed: 1,
  });

  assert.equal(freeAccess.plan, "free");
  assert.equal(freeAccess.sessionsLeft, Infinity);
  assert.equal(freeAccess.aiGenerationsLeft, Infinity);
  assert.equal(freeAccess.canStartSession, true);
  assert.equal(freeAccess.canGenerateAi, true);

  const paidAccess = getDailyAccess({
    plan: "paid",
    sessionsUsed: 99,
    aiGenerationsUsed: 99,
  });

  assert.equal(paidAccess.sessionsLeft, Infinity);
  assert.equal(paidAccess.aiGenerationsLeft, Infinity);
  assert.equal(paidAccess.canStartSession, true);
  assert.equal(paidAccess.canGenerateAi, true);

  const ownerAccess = getDailyAccess({
    role: "owner",
    plan: "free",
    sessionsUsed: 99,
    aiGenerationsUsed: 99,
  });

  assert.equal(ownerAccess.plan, "owner");
  assert.equal(ownerAccess.sessionsLeft, Infinity);
  assert.equal(ownerAccess.aiGenerationsLeft, Infinity);
  assert.equal(ownerAccess.canStartSession, true);
  assert.equal(ownerAccess.canGenerateAi, true);
});

test("buildAiStoryRequest creates a safe structured request without free prompt text", () => {
  assert.deepEqual(buildAiStoryRequest({
    childName: " Миша ",
    age: 4,
    interests: ["динозавры", "машинки"],
    hero: "dragon",
    place: "space",
    mood: "funny",
    lesson: "letter",
  }), {
    mode: "story",
    childName: "Миша",
    age: 4,
    interests: ["динозавры", "машинки"],
    hero: "dragon",
    place: "space",
    mood: "funny",
    lesson: "letter",
    safety: "closed-choice-child-flow",
  });

  assert.equal(buildAiStoryRequest({ hero: "raw prompt" }).hero, "lion");
});

test("normalizeProfile keeps profile useful with minimal parent input", () => {
  assert.deepEqual(normalizeProfile({
    childName: "",
    age: "5",
    interests: "динозавры, космос, музыка",
  }), {
    childName: "Ребёнок",
    age: 5,
    interests: ["динозавры", "космос", "музыка"],
  });
});

test("buildLearningPath creates an age and goal based route", () => {
  const path = buildLearningPath({
    age: 3,
    learningGoal: "letters",
    interests: ["динозавры"],
  });

  assert.equal(path[0].id, "letters");
  assert.equal(path[1].id, "pictures");
  assert.equal(path[2].id, "numbers");
  assert.equal(path.some((module) => module.id === "animals"), true);
  assert.equal(path.some((module) => module.id === "syllables"), false);
});

test("getModuleStatuses unlocks only the next unfinished module", () => {
  const path = [
    { id: "letters" },
    { id: "numbers" },
    { id: "animals" },
  ];

  assert.deepEqual(getModuleStatuses(path, []), [
    { id: "letters", status: "current" },
    { id: "numbers", status: "locked" },
    { id: "animals", status: "locked" },
  ]);

  assert.deepEqual(getModuleStatuses(path, ["letters"]), [
    { id: "letters", status: "complete" },
    { id: "numbers", status: "current" },
    { id: "animals", status: "locked" },
  ]);
});

test("updateDailyHabit increments streak for consecutive practice and burns it after missed days", () => {
  assert.deepEqual(updateDailyHabit({
    lastPracticeDate: "2026-05-27",
    currentDate: "2026-05-28",
    streak: 2,
    completedToday: false,
  }), {
    lastPracticeDate: "2026-05-28",
    streak: 3,
    completedToday: true,
    streakBurned: false,
  });

  assert.deepEqual(updateDailyHabit({
    lastPracticeDate: "2026-05-25",
    currentDate: "2026-05-28",
    streak: 4,
    completedToday: false,
  }), {
    lastPracticeDate: "2026-05-28",
    streak: 1,
    completedToday: true,
    streakBurned: true,
  });
});

test("getRewardForProgress gives child-friendly collectible rewards", () => {
  assert.deepEqual(getRewardForProgress({ completedModules: 1, streak: 1 }), {
    emoji: "🦁",
    title: "Наклейка Барри",
  });

  assert.deepEqual(getRewardForProgress({ completedModules: 2, streak: 3 }), {
    emoji: "🎁",
    title: "Сундук с сюрпризом",
  });
});

test("normalizeCompanion keeps hero selection inside safe companions", () => {
  assert.deepEqual(normalizeCompanion("robot"), {
    id: "robot",
    name: "Роби",
    emoji: "🤖",
    voiceIntro: "Роби будет проходить задания вместе с тобой.",
  });

  assert.equal(normalizeCompanion("unknown").id, "lion");
});
