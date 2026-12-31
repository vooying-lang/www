---
subtitle: 版本指南 · 条件编译
---

# 条件编译

```vy
#[cfg(debug)]
fn debug_hook() { }

#[cfg(all(unix, not(feature = "gui")))]
fn headless() { }
```

谓词支持裸键、`key = "value"`、`all`、`any`、`not` 和布尔常量。并列多个 `#[cfg]` 按合取处理。

未知 cfg 键给出警告并按未定义处理；未知属性名则是错误。禁用项会在宏展开前剥离，避免禁用宏和 `embed_file` 产生不必要的编译期 IO。
