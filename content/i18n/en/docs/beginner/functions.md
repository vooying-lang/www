---
subtitle: Parameters, variadic parameters, trailing lambdas, and callable values
intro: Default parameters, named arguments, array varargs, trailing lambdas, and unified callable models.
points:
  - Default parameters and named arguments
  - Variable participation in trailing lambda
  - Closure capture and function values
---

# Functions and closures

Functions support default arguments, named arguments, variadic arguments, and trailing lambdas. Closures and function values ​​are carried by a unified callable model, and the calling convenience capabilities will eventually be normalized to clear ordinary calls.

> Content based on: `docs/grammar/lang/functions-parameters.md`, `functions-callable-model.md` and `docs/callable-implementation.md`.

## Default parameters

Default parameters must be consecutive at the end:

```vy
fn Button(label: str, width: i64 = 0) -> View
Button("确认")
Button("确认", 100)
```

Default expressions are re-evaluated at each call site, rather than just once when the function is defined. Parameter type mismatches and missing required parameters are diagnosed.

## named arguments

The named actual parameters use `名称 = 值`, and the positional parameters are still occupied from the left:

```vy
rect(1, 2, w = 3)
rect(x = 1, y = 2, w = 3)
```

Explicit arguments are always evaluated in the order in which the source code is written, and then rearranged by signature. Unknown names, duplicate coverage, and missing parameters will be rejected.

Free functions, generic functions, inherited/trait methods, and extern declarations support named arguments; local function values ​​and closure calls do not carry parameter names and therefore do not support this capability.

## Array desugaring variable parameters

```vy
fn Row(...children: View) -> View
Row(a, b, c)
Row()
```

`children` on the definition side is an ordinary `[View]` array, and redundant actual parameters on the calling side will be packed into arrays. Variable parameters must be at the end and have no default value. extern does not use this desugared form.

The function value type only retains the fixed `fn([T])` form, and will not be automatically packaged again when called through the function value.

## trailing lambda

```vy
Button("确认") { submit(); }
Button("确认") { |ev: Ev| handle(ev) }
```

Trailing closure maps to the last parameter. Blocks that do not start with `|` are treated as zero-parameter closures; closures with parameters require explicit parameter type annotation in the native compilation path.

The parser suppresses trailing lambdas at the head of `if`, `while`, `for`, `match`, and `with` to avoid mistaking the control flow body for a closure.

## Closures and Captures

Closures can capture the environment, and function values ​​and closures can participate in higher-order calls. The unified callable model also covers:

- Capture layout and ownership.
- User `call` protocol and ExactlyOnce.
- Phased support for owning/borrowed `dyn fn`.
- Effect lines and static specializations of callable objects.
- Future's `call` is separated from `poll`.

The interpreter, text backend, and homegrown ELF coverage of these capabilities are not entirely consistent. In particular, some dyn fn native paths will still be loudly rejected and should be judged in conjunction with `docs/capability-matrix.md`.

Next chapter, [Understanding running, checking, and building projects](/docs/beginner/tooling).
