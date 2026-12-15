const MIN_RATING = 0;
const MAX_RATING = 10;

export const normalizeRating = (value) => {
  const rating = Number(value);
  if (!Number.isFinite(rating)) return MIN_RATING;
  return Math.min(MAX_RATING, Math.max(MIN_RATING, rating));
};

export const requireAiRating = (value, label) => {
  if (
    typeof value !== "number" ||
    !Number.isFinite(value) ||
    value < MIN_RATING ||
    value > MAX_RATING
  ) {
    throw new RangeError(
      `AI returned an invalid ${label} score; expected a number from 0 to 10.`,
    );
  }
  return value;
};

export const calculateQuestionScore = ({
  confidence,
  communication,
  correctness,
}) =>
  Number(
    (
      (normalizeRating(confidence) +
        normalizeRating(communication) +
        normalizeRating(correctness)) /
      3
    ).toFixed(1),
  );

export const calculateInterviewScore = (questions) =>
  questions.length
    ? Number(
        (
          questions.reduce(
            (total, question) => total + calculateQuestionScore(question),
            0,
          ) / questions.length
        ).toFixed(1),
      )
    : 0;
