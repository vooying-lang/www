---
subtitle: コマンドラインマニュアル · プロジェクトの構築とプリセット
---

# プロジェクトの構築とプリセット

```bash
vy build -D
vy build -R
vy build -Rs
vy build -Rf
vy build -Rsmall
```

| デフォルト | 位置 |
|---|---|
| `-D` | 反復速度を優先してデバッグします。借用チェックの劣化について明確に警告します |
| `-R` / `-Rs` | ReleaseSafe、完全にチェックされた運用安全ファイルを保持します |
| `-Rf` | ReleaseFast、対応するチェックを明示的に閉じます |
| `-Rsmall` | ReleaseSmall、最終製品量の最適化を志向 |

製品は構成どおりに `target/<档>/<name>` に書き込まれます。カスタム プロファイル、最適化、検査、ボリューム パラメーターは、`vy` と `vyc build` で共有されます。
