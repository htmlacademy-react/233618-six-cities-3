const calcRatingPercent = (rating: number) =>
  ((Math.round(rating) / 5) * 100).toString();

export { calcRatingPercent };
