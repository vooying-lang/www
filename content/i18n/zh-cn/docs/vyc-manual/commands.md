---
subtitle: VYC 手册 · 当前命令速查
---

# 当前命令速查

`vyc` 是编译器与单文件工具入口，`vy` 面向项目构建与包管理。两者同仓同版演进，`vy` 通过编译器库接口复用构建与缓存实现，而不是启动 `vyc` 子进程或复制编译管线。

> 内容依据：`docs/build.md`、`docs/scripting.md`、`docs/grammar/toolchain/` 与 `docs/size.md`。本章只把当前实现列为可用命令，规划能力单独说明。


| 命令 | 用途 | 当前状态 |
|---|---|---|
| `vyc run file.vy` | 树遍历解释器执行 | 已实现 |
| `vyc check file.vy` | 静态语义检查 | 已实现 |
| `vyc exe file.vy` | 生成原生 ELF | 已实现 |
| `vyc build` | 单文件与兼容构建入口 | 已实现 |
| `vy build` | workspace 与项目构建 | 已实现，registry 拉取尚未实现 |
| `vy test` | 文件或 workspace 测试 | 已实现对应纵切 |
