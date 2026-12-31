---
subtitle: 无栈协程、通道与 Actor
intro: 通过 spawn 和 .await 明确任务启动与挂起，理解结构化并发及当前执行边界。
points:
  - JoinHandle 与取消
  - 通道与 Actor
  - 当前多核执行能力边界
---

# 并发模型

vylang 以无栈协程统一异步执行。任务启动、挂起、等待和取消都在源码中清晰可见，默认通过消息传递建立边界，也为性能敏感场景保留共享内存同步原语。

> 内容依据：`docs/grammar.md` §25、`docs/concurrency.md`、`docs/async-native.md` 与 `docs/capability-matrix.md`。本章将语言语义与当前执行器能力分开说明。

## 两个可见标记

- `spawn`：任务启动点，返回 `JoinHandle<T>`。
- `.await`：语义挂起点，通道、定时器和 IO 都遵循这一规则。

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

函数体内出现 `.await` 时可以推导为可挂起函数，也可以显式使用 `async fn`。`spawn` 始终指协程任务，裸 CPU 线程使用 `thread`，两者不混用。

## JoinHandle 与任务错误

`h.wait().await` 返回 `Result<T, TaskError>`。任务 panic 会被转换为任务错误，而不是直接蔓延整个执行器。Join 是终态操作，同一句柄不能重复等待结果。

任务参数需要有明确的所有权。跨任务借用受到严格限制，应通过按值转移、共享容器或通道传递；同一任务内直接 `.await` 不等于跨任务共享。

## 结构化并发与取消

- `scope` 在离开词法作用域时执行取消与汇合。
- `CancelToken` 用于协作式取消传播。
- `Deadline` 用于约束完成时间，超时即取消。
- `select` 用于等待多个并发结果。
- `h.cancel()` 用于句柄取消，任务清理仍需遵循相应 Drop 与执行域契约。

## 通道、Actor 与同步

| 机制 | 典型用途 |
|---|---|
| `Mpsc`、`MpscUnbounded` | 多生产者、单消费者消息传递 |
| `Rendezvous`、`Oneshot` | 会合与一次性结果 |
| `Broadcast`、`Watch` | 广播与最新状态共享 |
| Actor Mailbox | Actor 消息邮箱 |
| `select`、`scope` | 并发等待与生命周期管理 |

Actor 模型吸收成熟的容错思想，包括 link、monitor、Supervisor 和重启策略。共享内存场景可使用异步锁、信号量、Notify 和 Barrier，但默认仍推荐消息传递。

## 数据并行

`pfor` 表达并行循环，`reduce` 和 `reduce_det` 表达归约。需要可复现结果时，选择确定性归约。

```vy
let total = pfor i in 0..n reduce_det(0, |x, y| x + y) {
    i + 1
};
```

## 当前执行能力边界

当前已有单线程原生协程、channel、actor、同步原语和控制面实现。最新 `async-native.md` 还记录了首个每核执行纵切：`spawn_on` 可以向真实工作线程提交任务，并发布结果、唤醒 JoinHandle。

这仍不等于通用多核执行已完成。任务窃取调度、完整跨核 channel/actor、统一回收、事件响应与全量故障矩阵仍在建设；`spawn_on` 不能被表述为所有跨核能力均已就绪。

下一步，[了解进阶类型](/docs/intermediate/data-types)。
