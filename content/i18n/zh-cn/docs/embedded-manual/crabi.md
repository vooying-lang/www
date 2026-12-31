---
subtitle: 嵌入式手册 · crABI
---

# crABI

crABI、内联汇编、裸指针和 GPU 相关能力提供底层接口，但它们不是无边界的逃生通道。解释器、原生后端和真实设备具有不同的支持范围。

> 内容依据：`docs/grammar/compiler/ffi-*.md`、`docs/inline-asm.md`、`docs/embedded.md` 与 `docs/capability-matrix.md`。


`crabi` 标记跨越 C 边界的函数、声明组和结构体，`extern "C"` 是等价别名。

```vy
crabi mod libc {
    fn abs(x: i64) -> i64;
}

crabi fn answer() -> i64 { 42 }
```

`crabi mod` 用于导入声明，`crabi fn` 可以导入或导出，`crabi struct` 使用 C 兼容布局。解释器不支持跨界调用，应使用 `vyc asm` 或 `vyc exe` 等编译路径。
