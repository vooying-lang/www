---
subtitle: Unit Testing, Differentiation and Capability Matrix
intro: "Use the #[test] verification program to confirm execution domain support range through differential and capability matrices."
points:
  - vyc test unit test
  - Dual backends and parallel differential
  - Capability Matrix Evidence Caliber
---

# Testing and Validation

vylang provides both language-intrinsic unit testing and compiler differential verification. The former is used to verify program behavior, and the latter is used to confirm that the interpreter, text backend, and self-produced ELF maintain the same semantics with different execution domains.

> Content based on: `docs/grammar/lang/testing.md`, `docs/verification.md`, `docs/capability-matrix.md` and `docs/test-doc-plan.md`.

## Write unit tests

```vy
fn add(a: i64, b: i64) -> i64 { a + b }

#[test]
fn adds() {
    assert_eq(add(1, 2), 3);
}

#[test(expect_panic = "out of bounds")]
fn rejects_invalid_index() {
    let values = [1];
    let _ = values[5];
}
```

The test function must be a parameterless, non-generic, non-async/actor free function that returns `()` or `Result<(), str>`. Returning `Err` is considered a failure.

`#[ignore]` can skip tests and attach reasons. Properties cannot be mistakenly placed in the package root property location. Test files usually write auxiliary functions or other ordinary items first.

## Run tests

```bash
vyc test math.vy
vyc test math.vy --filter=adds
vyc test math.vy --exact
vyc test math.vy --list
vyc test math.vy --nocapture
```

The test mode does not execute top-level statements or `main`, but only registers items and constants and then calls the test functions one by one. Each test has an independent environment and is executed serially by default.

Passing tests discard stdout by default; failing tests append output. `--nocapture` retains all outputs.

Currently `vyc test` uses the interpreter as the baseline for execution semantics. Native test execution, `#[bench]` and `#[stress]` are in subsequent scope.

## Common products and test code

`vyc run`, `exe`, `asm` and `build` will strip test functions to prevent test code from contaminating ordinary products. Exam views such as `parse`, `check`, `hir` and `lir` still retain corresponding information to facilitate diagnosis.

## Compiler differential verification

| Validate dimensions | Purpose |
|---|---|
| interpreter ↔ native | Confirm execution semantics are consistent |
| Text backend ↔ Homemade ELF | Confirm that the dual backend products behave consistently |
| serial ↔ parallel | Confirmation scheduling does not change the deterministic product |
| cold cache ↔ hot cache | Confirm cache recovery does not change diagnostics and production |
| Positive and negative clamps | Simultaneous verification of legal process and resounding rejection |

"Test passed" only proves the actual covered scenarios and cannot be automatically upgraded to a complete formal proof or untested capability commitment.

## competency matrix

`docs/capability-matrix.md` records support status by static checking, interpreted execution, text backend, homegrown ELF, SPIR-V, bare metal, allocation capability, and host environment.

When reading documentation or writing a program, you should also confirm the language version, execution domain, and test evidence. Target states in planning documents do not replace current capabilities.

Next chapter, [Consult the Compilation Error Index](/docs/beginner/errors), or return to the [Beginner's Language Guide](/docs/beginner/language).
