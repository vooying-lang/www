---
subtitle: Stackless coroutines, channels and actors
intro: Use spawn and .await to clarify task startup and suspension, and understand structured concurrency and current execution boundaries.
points:
  - JoinHandle and Cancel
  - Channels and Actors
  - Current boundaries of multi-core execution capabilities
---

# Concurrency model

vylang unifies asynchronous execution with stackless coroutines. Task startup, suspension, waiting, and cancellation are all clearly visible in the source code. Boundaries are established through message passing by default, and shared memory synchronization primitives are reserved for performance-sensitive scenarios.

> Content based on: `docs/grammar.md` §25, `docs/concurrency.md`, `docs/async-native.md` and `docs/capability-matrix.md`. This chapter separates language semantics from current executor capabilities.

## two visible markers

- `spawn`: task starting point, return `JoinHandle<T>`.
- `.await`: Semantic suspend point, channels, timers and IO all follow this rule.

```vy
fn worker() {
    timer::sleep(1ms).await;
    println("worker woke");
}

fn main() {
    let h = spawn worker() as "worker";
    match h.wait().await {
        Ok(_) => println("joined"),
        Err(_) => println("task failed"),
    }
}
```

When `.await` appears in the function body, it can be deduced as a suspendable function, or `async fn` can be used explicitly. `spawn` always refers to coroutine tasks, and bare CPU threads use `thread`. The two do not mix.

## JoinHandle and task error

`h.wait().await` returns `Result<T, TaskError>`. Task panics are converted into task errors instead of directly spreading to the entire executor. Join is a final operation, and the same handle cannot wait for the result repeatedly.

Task parameters require clear ownership. Cross-task borrowing is strictly restricted and should be passed by value transfer, shared container or channel; direct `.await` within the same task does not equal cross-task sharing.

## Structured concurrency and cancellation

- `scope` performs cancellation and merging when leaving lexical scope.
- `CancelToken` is used for collaborative cancellation propagation.
- `Deadline` is used to constrain the completion time, and will be canceled when it times out.
- `select` is used to wait for multiple concurrent results.
- `h.cancel()` is used for handle cancellation, and task cleanup still needs to follow the corresponding Drop and execution domain contracts.

## Channels, Actors and Synchronization

| mechanism | Typical uses |
|---|---|
| `Mpsc`、`MpscUnbounded` | Multi-producer, single-consumer messaging |
| `Rendezvous`、`Oneshot` | Rendezvous and one-time results |
| `Broadcast`、`Watch` | Broadcast and share latest status |
| Actor Mailbox | Actor message mailbox |
| `select`、`scope` | Concurrent waiting and life cycle management |

The actor model absorbs mature fault-tolerance ideas, including link, monitor, supervisor and restart strategy. Asynchronous locks, semaphores, Notify and Barrier can be used in shared memory scenarios, but message passing is still recommended by default.

## data parallelism

`pfor` expresses parallel looping, and `reduce` and `reduce_det` express reduction. Choose deterministic reduction when reproducible results are required.

```vy
let total = pfor i in 0..n reduce_det(0, |x, y| x + y) {
    i + 1
};
```

## current execution capability boundary

Currently, there are single-threaded native coroutines, channels, actors, synchronization primitives and control plane implementations. The latest `async-native.md` also records the first per-core execution split: `spawn_on` can submit tasks to real worker threads, publish results, and wake up JoinHandle.

This still does not equate to universal multi-core execution being complete. Task stealing scheduling, complete cross-core channel/actor, unified recycling, event response and full fault matrix are still under construction; `spawn_on` cannot be stated as all cross-core capabilities are ready.

Next, [Learn about advanced types](/docs/intermediate/data-types).
