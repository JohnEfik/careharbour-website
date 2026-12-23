/** Scoring rules from section 5 of the website content document. */
export const scale = [
  ['No support needed', 'I am managing this area well.'],
  ['Mild support needed', 'Some information or minor assistance may be helpful.'],
  ['Moderate support needed', 'I could benefit from more support or resources.'],
  ['Significant support needed', "I'm experiencing considerable difficulty in this area."],
  ['Urgent support needed', 'I need timely or immediate assistance in this area.'],
] as const

export const maxScore = 32

export function band(total: number) {
  if (total <= 7) return 'Lower reported support needs'
  if (total <= 15) return 'Some reported support needs'
  if (total <= 23) return 'Elevated reported support needs'
  return 'High reported support needs'
}

/** Ratings are 0 to 4, in the order of the eight areas. Urgent areas are reported on their own, whatever the total. */
export function summarize(ratings: number[]) {
  const total = ratings.reduce((a, b) => a + b, 0)
  const top = Math.max(...ratings)
  const at = (n: number) => ratings.flatMap((r, i) => (r === n ? [i] : []))
  return { total, band: band(total), urgent: at(4), highest: top > 0 ? at(top) : [] }
}
