# Design draft

The model proposes a decision. The runtime validates it, checks permissions and budgets, dispatches a tool, records an observation and decides whether to continue. The runtime owns the final outcome.

## Earlier contract examples

```json
[
  {"action":"request-read","arguments":"billing.ts"},
  {"action":"run-test","arguments":"billing.ts"},
  {"action":"request-stop"}
]
```

```json
[
  {"result":"success","type":"run-unit-test","metadata":{"test_passed":10,"test_failed":0}},
  {"result":"success","type":"run-unit-test","metadata":{"test_passed":9,"test_failed":1,"expected":100,"received":120}},
  {"result":"failed","type":"run-unit-test","metadata":{"message":"command not found"}}
]
```

An executed test suite can report failures. An unavailable runner has no test verdict. The starter adds empty-suite and invalid-count cases. These typed fixtures still need validation at an external boundary.

## Proposed termination

Use a five-decision budget. Preserve the earlier failure reason "maximum retry" on exhaustion. A stop request following a failed test returns failure. Require passing evidence for the current target and revision before success. Decide how to prioritize a passing result on the final iteration in P01.
