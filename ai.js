"use strict";

/**
 * Placeholder AI module for elder voice notes → weekly family update.
 *
 * Default path: deterministic mock plus simple keyword flags
 * (dizziness, blood pressure) on the sample transcripts. No network calls.
 *
 * To swap in a real model (speech-to-text + summary + alerts):
 *   1. Set AI_API_KEY in the environment (see .env.example).
 *   2. Implement the marked section in callRealModel() below.
 */

const DAY_SUMMARY = {
  "2026-11-24": { health: "沒有不適", daily: "公園散步，遇到林太太", healthTone: null, moodTone: null },
  "2026-11-25": { health: "膝蓋酸，有按時吃藥", daily: "煮湯，看家人照片", healthTone: "warn", moodTone: null },
  "2026-11-26": { health: "食欲尚可，有喝水", daily: "沒出門，在家聽廣播", healthTone: null, moodTone: null },
  "2026-11-27": { health: "頭暈，自測血壓約 158", daily: "不敢出門，藥有吃", healthTone: "danger", moodTone: "warn" },
  "2026-11-28": { health: "頭暈消了，未再量血壓", daily: "隔壁送水果，吃了橘子", healthTone: null, moodTone: null },
};

function mockTransform(input) {
  const notes = (input && input.notes) || [];
  const days = notes.map((note) => {
    const extras = DAY_SUMMARY[note.date] || { health: "—", daily: "—", healthTone: null, moodTone: null };
    return {
      day: note.day,
      date: note.date,
      mood: note.mood,
      moodTone: extras.moodTone,
      health: extras.health,
      healthTone: extras.healthTone,
      daily: extras.daily,
    };
  });
  return {
    person: (input && input.person) || "陳媽媽",
    period: "2026-11-24 至 2026-11-28",
    timezone: "Asia/Taipei",
    overview:
      "這一周前半段大致穩定，有散步、有吃藥，也有想念家人。週四出現頭暈和自測血壓偏高，已在下面單獨標出。",
    alert: {
      title: "週四 11/27 · 頭暈與血壓",
      body:
        "範例日記裡，陳媽媽說晚上睡不好、頭有點暈，早上自測血壓約 158，並且不敢出門。週五頭暈有消，但沒再量血壓。這不是醫療建議，只是把語句裡的異常標給家人看。",
    },
    days,
    noteToFamily:
      "陳媽媽這一周最常提的是你們和孫子的照片。週二、週三都有看照片，也直說想你們。除了留意週四那次血壓，也可以回一張照片或打一通電話。",
    provider: "mock",
  };
}

async function callRealModel(input) {
  // === SWAP IN A REAL MODEL HERE ===
  // Use process.env.AI_API_KEY to transcribe and summarize input.notes.
  console.warn(
    "AI_API_KEY is set, but callRealModel() is still a stub. Returning mock output.",
  );
  const result = mockTransform(input);
  result.provider = "mock-stub-with-key";
  return result;
}

async function transform(input) {
  if (process.env.AI_API_KEY) {
    return callRealModel(input);
  }
  return mockTransform(input);
}

module.exports = { transform };
