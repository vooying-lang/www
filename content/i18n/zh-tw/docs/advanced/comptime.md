---
subtitle: comptime、反射與宣告式宏
intro: 在編譯期間完成求值、類型反射、巨集展開和受控輸入。
points:
  - comptime 求值
  - 聲明與語意反射
  - 聲明式巨集與 derive
---

# 編譯期與宏

編譯期計算把可確定的工作留在建置階段。 vylang 複用解釋器執行 comptime，並提供 const 泛型、反射、聲明式巨集和受控的編譯期文件存取。

> 內容依據：`docs/grammar/lang/compile-comptime.md`、`compile-macros.md`、`docs/comptime-plan.md` 與 `docs/macros.md`。

## Comptime 區塊與表達式

```vy
fn fib(n: i64) -> i64 {
    if n < 2 { n } else { fib(n - 1) + fib(n - 2) }
}

let answer = comptime { fib(10) };
```

`comptime { ... }` 在編譯期求值，結果折疊為常數。需要編譯期值的位置也接受 `comptime fib(10)` 這樣的單表達式形式。

運行期間名字、失敗的斷言、無法折疊的聚合結果和超出求值預算都會形成明確編譯錯誤。預設求值步數具有上限，防止無限迴圈或指數展開拖死編譯器。

## Const 求值模型

受限常數表達式使用 mini 求值器，comptime 區塊使用完整解釋器，兩者共用全域 const 值表。

編譯期整數採用無限域計算，綁定到宣告類型時才收窄；超出目標類型表示域會報錯，而不是靜默迴繞。 `embed_file` 等輸入會進入依賴指紋，確保內容變更使快取失效。

## 反射

| API | 用途 |
|---|---|
| `typeInfo(T)` | 類型種類、名稱、欄位、變體及可用版面資訊 |
| `fieldsOf(T)` | 結構體欄位名稱與類型 |
| `variantsOf(T)` | 列舉變體 |
| `semanticTypeInfo(T)` | 類型檢查後的 impl、方法與效果等語意訊息 |

聲明與佈局反射在 comptime 中使用；語意反射有獨立的階段門，不能用早期源碼資訊冒充類型檢查後的語意事實。

## 聲明式宏

語言版本 0.8 起啟用 `macro`：

```text
macro name {
    (matcher) => { transcriber }
}
```

呼叫使用 `name!(...)`、`name![...]` 或 `name!{...}`。支援表達式、類型、模式、語句、識別碼、字面量、區塊、路徑、可見性、token tree 和 item 等 fragment。

宏展開在模組合成之後、comptime fold 之前執行，具有展開輪數上限。轉錄器產生的普通綁定會進行 mixed-site 重新命名，降低意外捕獲風險。

## 過程宏與派生

`comptime fn` 可以處理 `syntax::Node`，用於 fn-like 過程巨集。 `#[derive(T)]` 依約定查找 `derive_T`，語意 derive 會在型別檢查後展開並重新檢查產生項目。

屬性宏、模式位、完整的 SyntaxContext 衛生模型和展開快取仍有明確留界，不能將設計面全部視為當前能力。

下一章，[理解代數效應](/docs/advanced/effects)。
