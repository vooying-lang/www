---
subtitle: 嵌入式手冊 · crABI
---

# crABI

crABI、內嵌彙編、裸指針和 GPU 相關能力提供底層接口，但它們不是無邊界的逃生通道。解釋器、原生後端和真實設備具有不同的支援範圍。

> 內容依據：`docs/grammar/compiler/ffi-*.md`、`docs/inline-asm.md`、`docs/embedded.md` 與 `docs/capability-matrix.md`。


`crabi` 標記跨越 C 邊界的函數、宣告群組和結構體，`extern "C"` 是等價別名。

```vy
crabi mod libc {
    fn abs(x: i64) -> i64;
}

crabi fn answer() -> i64 { 42 }
```

`crabi mod` 用於匯入聲明，`crabi fn` 可以匯入或匯出，`crabi struct` 使用 C 相容佈局。解釋器不支援跨界調用，應使用 `vyc asm` 或 `vyc exe` 等編譯路徑。
