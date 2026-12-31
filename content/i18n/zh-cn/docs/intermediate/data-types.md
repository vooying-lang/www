---
subtitle: 递归类型、SIMD、精化类型与学科域
intro: 面向数据建模、数值计算与边界契约的进阶类型能力。
points:
  - 递归数据类型与多载荷枚举
  - SIMD 车道向量
  - 精化类型与学科域
---

# 进阶类型

除了基础标量、结构体和枚举，vylang 还提供递归数据类型、多载荷枚举、SIMD 车道向量、精化类型与学科域。它们分别服务数据建模、数值计算和边界契约。

> 内容依据：`docs/grammar/lang/types-*.md`、`science-domains.md` 与 `docs/langver.md`。

## 递归数据类型与 Box

递归 ADT 需要通过明确的间接层打破无限布局。`Box<T>` 提供堆句柄，使递归枚举和递归结构具有有限大小。

编译器会检查递归定义的合法性，而不是在布局计算阶段静默溢出。多载荷枚举则统一处理 tag 与多个数据载荷的构造、布局和模式匹配。

## SIMD 车道向量

语言版本 0.15 起提供定宽向量类型：

```vy
let a: f64x4 = [1.0, 2.0, 3.0, 4.0];
let b = a * 2.0;
let lanes = a.to_array();
```

类型矩阵覆盖 `i8/u8/i16/u16/i32/u32/i64/u64/f32/f64` 与 64、128、256、512 位总宽。矩阵外的元素和宽度组合会明确拒绝。

- 标量与向量混算时，标量自动 splat。
- 向量比较产生强类型 mask，不直接产生 bool。
- mask 通过 `all()`、`any()`、`none()` 和 `blend()` 使用。
- 支持车道读写、shuffle、reverse、归约和逐车道转换。

解释器以逐车道执行作为语义基准。原生端根据类型与目标能力选择标量化、SSE/AVX 分解或相应 packed 路径，不能把某种 ISA 的存在当作所有主机都可使用。

## 精化类型

语言版本 0.17 起，可以在标量类型上附加纯布尔谓词：

```vy
type Pos = i64 where self > 0;
type Pct = i64 where self in 0..=100;
```

精化类型与基型布局相同，向基型收宽没有额外成本；进入精化域时则需要在边界检查。

检查可以发生在参数入口、返回、let 绑定、字段写入和 `as` 转换。分层证明链会消除可证明的检查，无法证明时保留 checked-assume 兜底。

`#[prove]` 要求函数内的检查点全部编译期可证。容器元素、重赋值、crABI 等未开放形态会明确拒绝。

## 学科域

`with mathematics/physics/chemistry` 为学科计算提供领域入口。学科域声明、DomainOp 注册、能力、版本和 fallback 都会进入包接口与构建指纹。

当前实现与目标规划必须分开：CPU 模拟、普通库、原生 DomainOp 和真实设备执行是不同状态，应结合 `docs/capability-matrix.md` 判断。

下一章，[了解属性与语言版本](/docs/intermediate/attributes)。
