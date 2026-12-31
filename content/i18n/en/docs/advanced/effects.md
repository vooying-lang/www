---
subtitle: Make side effects visible through interfaces
intro: The effect line describes the function capability, the handler explains the operation, and the one-time continuation resumes the calculation.
points:
  - Effect lines and handlers
  - One-time linear extension
  - v6 preview access control
---

# algebraic effect

Algebraic effects separate "what is calculated to do" from "how the side effects are explained." Effect lines describe function capabilities, handlers handle operations within lexical scope, and one-shot continuations resume captured computations.

> Content based on: `docs/effects.md`, `docs/grammar/lang/effect-handlers.md` and `docs/langver.md`. Effect handlers use v6 to preview access control, and the default language version will not be automatically moved forward due to implementation.

## A complete State example

```vy
effect State<S> {
    fn get() -> S;
    fn set(value: S);
}

handler LocalState(initial: i64) for State<i64> {
    let mut current = initial;

    get() => resume(current)
    set(value) => {
        current = value;
        resume(())
    }
}

fn answer() -> i64 with {State<i64>} {
    perform State::<i64>::set(42);
    perform State::<i64>::get()
}

fn main() {
    with LocalState(0) {
        println(answer());
    }
}
```

`perform` is an explicit control transfer point, dynamically the latest handler processing operation. `with LocalState(0)` installs the handler, and the parameters and private state of the handler are initialized independently each time it is activated.

## Effect rows and function interfaces

Functions can write effect lines after the return type, making the side effects part of the interface contract. Effect rows are unordered and idempotent, and generic instances are different effects. For example, `State<i64>` and `State<str>` cannot be mixed.

An empty effect line `{}` only means that there are no algebraic effects that vylang can trace, but does not mean that it is mathematically pure, has no panics, has no allocations, or can be deleted arbitrarily.

## Handler form

| form | Behavior | Applicable scenarios |
|---|---|---|
| deep | Reinstall the handler when recovery is delayed | Subsequent operations are still interpreted by the same processor |
| shallow | Do not reinstall handler during recovery | Only process the current stage and return it to the outer layer later. |
| partial | Uncovered operations are forwarded outward | Combine multiple processors with different responsibilities |

Non-partial handlers must cover all operations. `return` is only executed when the main body completes normally; `forward` forwards the outer layer same operation with the original parameter snapshot to avoid repeated evaluation.

## One-time renewal

`resume(v)` restores the current renewal, and `resume(k, v)` restores the explicit renewal. Renewal move-only, unclonable, user-level `!Send`, restored at most once.

Renewals cannot span tasks, crABIs, or corresponding handler activation periods. The captured computation is destroyed and its drop path is executed when not restored; multi-shot, serialization, and activation of extra-period escapes are not part of the current design.

## Compile and execute

The compiler chooses based on control flow:

- direct: a pure body or a path that can be returned directly.
- trampoline: continuous tail recovery and transparent forwarding.
- Universal capture: non-tail recovery, temporary or dynamic unknown, using stackless continuation frames.

The universal capture path is a surefire guarantee of permanent correctness. The interpreter, homegrown ELF, and the text assembly backend share the same execution rules.

Comptime only allows closed pure effects and restricted `Fs::read(path)`; Async, network, process, Clock, unseeded Random and other file writes are denied by default.

Next chapter, [Understanding Compiler Architecture](/docs/advanced/architecture), or continue exploring the [Examples Library](/examples).
