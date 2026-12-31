---
subtitle: 
intro: 理解 C 邊界、原生介面和底層能力的明確安全邊界。
points:
  - 
  - 
  - 
---

# 

crABI、內嵌彙編、裸指針和 GPU 相關能力提供底層接口，但它們不是無邊界的逃生通道。解釋器、原生後端和真實設備具有不同的支援範圍。

> 內容依據：`docs/grammar/compiler/ffi-*.md`、`docs/inline-asm.md`、`docs/embedded.md` 與 `docs/capability-matrix.md`。

## crABI

`crabi` 標記跨越 C 邊界的函數、宣告群組和結構體，`extern "C"` 是等價別名。

```vy
crabi mod libc {
    fn abs(x: i64) -> i64;
}

crabi fn answer() -> i64 { 42 }
```

`crabi mod` 用於匯入聲明，`crabi fn` 可以匯入或匯出，`crabi struct` 使用 C 相容佈局。解釋器不支援跨界調用，應使用 `vyc asm` 或 `vyc exe` 等編譯路徑。

## 可跨界的類型

| 可以進入 crABI | 不能直接進入 |
|---|---|
| 定寬整數、`usize`、`isize` | `str`、`String` |
| `f32`、`f64`、`bool` | `char`、枚舉、元組 |
| `*mut T`、`*const T` | 數組、切片、引用、泛型 |
| 遞歸可表示的 `crabi struct` | 非 C 可表示聚合與 vy 專用值 |

文字需要以指標和明確長度表達，不能把 vylang 的堆疊字串佈局當作 NUL 結尾 C 字串。

## 呼叫約定與連結

目前 ABI 以 x86-64 呼叫約定為基礎，整數和浮點參數分別使用對應暫存器，超出暫存器配額或不符合暫存器分類的聚合體走棧。

自產 ELF 可以為匯入產生動態連結訊息，匯出 `crabi fn` 則進入動態符號表。回調彈翻床、部分導入函數取引用、可變參數浮點和更多連結形式仍有明確邊界。

## 內聯彙編

內聯彙編只走原生編譯路徑，解譯器會明確拒絕。 `#[asm_syntax(intel)]` 與 `#[asm_syntax(att)]` 選擇方言，目標暫存器、約束和記憶體操作必須遵守對應 ABI 與安全邊界。

內聯彙編能力不等於所有指令、所有目標和所有執行域都已支持，具體形態以 `docs/inline-asm.md` 和測試為準。

## 裸指針與 unsafe 邊界

裸指針解引用、部分 extern 操作、`unchecked`、關閉邊界檢查和溢出迴繞都屬於需要明確選擇的底層邊界。

安全代碼不能依賴這些逃逸口來隱藏所有權、別名或生命週期問題。未實現的形態應響亮拒絕，而非自動轉換為未定義行為。

## 

`#[gpu]` 標記 kernel。 CPU 模擬器、`spirv-val` 結構驗證和真實 GPU 設備執行是三個不同狀態，不能互相取代。

bare/no_std 能力閘只證明對應語言子集與靜態預算，不表示所有裸機啟動、連結和真實裝置路徑均已完成。使用前應核對目標能力矩陣。

返回[中階語言指南](/docs/intermediate/language)，或前往[範例庫](/examples)繼續實踐。
