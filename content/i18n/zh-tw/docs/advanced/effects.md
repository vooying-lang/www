---
subtitle: 讓副作用成為可見的接口
intro: 效應行描述函數能力，handler 解釋操作，一次續延恢復計算。
points:
  - 效應行與 handler
  - 一次性線性續延
  - v6 預覽門禁
---

# 代數效應

代數效應將「計算要做什麼」與「副作用如何解釋」分開。效應行描述函數能力，handler 在詞法作用域內處理操作，一次續延恢復被捕獲的計算。

> 內容依據：`docs/effects.md`、`docs/grammar/lang/effect-handlers.md` 與 `docs/langver.md`。 Effect handlers 使用 v6 預覽門禁，預設語言版本不會因為實現落地自動前移。

## 一個完整的 State 範例

```vy
effect State<S> {
    fn get() -> S;
    fn set(value: S);
}

handler LocalState(initial: i64) for State<i64> {
    let mut current = initial;

    get() => resume(current)
    set(value) => {
        current = value;
        resume(())
    }
}

fn answer() -> i64 with {State<i64>} {
    perform State::<i64>::set(42);
    perform State::<i64>::get()
}

fn main() {
    with LocalState(0) {
        println(answer());
    }
}
```

`perform` 是明確控制轉移點，動態最近的 handler 處理作業。 `with LocalState(0)` 安裝處理器，handler 的參數與私有狀態在每次啟動時獨立初始化。

## 效應行與函數介面

函數可以在傳回類型後寫出效應行，讓副作用成為介面契約的一部分。效應行無序且冪等，泛型實例為不同效應，例如 `State<i64>` 與 `State<str>` 不能混用。

空效應行 `{}` 只表示沒有 vylang 可追蹤的代數效應，不表示數學純、無 panic、無分配或可以被任意刪除。

## Handler 形態

| 形態 | 行為 | 適用場景 |
|---|---|---|
| deep | 恢復續延時重新安裝 handler | 後續操作仍由同一處理器解釋 |
| shallow | 恢復時不重新安裝 handler | 只處理目前階段，後續交還外層 |
| partial | 未覆蓋操作向外轉發 | 組合多個職責不同的處理器 |

非 partial handler 必須覆寫全部操作。 `return` 只在主體正常完成時執行；`forward` 以原始參數快照轉送外層同操作，避免重複求值。

## 一次性續延

`resume(v)` 恢復目前續延，`resume(k, v)` 恢復明確續延。續延 move-only、不可複製、用戶層 `!Send`，最多恢復一次。

續延不得跨任務、crABI 或所屬 handler 活化期。未恢復時會銷毀被捕獲計算並執行其 drop 路徑；多 shot、序列化和激活期外逃逸不屬於當前設計。

## 編譯與執行

編譯器根據控制流程選擇：

- direct：純主體或可直接返回的路徑。
- trampoline：連續尾恢復和透明轉發。
- 通用捕獲：非尾恢復、暫存或動態未知，使用無堆疊續延幀。

通用捕獲路徑是永久正確性兜底。解釋器、自產 ELF 與文字彙編後端共用相同的執行規則。

Comptime 只允許封閉純效應和受限 `Fs::read(path)`；Async、網路、流程、Clock、未固定 seed 的 Random 和其他檔案寫入預設拒絕。

下一章，[瞭解編譯器架構](/docs/advanced/architecture)，或繼續探索[範例庫](/examples)。
