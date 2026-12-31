---
subtitle: Command line manual · Static checking and native output
---

# Static checking and native output

```bash
vyc check hello.vy
vyc exe --gc=auto hello.vy
```

`check` and `exe` reuse the same fold/check path. Native output continues to undergo optimizations, drops, effects, coroutines, protections, and dual backend pipelines.
