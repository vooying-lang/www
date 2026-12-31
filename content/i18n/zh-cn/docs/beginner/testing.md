---
subtitle: 单元测试、差分与能力矩阵
intro: "使用 #[test] 验证程序，通过差分与能力矩阵确认执行域支持范围。"
points:
  - vyc test 单元测试
  - 双后端与并行差分
  - 能力矩阵证据口径
---

# 测试与验证

vylang 同时提供语言内生单元测试和编译器差分验证。前者用于验证程序行为，后者用于确认解释器、文本后端、自产 ELF 与不同执行域保持同一语义。

> 内容依据：`docs/grammar/lang/testing.md`、`docs/verification.md`、`docs/capability-matrix.md` 与 `docs/test-doc-plan.md`。

## 编写单元测试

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

测试函数必须是无参、非泛型、非 async/actor 的自由函数，返回 `()` 或 `Result<(), str>`。返回 `Err` 视为失败。

`#[ignore]` 可以跳过测试并附加理由。属性不能错误地放在包根属性位置，测试文件通常先写辅助函数或其他普通项。

## 运行测试

```bash
vyc test math.vy
vyc test math.vy --filter=adds
vyc test math.vy --exact
vyc test math.vy --list
vyc test math.vy --nocapture
```

测试模式不会执行顶层语句或 `main`，只登记项与常量后逐个调用测试函数。每个测试拥有独立环境，默认串行执行。

通过的测试默认丢弃 stdout；失败时附带输出。`--nocapture` 保留全部输出。

当前 `vyc test` 使用解释器作为执行语义基准。原生测试执行、`#[bench]` 和 `#[stress]` 属于后续范围。

## 普通产物与测试代码

`vyc run`、`exe`、`asm` 和 `build` 会剥离测试函数，避免测试代码污染普通产物。`parse`、`check`、`hir` 和 `lir` 等检查视图仍保留相应信息，便于诊断。

## 编译器差分验证

| 验证维度 | 目的 |
|---|---|
| 解释器 ↔ 原生 | 确认执行语义一致 |
| 文本后端 ↔ 自产 ELF | 确认双后端产物行为一致 |
| 串行 ↔ 并行 | 确认调度不改变确定性产物 |
| 冷缓存 ↔ 热缓存 | 确认缓存恢复不改变诊断和产物 |
| 正负夹具 | 同时验证合法程序与响亮拒绝 |

“测试通过”只证明实际覆盖的场景，不能自动升级为完整形式化证明或未测能力承诺。

## 能力矩阵

`docs/capability-matrix.md` 按静态检查、解释执行、文本后端、自产 ELF、SPIR-V、裸机、分配能力和主机环境记录支持状态。

阅读文档或编写程序时，应同时确认语言版本、执行域和测试证据。规划文档中的目标状态不能替代当前能力。

下一章，[查阅编译错误索引表](/docs/beginner/errors)，或返回[初阶语言指南](/docs/beginner/language)。
