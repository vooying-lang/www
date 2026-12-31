---
subtitle: 參數、變參、尾隨 lambda 與可調用值
intro: 預設參數、命名實參、陣列脫糖變參、尾隨 lambda 和統一可調用模型。
points:
  - 預設參數與命名實參
  - 變參與尾隨 lambda
  - 閉包捕獲與函數值
---

# 函數與閉包

函數支援預設參數、命名實參、變參和尾隨 lambda。閉包與函數值由統一可呼叫模型承載，呼叫便利能力最終都會歸一為明確的普通呼叫。

> 內容依據：`docs/grammar/lang/functions-parameters.md`、`functions-callable-model.md` 與 `docs/callable-implementation.md`。

## 預設參數

預設參數必須連續居尾：

```vy
fn Button(label: str, width: i64 = 0) -> View
Button("确认")
Button("确认", 100)
```

預設表達式在每次呼叫點重新求值，而不是只在函數定義時計算一次。參數類型不符、缺少必需參數都會得到診斷。

## 命名實參

命名實參使用 `名称 = 值`，位置參數仍由左佔位：

```vy
rect(1, 2, w = 3)
rect(x = 1, y = 2, w = 3)
```

顯式實參始終以源碼書寫順序求值，再按簽章重排。未知名稱、重複覆蓋和缺失參數會被拒絕。



## 數組脫糖變參

```vy
fn Row(...children: View) -> View
Row(a, b, c)
Row()
```

定義側的 `children` 是普通 `[View]` 數組，呼叫側多餘的實參會打包成數組。變參必須居尾、沒有預設值，extern 不使用這種脫糖形式。

函數值類型只保留固定的 `fn([T])` 形式，透過函數值呼叫時不會再次自動打包。

## 尾隨 lambda

```vy
Button("确认") { submit(); }
Button("确认") { |ev: Ev| handle(ev) }
```

尾隨閉包映射到最後一個參數。未以 `|` 開頭的區塊以零參閉包處理；帶參閉包在原生編譯路徑需要明確參數類型標註。

解析器會在 `if`、`while`、`for`、`match` 和 `with` 頭部抑制尾隨 lambda，避免把控制流主體誤認為閉包。

## 閉包與捕獲

閉包可以捕捉環境，函數值和閉包可以參與高階呼叫。統一可調用模型還覆蓋：

- 捕獲佈局與所有權。
- 用戶 `call` 協定和 ExactlyOnce。
- owning / borrowed `dyn fn` 的分階段支援。
- 可調用物件的效果行與靜態特化。
- Future 的 `call` 與 `poll` 分離。

這些能力的解釋器、文字後端和自產 ELF 覆蓋並不完全一致。特別是部分 dyn fn 原生路徑仍會響亮拒絕，應結合 `docs/capability-matrix.md` 判斷。

下一章，[了解運行、檢查與專案建置](/docs/beginner/tooling)。
