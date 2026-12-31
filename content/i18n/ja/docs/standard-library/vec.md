---
subtitle: 標準ライブラリ · Vec の使用
---

# Vecを使用する

`Vec<T>` は、要素の追加、位置による読み取り、および順次の移動を必要とするシナリオに適しています。

```vy
let mut values = Vec::<i64>::new();
values.push(10);
values.push(20);
values.push(30);

println(values.len());
```

`len()` は要素の数を返します。 `into_iter()` をトラバーサルに使用できます。元のコンテナを保持する必要がある場合は、コンテナを消費しないアクセス方法を使用してください。
