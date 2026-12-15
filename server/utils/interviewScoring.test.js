import assert from "node:assert/strict";
import test from "node:test";
import {
  calculateInterviewScore,
  calculateQuestionScore,
  normalizeRating,
  requireAiRating,
} from "./interviewScoring.js";

test("question scores are the mean of the three ratings, not their sum", () => {
  assert.equal(
    calculateQuestionScore({
      confidence: 9,
      communication: 8.3,
      correctness: 9.5,
      score: 28,
    }),
    8.9,
  );
});

test("interview scores remain in the 0-10 range", () => {
  assert.equal(
    calculateInterviewScore([
      { confidence: 10, communication: 10, correctness: 10 },
      { confidence: 0, communication: 0, correctness: 0 },
    ]),
    5,
  );
  assert.equal(calculateInterviewScore([]), 0);
});

test("stored ratings are bounded and AI ratings outside the range are rejected", () => {
  assert.equal(normalizeRating(28), 10);
  assert.equal(normalizeRating(-2), 0);
  assert.throws(() => requireAiRating(28, "confidence"), RangeError);
  assert.throws(() => requireAiRating("9", "confidence"), RangeError);
});
