export const analyzeText = (text) => {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  const characters = text.length;
  const paragraphs = text.split("\n").filter(Boolean).length;

  return {
    words,
    characters,
    paragraphs,
    readingTime: Math.ceil(words / 200)
  };
};