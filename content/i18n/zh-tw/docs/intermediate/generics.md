---
subtitle: 單態化、關聯項與動態派發
intro: 類型參數、const 泛型、參數包、Trait 和 dyn Trait 的完整使用方式與邊界。
points:
  - 泛型單態化
  - Trait 與關聯項
  - 靜態派發與 dyn Trait
---

# 泛型與 Trait

泛型讓資料結構、函數和實作複用同一套定義，同時保留定寬類型與靜態檢查。 vylang 在類型檢查階段產生具體實例，後續編譯只處理這些實例，不把泛型擦除成無類型的執行時間容器。

> 內容依據：`docs/grammar/lang/generics.md`、`trait-*.md`、`docs/capability-matrix.md`。

## 類型參數與約束

泛型參數使用尖括號聲明，約束可以寫在參數或 `where` 子句中。類型參數可以具有預設值，函數、結構體、枚舉、型別別名和 impl 都可以使用泛型。

```vy
fn identity<T>(value: T) -> T { value }

let a = identity::<i64>(42);
let b = identity("vylang");
```

實例推導優先考慮顯式實參，其次使用型別標註，最後根據實參和欄位值推導。缺少必要資訊或約束不滿足時，編譯器會明確拒絕。

## 單態化

`vyc check` 為定義和有序實參產生結構化實例鍵，再複製模板並代入。 `Foo<3>` 與 `Foo<4>` 是不同類型，泛型結構體也會得到各自的佈局與形狀資訊。

- 泛型函數和方法產生具體實例。
- 關聯類型依具體 Self 歸一。
- 預設方法按 impl 環境產生。
- 實例遞歸展開具有不動點和預算限制，避免無限物化。

## Const 泛型

`const N: usize` 允許值成為類型的一部分。整型、布林、字元字面量和受限常數表達式可作為實參，浮點與字串實參目前明確拒絕。

Const 實參的語言版本門控為 0.4；聲明和調用兩側的門禁行為以 `docs/langver.md` 為準。

## 可變參數泛型

語言版本 0.14 起提供型別參數包：

```vy
fn apply<R, ...Ts>(f: fn(Ts...) -> R, ...args: Ts) -> R { f(args...) }
struct V<...Ts> { vals: Ts }
```

參數包必須居尾且至多一個。包在實例中歸一為元組，`Ts...` 只在允許的類型列表位置展開，值位展開要求對應的元組值。

## Trait 與關聯項

Trait 描述共享能力，可以包含方法、關聯類型、關聯常數和預設實作。泛型 trait 與 impl 同樣參與單態化，手寫 inherent 或顯式 impl 方法優先於預設方法。

Trait 別名可以組合已有 trait，但不能作為 impl 目標；別名環和 supertrait 環會被檢查。

## 靜態派發與 dyn Trait

靜態派發在編譯期確定實現，適合零成本抽象。 `dyn Trait` 使用胖值承載資料與虛表訊息，適合需要異質物件的場景。

- `is` 可用於 dyn 接收者的運作期間類型檢查。
- 物件安全、coercion 和可用 impl 有明確限制。
- dyn Trait 的 SPIR-V、bare 等執行域支援程度不同，應查閱能力矩陣。

下一章，[瞭解記憶體管理](/docs/intermediate/memory)。
