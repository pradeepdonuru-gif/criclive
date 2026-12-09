/**
 * Derives consistent cricket stats from total legal balls bowled.
 * @param {number} totalRuns - Current team score (e.g., 60)
 * @param {number} totalLegalBalls - Total valid deliveries bowled (e.g., 116 for 19.2 overs)
 */
export function calculateMatchStats(totalRuns, totalLegalBalls) {
  const completedOvers = Math.floor(totalLegalBalls / 6);
  const ballsInCurrentOver = totalLegalBalls % 6;

  // Format as "19.2"
  const formattedOvers = `${completedOvers}.${ballsInCurrentOver}`;

  // True overs in decimal (e.g., 116 / 6 = 19.333...)
  const trueOvers = totalLegalBalls / 6;

  // Current Run Rate (60 / 19.333 = 3.10)
  const crr = trueOvers > 0 ? (totalRuns / trueOvers).toFixed(2) : "0.00";

  // Active over number (e.g., 19.2 overs means Over 20 is currently in progress)
  const currentOverNumber = completedOvers + 1;

  return {
    formattedOvers,
    crr,
    currentOverNumber,
    ballsInCurrentOver,
  };
}
