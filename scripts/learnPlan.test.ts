import assert from 'node:assert/strict'
import test from 'node:test'
import {
  budgetTotal,
  clampDays,
  emptyBudget,
  moneyAmount,
  parsePlan,
  sanitizeMoneyInput,
  withDays,
} from '../src/lib/learnPlan.ts'

test('corrupt JSON starts a blank plan', () => {
  const loaded = parsePlan('{')
  assert.equal(loaded.corrupt, true)
  assert.equal(loaded.plan.days, 1)
  assert.equal(loaded.plan.placeSlug, '')
})

test('an older sheet keeps the place, days, checks, and note', () => {
  const loaded = parsePlan(
    JSON.stringify({
      placeSlug: 'bombo-headland',
      days: '6',
      notes: 'จดจุดนัด',
      checks: { days: true, budget: 'no' },
    }),
  )
  assert.equal(loaded.corrupt, false)
  assert.equal(loaded.plan.placeSlug, 'bombo-headland')
  assert.equal(loaded.plan.days, 6)
  assert.equal(loaded.plan.checks.days, true)
  assert.equal(loaded.plan.activities[0]?.[0]?.note, 'จดจุดนัด')
  assert.equal(loaded.plan.activities.length >= 6, true)
})

test('days stay between 1 and 30', () => {
  assert.equal(clampDays('0'), 1)
  assert.equal(clampDays('40'), 30)
  assert.equal(clampDays(''), 1)
  const grown = withDays(
    {
      placeSlug: '',
      days: 1,
      activities: [[{ id: 'a', time: '', title: 'ดูพระอาทิตย์ขึ้น', note: '' }]],
      checks: {},
      customChecks: [],
      currency: 'THB',
      budget: emptyBudget(),
    },
    3,
  )
  assert.equal(grown.days, 3)
  assert.equal(grown.activities[0]?.[0]?.title, 'ดูพระอาทิตย์ขึ้น')
  assert.equal(grown.activities[2]?.length, 0)
})

test('budget ignores letters and minus signs', () => {
  assert.equal(sanitizeMoneyInput('-12abc.3.4'), '')
  assert.equal(sanitizeMoneyInput('12abc.3.4'), '12.34')
  assert.equal(moneyAmount('-5'), 0)
  assert.equal(moneyAmount('abc'), 0)
  const budget = emptyBudget()
  budget.travel = '10.5'
  budget.food = '2'
  assert.equal(budgetTotal(budget), 12.5)
})
