---
subtitle: 埋め込みマニュアル · crABI
---

# crABI

crABI、インライン アセンブリ、生のポインター、および GPU 関連の機能は低レベルのインターフェイスを提供しますが、それらは無限のエスケープ ルートではありません。インタプリタ、ネイティブ バックエンド、実デバイスにはサポート範囲が異なります。

> コンテンツは `docs/grammar/compiler/ffi-*.md`、`docs/inline-asm.md`、`docs/embedded.md`、`docs/capability-matrix.md` に基づいています。


`crabi` は、C の境界を越える関数、宣言グループ、および構造体をマークし、`extern "C"` は同等のエイリアスです。

```vy
crabi mod libc {
    fn abs(x: i64) -> i64;
}

crabi fn answer() -> i64 { 42 }
```

`crabi mod` は宣言のインポートに使用され、`crabi fn` はインポートまたはエクスポートでき、`crabi struct` は C 互換レイアウトを使用します。インタプリタは境界を越えた呼び出しをサポートしていないため、`vyc asm` や `vyc exe` などのコンパイル パスを使用する必要があります。
