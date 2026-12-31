---
subtitle: Current pipeline and target compilation architecture
intro: Distinguish between current dual-backend implementation, target compilation architecture, and bootstrap verification caliber.
points:
  - Current native main path
  - Target compilation architecture
  - Differential Verification and Determinism
---

# Compiler architecture

vylang's compiler maintains both the current implementation and the target architecture: current capabilities are proven by source code, tests, and capability matrices, and the target design is used to guide subsequent evolution. The two cannot replace each other.

## Current native main path

The current native compilation process can be summarized as:

```text
source.vy
  → 词法与语法分析
  → 类型与借用检查
  → 优化与资源安全处理
  → 文本汇编后端 / 自产 ELF
```

Next, [read the configurable writing style draft](/docs/advanced/syntax-style).
