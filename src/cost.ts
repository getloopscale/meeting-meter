export function calculateCost(participants: number, rate: number, seconds: number) {
  return participants * rate * seconds / 3600
}
