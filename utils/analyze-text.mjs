const segmenter = new Intl.Segmenter("en", { granularity: "word" });
const wordsPerMinute = 220;

/** @param {string} text */
export function analyzeText(text) {
  let words = 0;

  for (const segment of segmenter.segment(text)) {
    if (segment.isWordLike) words += 1;
  }

  return {
    words,
    characters: Array.from(text).length,
    readingSeconds: Math.ceil((words / wordsPerMinute) * 60),
  };
}
