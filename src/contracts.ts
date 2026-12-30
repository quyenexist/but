export type Decision =
  | { action: 'request-read' | 'run-test', arguments: string }
  | { action: 'request-stop' }

export type Observation = { type: 'run-unit-test' } & (
  | { result: 'success', metadata: {
      test_passed: number, test_failed: number, expected?: unknown, received?: unknown
    } }
  | { result: 'failed', metadata: { message: string } }
)

// Only classify a typed observation. Runtime termination is a separate exercise.
export function classify(o: Observation) {
  if (o.result === 'failed') return 'execution-error'
  const { test_passed: passed, test_failed: failed } = o.metadata
  if (![passed, failed].every(n => Number.isSafeInteger(n) && n >= 0)) return 'invalid'
  if (failed > 0) return 'tests-failed'
  return passed > 0 ? 'tests-passed' : 'no-tests'
}
