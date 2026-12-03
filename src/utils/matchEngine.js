
const purposeKeywords = {
  business: [
    "sedan", "luxury", "executive", "bmw", "mercedes", "audi"
  ],

  family: [
    "suv", "mpv", "fortuner", "innova", "range rover"
  ],

  wedding: [
    "luxury", "premium", "mercedes", "rolls", "bentley"
  ],

  adventure: [
    "suv", "4x4", "fortuner", "defender", "thar"
  ],

  airport: [
    "sedan", "suv", "executive", "innova"
  ],

  leisure: [
    "sports", "convertible", "porsche", "luxury"
  ]
};

export function recommendCars(cars, preferences) {
  const budget = Number(preferences.budget);
  const passengers = Number(preferences.passengers);

  return cars
    .map((car) => {
      const price = Number(car.price);

      const seats = parseInt(
        car.seats ?? car.capacity ?? 0,
        10
      );

      const dailyPrice =
        price +
        (preferences.rentalType === "Chauffeur Driven"
          ? 1500
          : 0);

      // Reject cars outside the customer's requirements
      if (
        !Number.isFinite(price) ||
        !Number.isFinite(seats) ||
        dailyPrice > budget ||
        seats < passengers
      ) {
        return null;
      }

      let score = 0;
      const reasons = [];

      const description = [
        car.name,
        car.category,
        car.brand,
        car.description
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      // Budget compatibility: maximum 35 points
      score += 35;
      reasons.push("Within your daily budget");

      // Passenger compatibility: maximum 25 points
      score += 25;
      reasons.push("Suitable passenger capacity");

      // Journey purpose: maximum 30 points
      const keywords =
        purposeKeywords[preferences.purpose] || [];

      const purposeMatch = keywords.some(
        (keyword) => description.includes(keyword)
      );

      if (purposeMatch) {
        score += 30;
        reasons.push("Ideal for your journey purpose");
      } else {
        score += 10;
      }

      // Budget efficiency: maximum 10 points
      const savings = (budget - dailyPrice) / budget;

      score += Math.round(
        Math.min(10, savings * 20)
      );

      if (savings >= 0.2) {
        reasons.push("Excellent value for your budget");
      }

      return {
        ...car,
        matchScore: Math.min(100, score),
        estimatedDailyPrice: dailyPrice,
        matchReasons: reasons
      };
    })
    .filter(Boolean)
    .sort(
      (a, b) =>
        b.matchScore - a.matchScore ||
        a.estimatedDailyPrice - b.estimatedDailyPrice
    )
    .slice(0, 3);
}
