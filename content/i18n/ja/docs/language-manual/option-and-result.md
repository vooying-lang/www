---
subtitle: 言語マニュアル・Null値と失敗
---

# Null値と失敗

vylang には null 許容参照がありません。値が存在しない可能性がある場合は `Option<T>` を使用し、操作が失敗する可能性がある場合は `Result` を使用します。たとえば、リストの最初の項目を読み取った後、次の 2 つのケースを明示的に処理できます。

```vy
match values.first() {
    Some(value) => println(value),
    None => println("empty"),
}
```

次の章、[関数とクロージャの学習](/docs/beginner/functions)。
