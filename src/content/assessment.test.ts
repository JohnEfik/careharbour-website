import { expect, test } from 'vitest'
import { band, summarize } from './assessment'

test('bands change at the documented totals', () => {
  expect([0, 7, 8, 15, 16, 23, 24, 32].map(band)).toEqual([
    'Lower reported support needs', 'Lower reported support needs',
    'Some reported support needs', 'Some reported support needs',
    'Elevated reported support needs', 'Elevated reported support needs',
    'High reported support needs', 'High reported support needs',
  ])
})

test('a single rating of 4 is flagged even when the total is low', () => {
  expect(summarize([0, 0, 4, 0, 0, 0, 0, 0])).toEqual({ total: 4, band: 'Lower reported support needs', urgent: [2], highest: [2] })
})

test('all tied highest areas are listed, and none when every rating is 0', () => {
  expect(summarize([3, 2, 3, 0, 1, 0, 0, 0]).highest).toEqual([0, 2])
  expect(summarize(Array(8).fill(0)).highest).toEqual([])
})

test('the maximum total is 32', () => expect(summarize(Array(8).fill(4)).total).toBe(32))
