---
subtitle: 第一個程式、表達式與基礎類型
intro: 從第一個程式開始，理解檔案入口、表達式、定寬類型和基礎模式匹配。
points:
  - 編寫並運行第一個程序
  - 使用表達式與基礎類型
  - 理解枚舉、空值與失敗
---

# 語言指南

這份指南是針對第一次接觸 vylang 的讀者。你只需要準備一個 `.vy` 文件，就可以寫、執行並理解第一個程式。

## 第一個程式

新建 `hello.vy`：

```vy
fn main() {
    println("Hello, vylang!");
}
```

`fn` 宣告函數，`main` 是程式入口，`println` 把一行文字輸出到終端機。使用下面的命令運行：

```bash
vyc run hello.vy
```

需要產生原生程式時，使用：

```bash
vyc exe hello.vy
```

## 值、變數與類型

使用 `let` 為值命名。編譯器通常可以推斷類型，也可以把類型明確寫出來：

```vy
let count: i64 = 21;
let doubled = count * 2;
println(doubled);
```

初學階段先認識這些常用類型：

| 類型 | 用途 | 範例 |
|---|---|---|
| `i64` | 64 位元有符號整數 | `42` |
| `f64` | 64 位元浮點數 | `3.14` |
| `bool` | 條件判斷 | `true`、`false` |
| `char` | 單一字元 | `'v'` |
| `str` | 文字 | `"hello"` |

不同寬度的數值需要明確轉換，編譯器不會悄悄改變數值的表示方式。

## 用表達式做出選擇

`if` 不僅能控制執行分支，也能直接產生一個值。函數末尾不帶分號的表達式就是回傳結果：

```vy
fn absolute(value: i64) -> i64 {
    if value < 0 { -value } else { value }
}

fn main() {
    println(absolute(-42));
}
```

這段程式輸出 `42`。 `-> i64` 表示函數傳回一個 `i64` 值。

## 用枚舉表達不同情況

枚舉把一組明確的可能性放在同一個類型中，`match` 則分別處理它們：

```vy
enum Shape {
    Circle(f64),
    Rect { w: f64, h: f64 },
}

fn area(shape: Shape) -> f64 {
    match shape {
        Shape::Circle(r) => 3.141592 * r * r,
        Shape::Rect { w, h } => w * h,
    }
}
```

`match` 會檢查所有情況是否都有去向，適合描述形狀、狀態和結果。

## 空值與失敗

vylang 沒有可空引用。數值可能不存在時使用 `Option<T>`，操作可能失敗時使用 `Result`。例如，在讀取清單第一項後，可以明確處理兩種情況：

```vy
match values.first() {
    Some(value) => println(value),
    None => println("empty"),
}
```

下一章，[學習函數與閉包](/docs/beginner/functions)。
