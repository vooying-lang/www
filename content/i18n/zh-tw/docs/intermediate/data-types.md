---
subtitle: 遞歸類型、SIMD、精化類型與學科域
intro: 面向資料建模、數值計算與邊界契約的進階類型能力。
points:
  - 遞歸資料型別與多載重枚舉
  - SIMD 車道向量
  - 精化類型與學科域
---

# 進階型

除了基礎標量、結構體和枚舉，vylang 還提供遞歸資料類型、多載荷枚舉、SIMD 車道向量、精化類型與學科域。它們分別服務資料建模、數值計算和邊界契約。

> 內容依據：`docs/grammar/lang/types-*.md`、`science-domains.md` 與 `docs/langver.md`。

## 遞迴資料型別與 Box

遞歸 ADT 需要透過明確的間接層打破無限佈局。 `Box<T>` 提供堆疊句柄，使遞歸枚舉和遞歸結構具有有限大小。

編譯器會檢查遞歸定義的合法性，而不是在佈局計算階段靜默溢位。多載荷枚舉則統一處理 tag 與多個資料載荷的構造、佈局和模式匹配。

## SIMD 車道向量

語言版本 0.15 起提供定寬向量類型：

```vy
let a: f64x4 = [1.0, 2.0, 3.0, 4.0];
let b = a * 2.0;
let lanes = a.to_array();
```

類型矩陣涵蓋 `i8/u8/i16/u16/i32/u32/i64/u64/f32/f64` 與 64、128、256、512 位元總寬。矩陣外的元素和寬度組合會明確拒絕。

- 標量與向量混算時，標量自動 splat。
- 向量比較產生強型別 mask，不直接產生 bool。
- mask 透過 `all()`、`any()`、`none()` 和 `blend()` 使用。
- 支援車道讀寫、shuffle、reverse、歸約和逐車道轉換。

解釋器以逐車道執行作為語義基準。原生端根據類型與目標能力選擇標量化、SSE/AVX 分解或對應 packed 路徑，不能把某種 ISA 的存在當作所有主機都可使用。

## 精化類型

語言版本 0.17 起，可以在標量類型上附加純布林謂詞：

```vy
type Pos = i64 where self > 0;
type Pct = i64 where self in 0..=100;
```

精化類型與基底型佈局相同，向基型收寬沒有額外成本；進入精化域時則需要在邊界檢查。

檢查可以發生在參數入口、返回、let 綁定、欄位寫入和 `as` 轉換。分層證明鏈會消除可證明的檢查，無法證明時保留 checked-assume 兜底。

`#[prove]` 要求函數內的檢查點全部編譯期可證。容器元素、重賦值、crABI 等未開放形態會明確拒絕。

## 學科域

`with mathematics/physics/chemistry` 為學科運算提供領域入口。學科域聲明、DomainOp 註冊、能力、版本和 fallback 都會進入套件介面與建立指紋。

目前實作與目標規劃必須分開：CPU 模擬、普通函式庫、原生 DomainOp 和真實設備執行是不同狀態，應結合 `docs/capability-matrix.md` 判斷。

下一章，[了解屬性與語言版本](/docs/intermediate/attributes)。
