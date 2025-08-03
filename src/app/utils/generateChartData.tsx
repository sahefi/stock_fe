 
export function generateChartData(days: number): { label: string; value: number }[] {
  const now = new Date()
  const data: { label: string; value: number }[] = []

  const groupSize = Math.ceil(days / 9) // ex: 30 hari → group per 3–4 hari

  for (let i = 0; i < 9; i++) {
    const startDate = new Date(now)
    startDate.setDate(now.getDate() - (days - i * groupSize))
    const label = `${startDate.getMonth() + 1}/${startDate.getDate()}`

    // Dummy value: acak log scale
    const value = Math.floor(Math.pow(10, Math.random() * 6 + 1)) // 10 - 1.000.000

    data.push({ label, value })
  }

  return data
}
