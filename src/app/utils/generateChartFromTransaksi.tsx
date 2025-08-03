 
import { format, subDays, isAfter, parseISO } from 'date-fns'

export function generateChartFromTransaksi(list: any[], days: number) {
  const now = new Date()
  const groupSize = Math.ceil(days / 9)

  const buckets: { label: string; value: number }[] = []

  for (let i = 0; i < 9; i++) {
    const start = subDays(now, days - i * groupSize)
    const end = subDays(now, days - (i + 1) * groupSize)

    const filtered = list.filter((item) => {
      const date = parseISO(item.created_at)
      return date >= end && date <= start
    })

    buckets.push({
      label: format(start, 'MM/dd'),
      value: filtered.length,
    })
  }

  return buckets
}
