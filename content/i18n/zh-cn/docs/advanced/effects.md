---
subtitle: 让副作用成为可见的接口
intro: 效应行描述函数能力，handler 解释操作，一次性续延恢复计算。
points:
  - 效应行与 handler
  - 一次性线性续延
  - v6 预览门禁
---

# 代数效应

代数效应将“计算要做什么”与“副作用如何解释”分离。效应行描述函数能力，handler 在词法作用域内处理操作，一次性续延恢复被捕获的计算。

> 内容依据：`docs/effects.md`、`docs/grammar/lang/effect-handlers.md` 与 `docs/langver.md`。Effect handlers 使用 v6 预览门禁，默认语言版本不会因实现落地自动前移。

## 一个完整的 State 示例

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

`perform` 是显式控制转移点，动态最近的 handler 处理操作。`with LocalState(0)` 安装处理器，handler 的参数与私有状态在每次激活时独立初始化。

## 效应行与函数接口

函数可以在返回类型后写出效应行，让副作用成为接口契约的一部分。效应行无序且幂等，泛型实例是不同效应，例如 `State<i64>` 与 `State<str>` 不能混用。

空效应行 `{}` 只表示没有 vylang 可追踪的代数效应，不表示数学纯、无 panic、无分配或可以被任意删除。

## Handler 形态

| 形态 | 行为 | 适用场景 |
|---|---|---|
| deep | 恢复续延时重新安装 handler | 后续操作仍由同一处理器解释 |
| shallow | 恢复时不重新安装 handler | 只处理当前阶段，后续交还外层 |
| partial | 未覆盖操作向外转发 | 组合多个职责不同的处理器 |

非 partial handler 必须覆盖全部操作。`return` 只在主体正常完成时执行；`forward` 以原始参数快照转发外层同操作，避免重复求值。

## 一次性续延

`resume(v)` 恢复当前续延，`resume(k, v)` 恢复显式续延。续延 move-only、不可克隆、用户层 `!Send`，最多恢复一次。

续延不得跨任务、crABI 或所属 handler 激活期。未恢复时会销毁被捕获计算并执行其 drop 路径；多 shot、序列化和激活期外逃逸不属于当前设计。

## 编译与执行

编译器根据控制流选择：

- direct：纯主体或可直接返回的路径。
- trampoline：连续尾恢复和透明转发。
- 通用捕获：非尾恢复、暂存或动态未知，使用无栈续延帧。

通用捕获路径是永久正确性兜底。解释器、自产 ELF 与文本汇编后端共用相同的执行规则。

Comptime 只允许封闭纯效应和受限 `Fs::read(path)`；Async、网络、进程、Clock、未固定 seed 的 Random 和其他文件写入默认拒绝。

下一章，[理解编译器架构](/docs/advanced/architecture)，或继续探索[示例库](/examples)。
