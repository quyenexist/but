import test from 'node:test'
import assert from 'node:assert/strict'
import { classify } from '../src/contracts.ts'

for (const [passed, failed, expected] of [
  [10, 0, 'tests-passed'], [9, 1, 'tests-failed'], [0, 0, 'no-tests'],
  [-1, 0, 'invalid'], [1, 0.5, 'invalid']
] as const) {
  test(`${passed} passed and ${failed} failed => ${expected}`, () => {
    assert.equal(classify({ type: 'run-unit-test', result: 'success',
      metadata: { test_passed: passed, test_failed: failed } }), expected)
  })
}
test('a missing runner is an execution error', () => {
  assert.equal(classify({ type: 'run-unit-test', result: 'failed',
    metadata: { message: 'command not found' } }), 'execution-error')
})
