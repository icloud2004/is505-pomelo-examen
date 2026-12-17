export function usagePercent(minutes, budgetHours) {
  return Math.round(100 * minutes / (60 * budgetHours))
}

export function budgetStatus(percent) {
  if (percent > 100) return {label: 'Presupuesto superado', tone: 'over'}
  if (percent >= 80) return {label: 'Cerca del límite', tone: 'near'}
  return {label: 'Dentro del presupuesto', tone: 'ok'}
}
