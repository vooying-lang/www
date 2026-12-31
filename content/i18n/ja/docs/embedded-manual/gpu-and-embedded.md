---
subtitle: 組み込みハンドブック · GPU と組み込み
---

# GPUと組み込み

`#[gpu]` はカーネルをマークします。 CPU シミュレーター、`spirv-val` 構造の検証、および実際の GPU デバイスの実行は 3 つの異なる状態であり、相互に置き換えることはできません。

bare/no_std 機能ゲートは、対応する言語サブセットと静的バジェットを証明するだけであり、すべてのベア メタル ブート、リンク、および実デバイス パスが完了したことを意味するものではありません。使用前にターゲット機能マトリックスを確認する必要があります。

[Intermediate Language Guide](/docs/intermediate/ language) に戻るか、[Examples Library](/examples) に移動して練習を続けます。
