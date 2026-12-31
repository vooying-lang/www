---
subtitle: VYC 手册 · 静态检查与原生输出
---

# 静态检查与原生输出

```bash
vyc check hello.vy
vyc exe --gc=auto hello.vy
```

`check` 与 `exe` 复用同一 fold/check 路径。原生输出继续经过优化、Drop、效应、协程、保护和双后端管线。
