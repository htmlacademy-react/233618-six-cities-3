const calcRatingPercent = (rating: number) =>
  ((Math.round(rating) / 5) * 100).toString();

const getRandomElement = <T>(items: readonly T[]): T | undefined => {
  if (items.length === 0) {
    return undefined;
  }
  const randomIndex = Math.floor(Math.random() * items.length);
  return items[randomIndex];
};

export { calcRatingPercent, getRandomElement };
