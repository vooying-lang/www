---
subtitle: Command Line Manual · Project Construction and Presets
---

# Project construction and presets

```bash
vy build -D
vy build -R
vy build -Rs
vy build -Rf
vy build -Rsmall
```

| Default | position |
|---|---|
| `-D` | Debug, prioritizing iteration speed; will clearly warn about borrow check degradation |
| `-R` / `-Rs` | ReleaseSafe, retains fully checked production safety files |
| `-Rf` | ReleaseFast, explicitly close the corresponding check |
| `-Rsmall` | ReleaseSmall, oriented towards final product volume optimization |

The product is written to `target/<档>/<name>` as configured. Custom profile, optimization, inspection and volume parameters are shared by `vy` and `vyc build`.
