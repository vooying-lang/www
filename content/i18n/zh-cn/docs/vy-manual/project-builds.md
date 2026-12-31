---
subtitle: VY 手册 · 项目构建与预设
---

# 项目构建与预设

```bash
vy build -D
vy build -R
vy build -Rs
vy build -Rf
vy build -Rsmall
```

| 预设 | 定位 |
|---|---|
| `-D` | Debug，优先迭代速度；会明确警告借用检查降级 |
| `-R` / `-Rs` | ReleaseSafe，保留完整检查的生产安全档 |
| `-Rf` | ReleaseFast，显式关闭相应检查 |
| `-Rsmall` | ReleaseSmall，面向最终产物体积优化 |

产物按配置写入 `target/<档>/<name>`。自定义 profile、优化、检查和体积参数由 `vy` 与 `vyc build` 共享。
